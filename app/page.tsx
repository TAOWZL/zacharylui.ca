import type { Metadata } from "next";
import IndexSignupForm from "@/components/IndexSignupForm";

// Online front door. Follows the Lane Z rules (see lib/laneZ.ts): no clinic
// name, address, phone, R.Ac title or acupuncture link on this page. The
// three-doors page for in-person work lives at /in-person.

const TITLE = "Zachary Lui | Chinese Magick and Divination Online";
const DESCRIPTION =
  "Wu shaman, Daoist folk priest and Master of Medical Qigong. Mahjong readings on Zoom or in Toronto, and The Secret Menu membership, in Chinese medicine as magick.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: "/", images: ["/images/og-magick.jpg"] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/images/og-magick.jpg"] }
};

type Offer = {
  kicker: string;
  name: string;
  body: string;
  detail: string;
  cta: string;
  href: string;
  more?: { label: string; href: string };
  paper?: boolean;
  primary?: boolean;
};

const OFFERS: Offer[] = [
  {
    kicker: "Readings",
    name: "Readings",
    body: "I read mahjong tiles on a red cloth. You bring your questions: a business call, a move, the decisions you keep circling back to. I read what's going on and the paths in front of you, and you leave with your next moves.",
    detail: "$175 CAD + tax, 60 minutes. On Zoom, or in person in Toronto. Eight readings a week, and Secret Menu members get first pick.",
    cta: "Book a reading",
    href: "/divination",
    primary: true,
  },
  {
    kicker: "Membership",
    name: "The Secret Menu",
    body: "One recorded class a month, also cut into short chunks, and each one trains a working. December's class, on December 14, opens a meta map of the mudras, worked through Kūn (坤), the Earth seal. Every Monday a drill on the month's working arrives by email. Send me what happened and your questions, and I answer them in the next class.",
    detail: "$75 CAD a month + tax. The first 20 members keep that rate. Cancel any time.",
    cta: "Join The Secret Menu",
    href: "https://6a86-zac.systeme.io/join-secret-menu?utm_source=zacharylui.ca&utm_medium=site&utm_campaign=secret-menu",
    more: { label: "What's inside", href: "/membership" },
    paper: true
  },
  {
    kicker: "Commissioned",
    name: "Ritual Work",
    body: "Protection and cleansing, ancestor work, deity petition and offering, from the Tangmi, Daoist and Wu lineages. Every commission begins with a divination session, and not every request is taken.",
    detail: "Quotes start at $1,500 CAD + tax. You get the quote before anything begins.",
    cta: "About ritual work",
    href: "/ritual"
  }
];

// Lane Z appearances only, four max so the section stays light. Clinic press stays on /press.
// Cover art loads from Apple Podcasts' artwork CDN (160px squares).
const art = (path: string) => `https://is1-ssl.mzstatic.com/image/thumb/${path}/160x160bb.jpg`;
const FEATURED = [
  {
    show: "Qiological",
    title: "Ep. 340, Alchemy, Magic, and Channel Personalities",
    href: "https://qiological.com/podcast/alchemy-magic-and-channel-personalities-zachary-lui/",
    img: art("Podcasts211/v4/69/76/9d/69769dfc-c7f8-3ed9-c19a-6e12467d167f/mza_13318356769921450566.jpg")
  },
  {
    show: "Black Beryl",
    title: "Buddhist Ritual Magic, with Pierce Salguero of Penn State",
    href: "https://open.spotify.com/episode/6pJs76mESwXJEHW7hONCEL",
    img: art("Podcasts211/v4/36/2a/fc/362afcc7-b5ce-e80d-0f92-ef13f93c498d/mza_17174706515285653761.jpg")
  },
  {
    show: "Learn Feng Shui",
    title: "Honoring Our Ancestors and Feng Shui for Burial",
    href: "https://podcasts.apple.com/us/podcast/honoring-our-ancestors-and-feng-shui-for-burial-with-zac-lui/id1486212016?i=1000632002729",
    img: art("Podcasts211/v4/b3/1b/5d/b31b5d5d-7ab5-2771-1c95-df61c1542ae3/mza_13874763813627147720.jpg")
  },
  {
    show: "Deeper Down the Rabbit Hole",
    title: "Co-host, with Andrieh Vitimus",
    href: "https://ddtrh.com",
    img: art("Podcasts123/v4/d0/bb/4d/d0bb4d3d-1c6f-6d7f-9b2c-86852da64667/mza_8988145111910738095.jpg")
  }
];

// One Person entity for AI and search engines to attach the podcasts and channels to.
// Lane Z rules: lineage, not licence. No clinic name, address, R.Ac or clinic URLs here.
const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://zacharylui.ca/#person",
      name: "Zachary Lui",
      alternateName: "Zac Lui",
      url: "https://zacharylui.ca/",
      image: "https://zacharylui.ca/images/og-magick.jpg",
      description:
        "Wu shaman and Daoist folk priest of the Mao Shan Shangqing transmission, Master of Medical Qigong, and a Tangmi practitioner. Teaches Chinese medicine as magick.",
      homeLocation: { "@type": "Place", name: "Toronto, Ontario, Canada" },
      knowsAbout: [
        "Chinese medicine as magick",
        "Daoist ritual",
        "Mao Shan Shangqing Daoism",
        "Chinese esoteric Buddhism (Tangmi)",
        "Wu shamanism",
        "Divination",
        "Qigong"
      ],
      sameAs: ["https://www.youtube.com/@thezacharylui", "https://www.instagram.com/thezacharylui/"],
      // Guest episodes, the show he co-hosts, and the "Cited in" articles below.
      subjectOf: [
        ...FEATURED.map((f) =>
          f.title.startsWith("Co-host")
            ? { "@type": "PodcastSeries", name: f.show, url: f.href }
            : { "@type": "PodcastEpisode", name: f.title, url: f.href, partOfSeries: { "@type": "PodcastSeries", name: f.show } }
        ),
        {
          "@type": "Article",
          headline: "Are Asian Folk Traditions “Pagan”?",
          url: "https://benebellwen.com/2026/02/19/are-asian-folk-traditions-pagan/",
          datePublished: "2026-02-19",
          author: { "@type": "Person", name: "Benebell Wen" }
        }
      ]
    },
    {
      "@type": "WebSite",
      "@id": "https://zacharylui.ca/#website",
      url: "https://zacharylui.ca/",
      name: "Zachary Lui",
      description: DESCRIPTION,
      publisher: { "@id": "https://zacharylui.ca/#person" },
      inLanguage: "en"
    }
  ]
};

export default function HomePage() {
  const secret = OFFERS[1];
  return (
    <article className="pb-4 text-center">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }} />

      {/* Title card: the plaque and the offer over a real spread of tiles on the red cloth. */}
      <div className="lz-bleed relative -mt-4 overflow-hidden bg-[#150605] sm:-mt-8">
        <img
          src="/images/lane-z/tiles-hero.webp"
          alt="Mahjong tiles spread on a cloth for a reading"
          width={1536}
          height={740}
          className="block h-44 w-full object-cover sm:h-56 lg:hidden"
        />
        <div className="relative mx-auto -mt-12 max-w-[1180px] px-4 pb-12 sm:pb-16 lg:mt-0 lg:grid lg:grid-cols-[minmax(0,1fr)_400px] lg:items-center lg:gap-14 lg:px-8 lg:py-14">
          <div>

        <div className="inline-block border-[6px] border-[#3a1a0e] bg-[#120605] px-8 pb-4 pt-5 shadow-[0_14px_30px_rgba(0,0,0,0.45)] outline outline-2 -outline-offset-[12px] outline-[#a8843f] sm:px-14">
          <p lang="zh-Hant" className="zh m-0 pl-[0.3em] text-[2.6rem] leading-none tracking-[0.3em] text-[#d4ad5f] sm:text-[3.4rem]">巫占卜</p>
          <p className="lz-cap mb-0 mt-3 whitespace-nowrap text-[#d9bf92] max-sm:!tracking-[0.12em]">Readings · Teaching · Ritual</p>
        </div>
        <p className="display mx-auto mb-0 mt-7 max-w-xl text-[1.5rem] leading-snug text-[#d4ad5f] sm:text-[1.6rem]">&ldquo;Before you make any rash decisions, let&apos;s pop you on for a reading.&rdquo;</p>
        <p className="lz-cap mb-0 mt-2 text-[#d9bf92]">What I tell people at the table</p>
        <p className="mx-auto mb-0 mt-5 max-w-xl text-lg text-[#f1dcb8]">Bring the decision you can&apos;t settle, the timing question, the situation that won&apos;t move. Mahjong divination with Zachary Lui: 60 minutes, $175 CAD + tax, on Zoom or in Toronto.</p>
        <div className="mt-4 flex flex-wrap justify-center gap-3 [&>a]:min-w-[13rem] [&>a]:justify-center max-sm:[&>a]:w-full">
          <a href="https://wujixuan.janeapp.com/#/staff_member/1/treatment/65" className="btn-buy-outline" data-umami-event="Reading click" data-umami-event-page="/">Book online</a>
          <a href="https://wujixuan.janeapp.com/#/staff_member/1/treatment/63" className="btn-buy-outline" data-umami-event="Reading click" data-umami-event-page="/">Book in Toronto</a>
        </div>
        <p className="mb-0 mt-3 text-sm text-[#d9bf92]">Opens my booking page on Jane with your reading already selected. Pick a time. One reschedule with 48 hours&apos; notice.</p>
          </div>
          <figure className="m-0 hidden border border-[#d4ad5f] p-1.5 lg:block">
            <img
              src="/images/lane-z/reading-tile.webp"
              alt="Zachary Lui in a red robe and cap, smiling with a mahjong tile in his hand at a reading"
              width={1028}
              height={1356}
              className="block aspect-[4/5] w-full object-cover object-top"
            />
          </figure>
        </div>
      </div>

      <section className="mx-auto grid max-w-5xl items-center gap-8 pt-10 sm:pt-14 md:grid-cols-[300px_1fr] md:gap-12 md:text-left">
        <figure className="mx-auto m-0 w-[62%] max-w-[300px] border border-[#d4ad5f] p-1.5 md:w-full">
          <img
            src="/images/lane-z/zac-portrait.webp"
            alt="Zachary Lui in a maroon changshan and dark beads"
            width={1100}
            height={1324}
            className="block h-auto w-full"
          />
        </figure>
        <div>
        <h1 className="display m-0 text-[2.6rem] leading-[1.05] sm:text-[3.8rem]">I&apos;m a Wu, a shaman.</h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-[#d9bf92] md:mx-0">
          And a chaos magician. I work Daoist and Tangmi magick, and that&apos;s how I take Chinese medicine apart and make it work.
        </p>
        <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-[#d4ad5f] md:mx-0">
          Daoist folk priest of the Mao Shan Shangqing (<span lang="zh-Hant">茅山上清</span>) transmission and Master of Medical Qigong, from Robert Youngs. Magick under Andrieh Vitimus.
        </p>
        </div>
      </section>

      <section aria-label="Word of mouth" className="mx-auto max-w-3xl pt-16 sm:pt-24">
        <div className="lz-rule" aria-hidden="true"><span /></div>
        <p lang="zh-Hant" className="zh mt-5 pl-[0.6em] text-[1.9rem] tracking-[0.6em] text-[#d4ad5f]">口碑</p>
        <p className="lz-cap m-0 text-[#d9bf92]">Word of mouth</p>
        <figure className="m-0 mt-8">
          <blockquote className="m-0 font-display text-[22px] leading-snug text-[#f1dcb8] sm:text-[28px]">
            &ldquo;His approach has a tangible authenticity that never strays into a new-age-y confusion. He somehow integrates everything in a clear, direct manner&hellip;&rdquo;
          </blockquote>
          <figcaption className="lz-cap mt-5 text-[#d4ad5f]">Josh N.</figcaption>
        </figure>
        <p className="lz-cap mt-12 text-[#d9bf92]">Heard on</p>
        <ul className="mx-auto mt-4 grid max-w-2xl grid-cols-2 gap-4 p-0 sm:grid-cols-4">
          {FEATURED.map((f) => (
            <li key={f.show} className="list-none">
              <a href={f.href} className="block no-underline">
                <img src={f.img} alt={`${f.show} podcast cover`} width={160} height={160} loading="lazy" className="mx-auto block h-auto w-full max-w-[140px] border border-[#a8843f]" />
                <span className="mt-2 block text-sm text-[#d9bf92]">{f.show}</span>
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-base text-[#d9bf92]">Named by Benebell Wen in <a href="https://benebellwen.com/2026/02/19/are-asian-folk-traditions-pagan/">Are Asian Folk Traditions &ldquo;Pagan&rdquo;?</a></p>
      </section>

      <section aria-label="The menu" className="pt-16 sm:pt-24">
        <div className="lz-rule" aria-hidden="true"><span /></div>
        <p lang="zh-Hant" className="zh mt-5 pl-[0.6em] text-[1.9rem] tracking-[0.6em] text-[#d4ad5f]">價目</p>
        <p className="lz-cap m-0 text-[#d9bf92]">The menu</p>
        <div className="lz-menu mt-5">
          <a href="/divination"><span lang="zh-Hant" className="zh text-[1.8rem] text-[#d4ad5f]">占卜</span><span className="display text-xl">Readings</span><span className="lz-cap text-[#d9bf92]">$175</span></a>
          <a href="/membership"><span lang="zh-Hant" className="zh text-[1.8rem] text-[#d4ad5f]">隱藏菜單</span><span className="display text-xl">Secret Menu</span><span className="lz-cap text-[#d9bf92]">$75 a month</span></a>
          <a href="/coaching"><span lang="zh-Hant" className="zh text-[1.8rem] text-[#d4ad5f]">指點</span><span className="display text-xl">Coaching</span><span className="lz-cap text-[#d9bf92]">$175</span></a>
          <a href="/ritual"><span lang="zh-Hant" className="zh text-[1.8rem] text-[#d4ad5f]">法事</span><span className="display text-xl">Ritual work</span><span className="lz-cap text-[#d9bf92]">From $1,500</span></a>
          <a href="/free-index"><span lang="zh-Hant" className="zh text-[1.8rem] text-[#d4ad5f]">免費</span><span className="display text-xl">The Index</span><span className="lz-cap text-[#d4ad5f]">Free</span></a>
        </div>
        <p className="lz-cap mt-4 text-[#d9bf92]">Prices in CAD, plus tax</p>
      </section>

      <section aria-label="The room" className="pt-12 sm:pt-20">
        <div className="lz-gal">
          <img src="/images/lane-z/altar-caishen.webp" alt="Zachary Lui's altar: a gold Caishen between two lit lanterns, a gold ingot and bowls of offerings below" width={1000} height={1575} loading="lazy" className="aspect-[3/4] w-full object-cover object-[50%_35%]" />
          <img src="/images/lane-z/hands-tiles.webp" alt="Zachary Lui's hands working a mahjong spread, an embroidered blue cuff at the wrist" width={1100} height={1467} loading="lazy" className="aspect-[3/4] w-full object-cover" />
          <img src="/images/lane-z/robe-profile.webp" alt="Zachary Lui in profile at the table, the embroidered back of his red robe toward the camera" width={1000} height={1297} loading="lazy" className="aspect-[3/4] w-full object-cover object-top" />
        </div>
      </section>

      <section id="readings" className="grid items-center gap-10 pt-16 text-left sm:pt-24 md:grid-cols-2 md:gap-14">
        <div className="border border-[#a8843f] p-2">
          <img src="/images/lane-z/reading-laugh.webp" alt="Zachary Lui in a red robe and cap, laughing as he lays out mahjong tiles" width={1040} height={932} loading="lazy" className="block aspect-[10/9] w-full object-cover" />
        </div>
        <div>
          <p lang="zh-Hant" className="zh m-0 text-[1.3rem] tracking-[0.5em] text-[#d4ad5f]">後房占卜</p>
          <h2 className="display mt-3 text-[2.4rem] leading-tight sm:text-[3.2rem]">The back room</h2>
          <p className="mt-5 text-lg leading-relaxed">Bring your questions. I read the tiles on a red cloth, and we work out your best moves.</p>
          <p className="lz-cap mb-0 mt-6 text-[#d4ad5f]">From the table</p>
          <p className="mt-2 text-base leading-relaxed text-[#d9bf92]">In a reading, I told someone they had a knack for a particular spirit. They&apos;d never have picked it for themselves. They worked it, and that spirit led them into more of their own development, and to other spirits after it. They came back and told me I was right on the money.</p>
          <p className="lz-cap mt-5 text-[#d9bf92]">$175 CAD + tax · 60 minutes · online or Toronto</p>
          <div className="mt-6 flex flex-wrap gap-3 [&>a]:min-w-[15rem] [&>a]:justify-center max-sm:[&>a]:w-full">
            <a href="https://wujixuan.janeapp.com/#/staff_member/1/treatment/65" className="btn-buy-outline" data-umami-event="Reading click" data-umami-event-page="/">Book online</a>
            <a href="https://wujixuan.janeapp.com/#/staff_member/1/treatment/63" className="btn-buy-outline" data-umami-event="Reading click" data-umami-event-page="/">Book in Toronto</a>
          </div>
          <p className="mt-4 text-base"><a href="/divination" className="cta-link">How a reading runs, and the terms</a></p>
        </div>
      </section>

      <section aria-label="How a reading works" className="pt-12 sm:pt-16">
        <div className="lz-steps">
          <div><span lang="zh-Hant" aria-hidden="true" className="zh text-[1.8rem] text-[#d4ad5f]">一</span><p className="display mb-0 mt-2 text-xl">Book on Jane</p><p className="mb-0 mt-1 text-base text-[#d9bf92]">Pick a time. Online or in Toronto.</p></div>
          <div><span lang="zh-Hant" aria-hidden="true" className="zh text-[1.8rem] text-[#d4ad5f]">二</span><p className="display mb-0 mt-2 text-xl">Bring your questions</p><p className="mb-0 mt-1 text-base text-[#d9bf92]">Whatever you&apos;re about to decide. Bring as many as the hour holds.</p></div>
          <div><span lang="zh-Hant" aria-hidden="true" className="zh text-[1.8rem] text-[#d4ad5f]">三</span><p className="display mb-0 mt-2 text-xl">An hour on the tiles</p><p className="mb-0 mt-1 text-base text-[#d9bf92]">I read them in front of you and tell you why each one says what it says.</p></div>
        </div>
        <p className="mt-6 text-base text-[#d9bf92]">
          <span lang="zh-Hant" className="zh mr-3 tracking-[0.2em] text-[#d4ad5f]">本店規矩</span>No free readings. <span className="mx-2 text-[#a8843f]">·</span> Not a substitute for your therapist or your doctor.
        </p>
      </section>


      <section aria-label="The Secret Menu" className="pt-16 sm:pt-24">
        <div className="lz-rule" aria-hidden="true"><span /></div>
        <div className="mx-auto mt-10 max-w-5xl overflow-hidden border border-[#d4ad5f] bg-[#1c0907] text-left">
          <img src="/images/lane-z/altar-deities-top.webp" alt="Zachary Lui's altar: porcelain Fu, Lu and Shou and a gold Caishen in a row" width={1100} height={482} loading="lazy" className="block aspect-[1100/482] w-full object-cover" />
          <div className="relative grid grid-cols-[minmax(0,1fr)] gap-x-12 p-7 sm:p-10 lg:grid-cols-2">
            <span lang="zh-Hant" aria-hidden="true" className="zh absolute right-5 top-5 flex h-14 w-14 rotate-[-4deg] items-center justify-center bg-[#c8281f] text-center text-[0.95rem] leading-tight text-cream-50">會員<br />專用</span>
            <div>
            <p lang="zh-Hant" className="zh m-0 text-[1.3rem] tracking-[0.5em] text-[#d4ad5f]">隱藏菜單</p>
            <h2 className="display mt-3 pr-12 text-[1.7rem] leading-tight min-[360px]:text-[1.9rem] min-[400px]:text-[2.2rem] sm:pr-16 sm:text-[2.8rem]">The Secret Menu</h2>
            <p className="display mt-4 text-[1.2rem] leading-snug text-[#d9bf92]">My grandfather gave his recipes to a Chinatown restaurant, and I can still order the dishes that never made the menu.</p>
            </div>
            <div className="lg:pt-16">
            <p className="lz-cap mb-0 mt-5 text-[#d4ad5f] lg:mt-0">On the menu this month</p>
            <p className="mt-2 text-base leading-relaxed">{secret.body}</p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <a href={secret.href} className="btn-buy">Join</a>
              <a href="/membership" className="cta-link text-base">What&apos;s inside</a>
            </div>
            <p className="mb-0 mt-4 text-base text-[#d9bf92]">{secret.detail}</p>
            </div>
          </div>
        </div>
      </section>

      <section id="index" className="mx-auto max-w-3xl pt-16 sm:pt-24">
        <div className="lz-rule" aria-hidden="true"><span /></div>
        <p lang="zh-Hant" className="zh mt-6 text-[1.3rem] tracking-[0.5em] text-[#d4ad5f]">免費</p>
        <h2 className="display mt-2 text-[1.8rem] leading-snug sm:text-[2.2rem]">Want the map? The free Index, two sources under every entry.</h2>
        <div className="mt-6 text-left">
          <IndexSignupForm id="bottom" />
          <p className="mt-3 text-sm text-[#d9bf92]">
            Your PDFs open the moment you sign up. You also get emails from me, Zachary Lui, on Chinese medicine as magick, and now and then one names something I sell. Unsubscribe any time.
          </p>
        </div>
        <p className="mt-8 text-base text-[#d9bf92]">
          Questions first? DM me MAP on Instagram, <a href="https://www.instagram.com/thezacharylui/">@thezacharylui</a>.
        </p>
      </section>
    </article>
  );
}
