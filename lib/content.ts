import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const docsRoot = path.join(process.cwd(), "docs");

export type Frontmatter = {
  zh?: string;
  card?: unknown;
  title?: string;
  description?: string;
  aliases?: string[] | string;
  permalink?: string;
  publish?: boolean;
  image?: string;
  // Social preview image only; unlike image or cover it does not add a hero.
  ogImage?: string;
  cover?: string;
  date?: string;
  showNewsletter?: boolean;
  noindex?: boolean;
  // Clinic pages: forward to this URL on the clinic sites and stay out of search.
  redirect?: string;
  // Writing index: pieces in a series group under it, ordered by part.
  series?: string;
  part?: number;
};

export type Doc = {
  slug: string;
  sourcePath: string;
  rawContent: string;
  content: string;
  data: Frontmatter;
};

export type PostSummary = {
  slug: string;
  title: string;
  description: string;
  date: string;
  dateDisplay: string;
};

type ParsedWikilink = {
  target: string;
  heading?: string;
  block?: string;
  label?: string;
};

function listMarkdownFiles(dir: string): string[] {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files: string[] = [];
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...listMarkdownFiles(fullPath));
    } else if (entry.isFile() && entry.name.endsWith(".md")) {
      files.push(fullPath);
    }
  }
  return files;
}

function normalizeAliases(value: Frontmatter["aliases"]): string[] {
  if (!value) return [];
  return Array.isArray(value) ? value : [value];
}

function filePathToSlug(filePath: string): string {
  const rel = path.relative(docsRoot, filePath).replace(/\\/g, "/");
  if (rel === "index.md") return "";
  return rel.replace(/\.md$/, "");
}

function noteNameFromSlug(slug: string): string {
  const finalPart = slug.split("/").at(-1) ?? slug;
  return decodeURIComponent(finalPart).replace(/-/g, " ").toLowerCase();
}

function stripMkdocsAttrLists(markdown: string): string {
  return markdown.replace(/\)\s*\{[^}]+\}/g, ")");
}

function stripObsidianComments(markdown: string): string {
  return markdown.replace(/%%[\s\S]*?%%/g, "");
}

function convertHighlights(markdown: string): string {
  return markdown.replace(/==([^=\n][\s\S]*?[^=\n])==/g, "<mark>$1</mark>");
}

function convertCallouts(markdown: string): string {
  return markdown.replace(/^> \[!([a-zA-Z0-9_-]+)\](.*)$/gm, (_, type: string, title: string) => {
    const label = type.charAt(0).toUpperCase() + type.slice(1).toLowerCase();
    const titleText = title.trim();
    if (!titleText) return `> **${label}:**`;
    return `> **${label}:** ${titleText}`;
  });
}

function splitHash(target: string): { pathPart: string; hashPart: string } {
  const hashIndex = target.indexOf("#");
  if (hashIndex === -1) return { pathPart: target, hashPart: "" };
  return {
    pathPart: target.slice(0, hashIndex),
    hashPart: target.slice(hashIndex)
  };
}

function cleanLinkTarget(target: string): string {
  const trimmed = target.trim();
  return decodeURIComponent(trimmed).replace(/\.md$/i, "").replace(/^\//, "");
}

function isAssetLink(target: string): boolean {
  return /\.(png|jpe?g|gif|webp|svg|pdf|mp3|ogg|wav|m4a|mp4|webm)$/i.test(target);
}

function normalizeAliasToSlug(alias: string): string {
  return decodeURIComponent(alias)
    .trim()
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-");
}

function parseWikiLink(raw: string): ParsedWikilink {
  const [targetPart, labelPart] = raw.split("|");
  const targetRaw = (targetPart ?? "").trim();
  const label = labelPart?.trim();

  const blockMatch = targetRaw.match(/#\^([^#]+)$/);
  if (blockMatch) {
    const target = targetRaw.replace(/#\^[^#]+$/, "");
    return { target, block: blockMatch[1], label };
  }

  const headingMatch = targetRaw.match(/#(.+)$/);
  if (headingMatch) {
    const target = targetRaw.replace(/#.+$/, "");
    return { target, heading: headingMatch[1], label };
  }

  return { target: targetRaw, label };
}

function headingToHash(heading: string): string {
  return heading
    .trim()
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-");
}

// One read-time for every place it shows (the /writing card and the line inside
// the article). Counts the article body only: the reading list (the first
// <details> block onward) is left out, as are HTML tags, image and link URLs.
const WORDS_PER_MINUTE = 230;

export function readMinutes(markdown: string): number {
  const detailsAt = markdown.search(/<details[\s>]/i);
  const body = (detailsAt === -1 ? markdown : markdown.slice(0, detailsAt))
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/<[^>]+>/g, " ")
    .replace(/[#*_>`|]+/g, " ");
  const words = body.split(/\s+/).filter((token) => /[\p{L}\p{N}]/u.test(token)).length;
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}

// Rewrites a hand-typed read-time line ("~17 minute read", "About a 26 minute
// read") to the computed figure, so the article never disagrees with its card.
function syncReadTime(markdown: string): string {
  const minutes = readMinutes(markdown);
  return markdown.replace(/(~|About an? )\d+(?= minute read)/g, (_m, lead) => `${lead}${minutes}`);
}

export function getAllDocs(): Doc[] {
  const mdFiles = listMarkdownFiles(docsRoot);
  const docs: Doc[] = mdFiles.map((filePath) => {
    const raw = fs.readFileSync(filePath, "utf8");
    const { data, content } = matter(raw);
    const slug = (data.permalink as string | undefined)?.replace(/^\/+|\/+$/g, "") ?? filePathToSlug(filePath);
    return {
      slug,
      sourcePath: filePath,
      rawContent: raw,
      content: syncReadTime(stripMkdocsAttrLists(content)),
      data: data as Frontmatter
    };
  });

  return docs.filter((doc) => doc.data.publish !== false);
}

export function getDocBySlug(slug: string): Doc | undefined {
  const normalized = slug.replace(/^\//, "");
  const docs = getAllDocs();
  const direct = docs.find((doc) => doc.slug === normalized);
  if (direct) return direct;

  const normalizedAlias = normalizeAliasToSlug(normalized);
  return docs.find((doc) =>
    normalizeAliases(doc.data.aliases).some((alias) => normalizeAliasToSlug(alias) === normalizedAlias)
  );
}

function buildLookupMap(docs: Doc[]): Map<string, string> {
  const lookup = new Map<string, string>();
  for (const doc of docs) {
    lookup.set(noteNameFromSlug(doc.slug), doc.slug);
    lookup.set(doc.slug.toLowerCase(), doc.slug);
    for (const alias of normalizeAliases(doc.data.aliases)) {
      lookup.set(alias.toLowerCase(), doc.slug);
    }
  }
  return lookup;
}

function resolveLinkTarget(target: string, lookup: Map<string, string>): string {
  if (
    !target ||
    target.startsWith("http") ||
    target.startsWith("mailto:") ||
    target.startsWith("tel:") ||
    target.startsWith("#")
  ) {
    return target;
  }

  const { pathPart, hashPart } = splitHash(target);
  const cleaned = cleanLinkTarget(pathPart);
  const byExact = lookup.get(cleaned.toLowerCase());
  if (byExact !== undefined) return `/${byExact}${hashPart}`;
  const byNote = lookup.get(cleaned.split("/").at(-1)?.replace(/-/g, " ").toLowerCase() ?? "");
  if (byNote !== undefined) return `/${byNote}${hashPart}`;
  return `/${cleaned}${hashPart}`;
}

function convertWikiLinks(markdown: string, lookup: Map<string, string>): string {
  return markdown.replace(/(!?)\[\[([^[\]]+)\]\]/g, (_, embedPrefix: string, body: string) => {
    const parsed = parseWikiLink(body);
    const targetRaw = parsed.target;
    const label = (parsed.label ?? targetRaw).trim();
    const hashPart = parsed.heading ? `#${headingToHash(parsed.heading)}` : parsed.block ? `#${parsed.block}` : "";
    const resolved = resolveLinkTarget(`${targetRaw}${hashPart}`, lookup);

    if (embedPrefix === "!") {
      if (!isAssetLink(targetRaw)) {
        return `[${label}](${resolved})`;
      }
      return `![${label}](${resolved})`;
    }
    return `[${label}](${resolved})`;
  });
}

function normalizeMarkdownLinks(markdown: string, lookup: Map<string, string>): string {
  return markdown.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label: string, target: string) => {
    const resolved = resolveLinkTarget(target, lookup);
    return `[${label}](${resolved})`;
  });
}

export function getPostsInFolder(folder: string): PostSummary[] {
  const prefix = folder.replace(/^\//, "").replace(/\/$/, "") + "/";
  const folderSlug = prefix.slice(0, -1);
  const docs = getAllDocs();

  return docs
    .filter((doc) => doc.slug.startsWith(prefix) && doc.slug !== folderSlug)
    .map((doc): PostSummary => {
      const date = doc.data.date ?? "";
      return {
        slug: doc.slug,
        title: doc.data.title ?? doc.slug,
        description: inferDescription(doc),
        date,
        dateDisplay: date
          ? new Date(date).toLocaleDateString("en-CA", {
              year: "numeric",
              month: "long",
              day: "numeric"
            })
          : ""
      };
    })
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function renderPostListMarkdown(folder: string): string {
  const posts = getPostsInFolder(folder);
  if (posts.length === 0) return "_No posts yet. Check back soon._";

  return posts
    .map((post) => {
      const datePart = post.dateDisplay ? `*${post.dateDisplay}*: ` : "";
      return `**[${post.title}](/${post.slug})**  \n${datePart}${post.description}`;
    })
    .join("\n\n");
}

export function renderableMarkdown(doc: Doc): string {
  const docs = getAllDocs();
  const lookup = buildLookupMap(docs);
  let ofmReady = convertCallouts(convertHighlights(stripObsidianComments(doc.content)));

  ofmReady = ofmReady.replace(/<!--\s*POSTS:([^\s-]+)\s*-->/g, (_, folder) => {
    return renderPostListMarkdown(folder);
  });

  const withWiki = convertWikiLinks(ofmReady, lookup);
  return normalizeMarkdownLinks(withWiki, lookup);
}

export function inferDescription(doc: Doc): string {
  if (doc.data.description) return doc.data.description;
  const firstParagraph = doc.content
    .split("\n\n")
    .map((segment) => segment.trim())
    .find((segment) => segment && !segment.startsWith("#"));
  if (!firstParagraph) return "Zachary Lui";
  return firstParagraph.replace(/\n/g, " ").slice(0, 160);
}

export type WritingEntry = {
  slug: string;
  title: string;
  description: string;
  date: string;
  dateDisplay: string;
  cover?: string;
  series?: string;
  part?: number;
  minutes: number;
};

// Every published file in docs/writing/ is listed on /writing. A new article only
// needs title, description, date and cover in its frontmatter; add series and part
// to group it with the book or another series.
export function getWriting(): WritingEntry[] {
  const writingRoot = path.join(docsRoot, "writing") + path.sep;
  return getAllDocs()
    .filter((doc) => doc.sourcePath.startsWith(writingRoot) && !doc.data.noindex)
    .map((doc) => {
      const raw = doc.data.date as unknown;
      const date = raw instanceof Date ? raw.toISOString().slice(0, 10) : raw ? String(raw) : "";
      return {
        slug: doc.slug,
        title: doc.data.title ?? doc.slug,
        description: inferDescription(doc),
        date,
        dateDisplay: date
          ? new Date(`${date}T12:00:00`).toLocaleDateString("en-CA", { year: "numeric", month: "long", day: "numeric" })
          : "",
        cover: doc.data.cover ?? doc.data.image,
        series: doc.data.series,
        part: doc.data.part,
        minutes: readMinutes(doc.content)
      };
    })
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}
