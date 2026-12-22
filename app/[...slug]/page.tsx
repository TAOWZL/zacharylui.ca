import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MarkdownPage } from "@/components/MarkdownPage";
import { getAllDocs, getDocBySlug, inferDescription } from "@/lib/content";
import { isLaneZPath } from "@/lib/laneZ";
import RedirectTo from "@/components/RedirectTo";

// Name of the page or site an old page forwards to.
function redirectName(url: string): string {
  if (url.startsWith("/membership")) return "The Secret Menu";
  if (url.startsWith("/about-this-book")) return "the book";
  return url.includes("torontoqigong.ca") ? "Toronto Qigong" : "Wuji Xuan Life Wellness";
}

type PageProps = {
  params: Promise<{ slug: string[] }>;
};

export function generateStaticParams() {
  const docs = getAllDocs().filter((doc) => doc.slug !== "");
  const params: { slug: string[] }[] = [];
  const seen = new Set<string>();

  for (const doc of docs) {
    if (!seen.has(doc.slug)) {
      params.push({ slug: doc.slug.split("/") });
      seen.add(doc.slug);
    }

    const aliases = Array.isArray(doc.data.aliases)
      ? doc.data.aliases
      : doc.data.aliases
        ? [doc.data.aliases]
        : [];
    for (const alias of aliases) {
      const aliasSlug = alias
        .toLowerCase()
        .replace(/[^\w\s-]/g, "")
        .trim()
        .replace(/\s+/g, "-");
      if (!aliasSlug || seen.has(aliasSlug)) continue;
      params.push({ slug: aliasSlug.split("/") });
      seen.add(aliasSlug);
    }
  }

  return params;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug: slugParts } = await params;
  const slug = slugParts.join("/");
  const doc = getDocBySlug(slug);
  if (!doc) return {};
  // Clinic pages forward to the clinic sites (frontmatter `redirect:`), point their
  // canonical there and stay out of search and the sitemap.
  if (doc.data.redirect) {
    return {
      title: { absolute: redirectName(doc.data.redirect) },
      robots: { index: false, follow: true },
      alternates: { canonical: doc.data.redirect }
    };
  }
  // Old or duplicate URLs forward to the one live page and stay out of search.
  if (slug.toLowerCase() !== doc.slug.toLowerCase()) {
    return { robots: { index: false, follow: true }, alternates: { canonical: `/${doc.slug}` } };
  }

  const title = doc.data.title ?? "Zachary Lui";
  const description = inferDescription(doc);
  // SVG heroes do not render as social previews, so they fall through to the default.
  const ownImage = doc.data.ogImage ?? doc.data.image ?? doc.data.cover;
  const image =
    ownImage && !ownImage.endsWith(".svg")
      ? ownImage
      : isLaneZPath(`/${doc.slug}`)
        ? "/images/og-magick.jpg"
        : "/images/og-plain.jpg";

  return {
    // The layout template appends the brand, so a title already carrying it stays as written.
    title: title.includes("Zachary Lui") ? { absolute: title } : title,
    description,
    alternates: {
      canonical: `/${doc.slug}`
    },
    robots: doc.data.noindex ? { index: false, follow: false } : undefined,
    openGraph: {
      title,
      description,
      url: `/${doc.slug}`,
      images: [{ url: image }]
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image]
    }
  };
}

export default async function DocPage({ params }: PageProps) {
  const { slug: slugParts } = await params;
  const slug = slugParts.join("/");
  const doc = getDocBySlug(slug);
  if (!doc) notFound();
  if (doc.data.redirect) {
    return <RedirectTo href={doc.data.redirect} label={`Continue to ${redirectName(doc.data.redirect)}`} />;
  }
  if (slug.toLowerCase() !== doc.slug.toLowerCase()) {
    return <RedirectTo href={`/${doc.slug}/`} label={doc.data.title ?? "Continue"} />;
  }
  // Lane Z pages carry an Article tied to the homepage Person, so AI and search engines
  // credit each chapter and lesson to the same Zachary Lui. Clinic and noindex pages carry none.
  const path = `/${doc.slug}`;
  const isLegal = /(^|\/)(terms|course-terms|privacy)$/.test(doc.slug);
  const showSchema = isLaneZPath(path) && !doc.data.noindex && !isLegal;
  const rawDate = doc.data.date as unknown;
  const datePublished =
    rawDate instanceof Date ? rawDate.toISOString().slice(0, 10) : rawDate ? String(rawDate) : undefined;
  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: doc.data.title ?? "Zachary Lui",
    description: inferDescription(doc),
    url: `https://zacharylui.ca${path}/`,
    mainEntityOfPage: `https://zacharylui.ca${path}/`,
    ...(datePublished ? { datePublished } : {}),
    inLanguage: "en",
    author: { "@type": "Person", "@id": "https://zacharylui.ca/#person", name: "Zachary Lui", url: "https://zacharylui.ca/" },
    publisher: { "@id": "https://zacharylui.ca/#person" },
    isPartOf: { "@id": "https://zacharylui.ca/#website" }
  };
  // Offer pages (frontmatter `service:`) carry a Service with its price instead of an
  // Article, so AI and search engines read them as something to book, not a blog post.
  const service = (doc.data as Record<string, unknown>).service as
    | { type: string; price: number; billing?: "month"; from?: boolean; area?: string[] }
    | undefined;
  const url = `https://zacharylui.ca${path}/`;
  const serviceLd = service
    ? {
        "@context": "https://schema.org",
        "@type": "Service",
        "@id": `${url}#service`,
        name: (doc.data.title ?? service.type).split(" | ")[0],
        serviceType: service.type,
        description: inferDescription(doc),
        url,
        provider: { "@id": "https://zacharylui.ca/#person" },
        areaServed: (service.area ?? ["Online"]).map((name) => ({ "@type": "Place", name })),
        offers: {
          "@type": "Offer",
          url,
          priceCurrency: "CAD",
          ...(service.from ? {} : { price: service.price }),
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            priceCurrency: "CAD",
            ...(service.from ? { minPrice: service.price } : { price: service.price }),
            valueAddedTaxIncluded: false,
            ...(service.billing === "month" ? { billingDuration: "P1M", unitCode: "MON" } : {})
          }
        }
      }
    : null;
  // A "## Questions" section of "### question" headings becomes FAQPage markup, built from
  // the visible text so the two never drift.
  const plain = (t: string) =>
    t
      .replace(/\\\$/g, "$")
      .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
      .replace(/[*_`]/g, "")
      .replace(/\s+/g, " ")
      .trim();
  const faqSection = doc.content.match(/^## Questions\s*\n([\s\S]*?)(?=^## |^---\s*$|^\*[^*\s]|(?![\s\S]))/m)?.[1] ?? "";
  const faqs = [...faqSection.matchAll(/^### (.+)\n([\s\S]*?)(?=^### |(?![\s\S]))/gm)]
    .map((m) => ({ q: plain(m[1]), a: plain(m[2]) }))
    .filter((f) => f.q && f.a);
  const faqLd = faqs.length
    ? {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } }))
      }
    : null;
  const mainLd = serviceLd ?? articleLd;
  const pageLd = faqLd
    ? { "@context": "https://schema.org", "@graph": [{ ...mainLd, "@context": undefined }, faqLd] }
    : mainLd;
  return (
    <>
      {showSchema ? (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageLd) }} />
      ) : null}
      <MarkdownPage doc={doc} />
    </>
  );
}
