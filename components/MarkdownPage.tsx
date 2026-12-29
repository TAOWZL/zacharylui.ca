import NewsletterSignup from './NewsletterSignup';
import OperationsMap from './OperationsMap';
import LineageChart from './LineageChart';
import ClassSample from './ClassSample';
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import rehypeSlug from "rehype-slug";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypeKatex from "rehype-katex";
import type { Doc } from "@/lib/content";
import { renderableMarkdown } from "@/lib/content";
import { isLaneZPath } from "@/lib/laneZ";

// Wraps every run of Chinese characters in <span lang="zh-Hant"> so phones pick
// traditional glyph shapes, and so terms never break mid-word.
const CJK_RUN = /([\u3400-\u9fff\uf900-\ufaff\u3000-\u303f\uff01-\uff5e]+)/;
type HastNode = { type: string; value?: string; tagName?: string; properties?: Record<string, unknown>; children?: HastNode[] };
function rehypeCjkLang() {
  const walk = (node: HastNode) => {
    if (!node.children) return;
    if (node.tagName === "code" || node.tagName === "pre" || node.properties?.className?.toString().includes("katex")) return;
    const out: HastNode[] = [];
    for (const child of node.children) {
      if (child.type === "text" && child.value && CJK_RUN.test(child.value)) {
        for (const part of child.value.split(CJK_RUN)) {
          if (!part) continue;
          out.push(
            CJK_RUN.test(part)
              ? { type: "element", tagName: "span", properties: { lang: "zh-Hant", className: ["cjk"] }, children: [{ type: "text", value: part }] }
              : { type: "text", value: part }
          );
        }
      } else {
        walk(child);
        out.push(child);
      }
    }
    node.children = out;
  };
  return (tree: HastNode) => walk(tree);
}
type Props = {
  doc: Doc;
};
export function MarkdownPage({ doc }: Props) {
  const rawMarkdown = renderableMarkdown(doc);
  const title = doc.data.title ?? "Zachary Lui";
  const description = doc.data.description;
  const cover = doc.data.cover ?? doc.data.image;
  const hasHero = Boolean(cover);
  // On Lane Z pages without a hero, the page title shows (the hidden copy is only for hero pages).
  const showTitle = !hasHero && isLaneZPath(`/${doc.slug}`);
  // One filled cinnabar button per page: the first paid button is filled, every repeat is the outline.
  let filledUsed = false;
  // Chapters open with their description as the first paragraph; showing it in the hero too repeats it.
  const firstParagraph = rawMarkdown
    .replace(/^\s*#\s.*$/m, "")
    .trim()
    .split(/\n\s*\n/)[0]
    ?.replace(/[*_`]/g, "")
    .trim() ?? "";
  const norm = (t: string) => t.replace(/\s+/g, " ").trim().toLowerCase();
  const heroDescription =
    description && !norm(firstParagraph).startsWith(norm(description).slice(0, 60)) ? description : null;
  const showNewsletter = doc.data.showNewsletter === true;
  // Offer pages can carry a booking card in frontmatter; on desktop it sits beside the text.
  type Card = { zh?: string; title: string; price: string; lines?: string[]; buttons?: { label: string; href: string; style?: string }[] };
  const card = (doc.data.card as Card | undefined) ?? null;
  // Dated pages (the chapters) show their date, so readers and AI engines can tell how current they are.
  const rawDate = doc.data.date as unknown;
  const isoDate =
    rawDate instanceof Date ? rawDate.toISOString().slice(0, 10) : rawDate ? String(rawDate).slice(0, 10) : null;
  const dateLabel = isoDate
    ? new Date(`${isoDate}T12:00:00Z`).toLocaleDateString("en-CA", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" })
    : null;
  const dateLine = isoDate ? (
    <p className="hero-kicker self-start">
      <time dateTime={isoDate}>{dateLabel}</time>
    </p>
  ) : null;

  // react-markdown strips raw HTML, so a <details> block in the source never
  // reaches the page and its contents render as loose paragraphs. Lift the
  // block out and render it as a real element, re-parsing its body as markdown.
  const detailsMatch = rawMarkdown.match(
    /<details>\s*<summary>([\s\S]*?)<\/summary>([\s\S]*?)<\/details>/i
  );
  const markdown = detailsMatch
    ? rawMarkdown.slice(0, detailsMatch.index).trimEnd()
    : rawMarkdown;
  const detailsSummary = detailsMatch
    ? detailsMatch[1].replace(/<[^>]+>/g, "").trim()
    : null;
  const detailsBody = detailsMatch ? detailsMatch[2].trim() : null;

  // Any other raw HTML in the source is printed literally by react-markdown,
  // so convert the handful of inline tags the book uses into markdown.
  const inlineHtmlToMarkdown = (content: string) =>
    content
      .replace(/<\/?small>/gi, "")
      .replace(/<strong>([\s\S]*?)<\/strong>/gi, "**$1**")
      .replace(/<em>([\s\S]*?)<\/em>/gi, "*$1*")
      .replace(/<br\s*\/?>/gi, "\n");

  const renderMarkdown = (content: string) => (
    <ReactMarkdown
      remarkPlugins={[remarkGfm, [remarkMath, { singleDollarTextMath: false }]]}
      rehypePlugins={[
        rehypeSlug,
        rehypeKatex,
        rehypeCjkLang,
        [rehypeAutolinkHeadings, { behavior: "append", properties: { className: ["anchor-link"] } }]
      ]}
      components={{
            // Tables scroll inside their own box on narrow screens or enlarged text.
            table: ({ children }) => (
              <div className="table-scroll">
                <table>{children}</table>
              </div>
            ),
            h1: ({ children, id }) =>
              hasHero ? null : (
                <>
                  {showTitle && doc.data.zh ? (
                    <span className="lz-plaque not-prose" aria-hidden="true">
                      <span lang="zh-Hant" className="zh">{String(doc.data.zh)}</span>
                    </span>
                  ) : null}
                  <h1 id={id} className={showTitle ? "heading-1 heading-1-visible" : "heading-1"}>{children}</h1>
                </>
              ),
            h2: ({ children, id }) => (
              <h2 id={id} className="heading-2">{children}</h2>
            ),
            h3: ({ children, id }) => (
              <h3 id={id} className="heading-3">{children}</h3>
            ),
            h4: ({ children, id }) => (
              <h4 id={id} className="heading-4">{children}</h4>
            ),
            h5: ({ children, id }) => (
              <h5 id={id} className="heading-5">{children}</h5>
            ),
            h6: ({ children, id }) => (
              <h6 id={id} className="heading-6">{children}</h6>
            ),
            // A paragraph that is exactly OPERATIONS_MAP_DIAGRAM, LINEAGE_CHART_DIAGRAM or CLASS_SAMPLE_VIDEO renders that block.
            p: ({ children }) =>
              children === "OPERATIONS_MAP_DIAGRAM" ? (
                <div className="my-8 not-prose">
                  <OperationsMap />
                </div>
              ) : children === "LINEAGE_CHART_DIAGRAM" ? (
                <div className="my-8 not-prose">
                  <LineageChart />
                </div>
              ) : children === "CLASS_SAMPLE_VIDEO" ? (
                <div className="my-8 not-prose">
                  <ClassSample />
                </div>
              ) : (
                <p className="para">{children}</p>
              ),
            hr: () => <hr className="section-divider" />,
            ul: ({ children }) => (
              <ul className="list-disc-custom">{children}</ul>
            ),
            ol: ({ children }) => (
              <ol className="list-decimal-custom">{children}</ol>
            ),
            a: ({ href, children, className }) => {
              // Heading anchors render as empty links, so they are left out. Headings keep their ids.
              if (className?.includes("anchor-link")) return null;
              const rawText = Array.isArray(children)
                ? children.map((child) => (typeof child === "string" ? child : "")).join(" ")
                : typeof children === "string"
                  ? children
                  : "";
              const isPaidMain = /(join the secret menu|book a divination)/i.test(rawText);
              const classNames = isPaidMain
                ? filledUsed
                  ? "btn-buy-outline"
                  : ((filledUsed = true), "btn-buy")
                : /^\s*download/i.test(rawText)
                  ? "btn-primary"
                  : /(book|view|learn more)/i.test(rawText)
                  ? "button-link"
                  : undefined;
              return (
                <a
                  href={href}
                  className={classNames}
                  target={href?.startsWith("http") ? "_blank" : undefined}
                  rel={href?.startsWith("http") ? "noreferrer" : undefined}
                >
                  {children}
                </a>
              );
            },
            img: ({ src, alt }) => <img src={src ?? ""} alt={alt ?? ""} loading="lazy" decoding="async" className="content-image" />
          }}
    >
      {inlineHtmlToMarkdown(content)}
    </ReactMarkdown>
  );

  return (
    <section className="space-y-8">
      {hasHero ? (
        <article className="hero-shell">
          <img
            src={cover}
            alt={title}
            className="hero-image"
          />
          <div className="hero-overlay" />
          <div className="hero-content">
            {dateLine}
            <h1 className="hero-title">{title.split(" | ")[0]}</h1>
            {heroDescription ? <p className="hero-description">{heroDescription}</p> : null}
          </div>
        </article>
      ) : null}
      {!hasHero && dateLine ? <div>{dateLine}</div> : null}
      {card ? (
        <div className="lz-split">
          <article className="content-shell prose prose-lg max-w-none">
            {renderMarkdown(markdown)}
          </article>
          <aside className="lz-card" aria-label="Booking">
            {card.zh ? <p lang="zh-Hant" className="zh m-0">{card.zh}</p> : null}
            <p className="lz-card-title">{card.title}</p>
            <p className="lz-card-price">{card.price}</p>
            {card.lines?.length ? (
              <ul>
                {card.lines.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            ) : null}
            {card.buttons?.map((b) => (
              <a key={b.href} href={b.href} className={b.style === "buy" ? "btn-buy" : "btn-buy-outline"}>
                {b.label}
              </a>
            ))}
          </aside>
        </div>
      ) : (
        <article className="content-shell prose prose-lg max-w-none">
          {renderMarkdown(markdown)}
        </article>
      )}
      {detailsBody ? (
        <article className="content-shell prose prose-lg max-w-none">
          <details className="reading-list">
            <summary>
              <strong>{detailsSummary}</strong>
            </summary>
            {renderMarkdown(detailsBody)}
          </details>
        </article>
      ) : null}
      {showNewsletter ? <NewsletterSignup /> : null}
    </section>
  );
}
