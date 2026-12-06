import fs from "node:fs";
import path from "node:path";

const outDir = path.join(process.cwd(), "out");
const docsDir = path.join(process.cwd(), "docs");
const baseUrl = "https://zacharylui.ca";

const pages = [];

function walk(dir) {
  if (!fs.existsSync(dir)) return;
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full);
    } else if (entry.isFile() && entry.name === "index.html") {
      const rel = path.relative(outDir, full).replace(/\\/g, "/");
      const route = rel === "index.html" ? "/" : `/${rel.replace(/\/index\.html$/, "")}`;
      if (fs.readFileSync(full, "utf8").includes("STRIPE_DIVINATION_LINK")) {
        // Fail the build if a payment-link placeholder is still in any built page.
        throw new Error(`Placeholder STRIPE_DIVINATION_LINK still in ${route}`);
      }
      // Pages marked noindex (frontmatter `noindex: true`) stay out of the sitemap.
      const html = fs.readFileSync(full, "utf8");
      if (/<meta name="robots" content="noindex/.test(html)) continue;
      // Alias URLs point their canonical at the main page, so only the main page is listed.
      const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
      if (canonical) {
        const canonicalPath = new URL(canonical, baseUrl).pathname.replace(/\/$/, "") || "/";
        if (canonicalPath !== route) continue;
      }
      pages.push(route);
    }
  }
}

walk(outDir);

function copyDocAssets(sourceDir, targetDir) {
  if (!fs.existsSync(sourceDir)) return;
  const entries = fs.readdirSync(sourceDir, { withFileTypes: true });

  for (const entry of entries) {
    const sourcePath = path.join(sourceDir, entry.name);
    const relPath = path.relative(docsDir, sourcePath);
    const targetPath = path.join(targetDir, relPath);

    if (entry.isDirectory()) {
      if (entry.name === "stylesheets") continue;
      copyDocAssets(sourcePath, targetDir);
      continue;
    }

    if (!entry.isFile()) continue;
    if (entry.name.endsWith(".md") || entry.name === "CNAME") continue;

    fs.mkdirSync(path.dirname(targetPath), { recursive: true });
    fs.copyFileSync(sourcePath, targetPath);
  }
}

const urlset = pages
  .map(
    (route) => `  <url>
    <loc>${baseUrl}${route === "/" ? "/" : `${route}/`}</loc>
  </url>`
  )
  .join("\n");

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlset}
</urlset>
`;

fs.writeFileSync(path.join(outDir, "sitemap.xml"), sitemap, "utf8");
fs.writeFileSync(
  path.join(outDir, "robots.txt"),
  `User-agent: *\nAllow: /\nDisallow: /*.pdf$\nSitemap: ${baseUrl}/sitemap.xml\n`,
  "utf8"
);

// llms.txt: a plain map of the Lane Z pages for AI engines. Clinic pages stay out, same
// firewall as lib/laneZ.ts (its CLINIC_PREFIXES list is read here so the two never drift).
const laneZSrc = fs.readFileSync(path.join(process.cwd(), "lib", "laneZ.ts"), "utf8");
const clinicPrefixes = [...(laneZSrc.match(/CLINIC_PREFIXES = \[([\s\S]*?)\]/)?.[1] ?? "").matchAll(/"([^"]+)"/g)].map((m) => m[1]);
const isClinic = (route) => clinicPrefixes.some((p) => route === p || route.startsWith(p + "/"));
const decode = (t) =>
  t.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
const llmsGroups = { offers: [], writing: [], other: [] };
const offerRoutes = new Set(["/membership", "/coaching", "/divination", "/ritual", "/speaking", "/free-index"]);
for (const route of pages) {
  if (route === "/" || isClinic(route) || /(^|\/)(terms|course-terms|privacy)$/.test(route)) continue;
  const html = fs.readFileSync(path.join(outDir, route.slice(1), "index.html"), "utf8");
  const title = decode(html.match(/<title>([^<]*)<\/title>/)?.[1] ?? route).replace(/ \| Zachary Lui$/, "");
  const desc = decode(html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? "");
  const line = `- [${title}](${baseUrl}${route}/)${desc ? `: ${desc}` : ""}`;
  if (offerRoutes.has(route)) llmsGroups.offers.push(line);
  else if (html.includes('"@type":"Article"') && html.includes("datePublished")) llmsGroups.writing.push(line);
  else llmsGroups.other.push(line);
}
const homeHtml = fs.readFileSync(path.join(outDir, "index.html"), "utf8");
const homeDesc = decode(homeHtml.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? "");
const llms = [
  "# Zachary Lui",
  "",
  `> ${homeDesc}`,
  "",
  "Zachary Lui teaches Chinese medicine as magick: Wu shaman and Daoist priest of the Mao Shan Shangqing transmission, and a Tangmi practitioner, based in Toronto. Private sessions run on Zoom, and readings also run in person in Toronto. This is education and energy practice, not medical treatment or diagnosis.",
  "",
  "## Work with Zachary Lui",
  ...llmsGroups.offers,
  "",
  "## Writing",
  ...llmsGroups.writing,
  "",
  "## Optional",
  ...llmsGroups.other,
  ""
].join("\n");
fs.writeFileSync(path.join(outDir, "llms.txt"), llms, "utf8");

const cnamePath = path.join(docsDir, "CNAME");
if (fs.existsSync(cnamePath)) {
  fs.copyFileSync(cnamePath, path.join(outDir, "CNAME"));
}

copyDocAssets(docsDir, outDir);
