import type { Metadata } from "next";

// Lane Z coaching page: the YouTube descriptions ("apply" link) point here.
// Scope: magick and personal practice coaching, never health care.

const DESCRIPTION =
  "Private coaching in Chinese magick with Zachary Lui. Sixty minutes online, one on one. You leave with a practice built for your own life. $175 CAD + tax.";

// Coaching books the same way as a reading: the online Mahjong Divination hour on Jane (Zac, Dec 7 2026).
// Jane takes payment and tax; Zac emails the Zoom link.
const SESSION_URL = "https://wujixuan.janeapp.com/#/staff_member/1/treatment/65";

export const metadata: Metadata = {
  title: "Private Coaching",
  description: DESCRIPTION,
  alternates: { canonical: "/coaching" },
  openGraph: {
    title: "Private Coaching | Zachary Lui",
    description: DESCRIPTION,
    url: "/coaching",
    images: [{ url: "/images/og-coaching.jpg", width: 1200, height: 630 }]
  },
  twitter: {
    card: "summary_large_image",
    title: "Private Coaching | Zachary Lui",
    description: DESCRIPTION,
    images: ["/images/og-coaching.jpg"]
  }
};

const TOPICS: [string, string][] = [
  ["Mapping metaphors", "put your situation on the Chinese map, so you can see which part of it to work on"],
  ["Energy work", "qigong and neigong: standing, breathing and moving exercises, picked for what you are working on"],
  ["Correspondences and stacking", "each of the five phases links to a season, a direction, a colour, a taste and a planet. Stacking lines several up at once, so one working pushes one way"],
  ["Herbal magick and sorcery", "first you make contact with the herb, then you use it in a spell"]
];

const STEPS: [string, string][] = [
  ["Book on Jane", "Pick your time on my booking page and pay there. $175 CAD, with tax shown before you pay. In the intake, say it's for coaching."],
  ["Get the link", "I email you the Zoom link before the session. Times are Eastern."],
  ["Meet on Zoom", "Sixty minutes. You tell me what you want to change. We end by going back over the exercises, so you know what to do next."]
];

const FAQ: [string, string][] = [
  [
    "Do I need to have studied Chinese medicine?",
    "It helps. If you already know the five phases (wood, fire, earth, metal, water) and the channels, we get further in the hour. If you work another magick system, bring it, and we line it up with the Chinese one."
  ],
  [
    "Can I bring more than one topic?",
    "Yes. Pick from the list in any order. Most people get the most from one question worked all the way through."
  ],
  [
    "What do I leave with?",
    "A practice or ritual you can do at home without me, and a summary of the exercises we covered."
  ],
  [
    "Is this therapy or medical care?",
    "No. This is coaching in magick and personal practice. It is not medical treatment, diagnosis or health care."
  ]
];

// Service and FAQ for AI and search engines, built from the copy above so the two never drift.
const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": "https://zacharylui.ca/coaching/#service",
      name: "Private Coaching",
      serviceType: "Coaching in Chinese magick and personal practice",
      description: DESCRIPTION,
      url: "https://zacharylui.ca/coaching/",
      provider: { "@id": "https://zacharylui.ca/#person" },
      areaServed: { "@type": "Place", name: "Online" },
      offers: {
        "@type": "Offer",
        url: "https://zacharylui.ca/coaching/",
        price: 175,
        priceCurrency: "CAD",
        priceSpecification: { "@type": "UnitPriceSpecification", price: 175, priceCurrency: "CAD", valueAddedTaxIncluded: false }
      }
    },
    {
      "@type": "FAQPage",
      "@id": "https://zacharylui.ca/coaching/#faq",
      mainEntity: FAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } }))
    }
  ]
};

// One filled cinnabar button per page: the first is filled, any repeat is the outline.
function BookButton({ className = "", outline = false }: { className?: string; outline?: boolean }) {
  return (
    <a href={SESSION_URL} className={`${outline ? "btn-buy-outline" : "btn-buy"} ${className}`}>
      Book a session →
    </a>
  );
}

export default function CoachingPage() {
  return (
    <article className="mx-auto max-w-4xl py-2 sm:py-10">
      <span className="lz-plaque" aria-hidden="true"><span lang="zh-Hant" className="zh">指點</span></span>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }} />

      <header className="grid grid-cols-1 gap-8">
        <div>
          <p className="kicker">Private coaching</p>
          <h1 className="display mt-2 text-[1.45rem] leading-tight text-zinc-50 sm:text-[2.6rem]">
            An hour on your own practice, and a working you can do at home without me.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-zinc-300 sm:text-lg">
            Chinese medicine is magick. The map it uses to read the body, the five phases and the channels, also works on
            your life. Tell me what you want to change. We find where it sits on the map and build a practice for it that
            you can do at home.
          </p>
          <p className="mt-6 text-lg font-semibold text-zinc-50">
            $175 CAD + tax <span className="text-base font-normal text-zinc-400">· 60 minutes · online</span>
          </p>
          <BookButton className="mt-4" outline />
          <p className="mt-3 text-sm text-zinc-400">Opens my booking page on Jane with the online mahjong hour already selected. Pick a time, and say in the intake that it&apos;s for coaching.</p>
          <p className="mt-5 text-sm text-zinc-400">
            Need a read on a decision instead?{" "}
            <a href="/divination" className="underline decoration-zinc-500 underline-offset-4 hover:text-zinc-50">
              A reading
            </a>{" "}
            is the same hour, spent on the tiles.
          </p>
        </div>
        <img
          src="/images/lane-z/coaching-tile.webp"
          alt="Zachary Lui in a red robe and cap, picking a tile from the spread"
          width={1100}
          height={1021}
          className="w-full max-h-[520px] object-top border border-[#a8843f] p-1.5 object-cover"
        />
      </header>

      <section className="offer-card mt-14">
        <p className="kicker">What we can work</p>
        <h2 className="heading-2 mt-2">Bring any of these</h2>
        <ul className="mt-5 grid grid-cols-1 gap-2">
          {TOPICS.map(([name, detail]) => (
            <li key={name} className="border border-[#a8843f]/50 bg-[#1c0907]/60 px-4 py-3">
              <span className="text-zinc-100">{name}</span>
              <span className="text-zinc-400">. {detail.charAt(0).toUpperCase() + detail.slice(1)}</span>
            </li>
          ))}
        </ul>
        <p className="mt-5 leading-relaxed text-zinc-300">Say which when you book. You can change your mind on the call.</p>
      </section>

      <section className="mt-14">
        <h2 className="heading-2">How it works</h2>
        <ol className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {STEPS.map(([title, body], i) => (
            <li key={title} className="border border-[#a8843f]/50 bg-[#1c0907]/60 p-5">
              <p lang="zh-Hant" className="zh m-0 text-[1.8rem] text-[#d4ad5f]">{["一", "二", "三"][i]}</p>
              <p className="lz-sub mt-1">{title}</p>
              <p className="mt-2 leading-relaxed text-zinc-300">{body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-14">
        <h2 className="heading-2">Who this is for</h2>
        <p className="mt-3 leading-relaxed text-zinc-300">
          People who studied Chinese medicine and want to use it on their own lives. Magicians from other traditions who
          want the Chinese map under their work.
        </p>
      </section>

      <section className="mt-14 flex flex-col items-start gap-5 border border-[#a8843f]/50 bg-[#1c0907]/60 p-5 sm:flex-row sm:items-center">
        <img
          src="/images/lane-z/zac-table.webp"
          alt="Zachary Lui in a red robe and cap at the reading table"
          width={96}
          height={96}
          className="h-28 w-24 border border-[#a8843f] object-cover object-top"
        />
        <div>
          <p className="lz-sub">Zachary Lui</p>
          <p className="mt-1 leading-relaxed text-zinc-300">
            巫 (Wu), a shaman and Daoist folk priest, and a chaos magician working inside the Chinese system. His Master of Medical Qigong
            and his 茅山上清 Mao Shan Shangqing Daoist
            transmission come from Robert Youngs.
          </p>
                  </div>
      </section>

      <section className="mt-14">
        <h2 className="heading-2">Questions</h2>
        <dl className="mt-5 space-y-5">
          {FAQ.map(([q, a]) => (
            <div key={q}>
              <dt className="heading-3 m-0">{q}</dt>
              <dd className="mt-1 leading-relaxed text-zinc-300">{a}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="offer-card mt-14 text-center sm:text-left">
        <h2 className="heading-2">Book your hour</h2>
        <p className="mt-3 text-lg font-semibold text-zinc-50">
          $175 CAD + tax <span className="text-base font-normal text-zinc-400">· 60 minutes · online</span>
        </p>
        <BookButton className="mt-5" outline />
        <ul className="mt-6 list-disc space-y-1 pl-5 text-left leading-relaxed text-zinc-300">
          <li>Paid in full when you book. Payment holds your time.</li>
          <li>Non-refundable.</li>
          <li>
            One reschedule, with at least 48 hours&apos; notice. Less notice, or not
            joining within 15 minutes of the start, uses the session.
          </li>
          <li>If I have to move or cancel, you choose a new date or a full refund.</li>
          <li>Not recorded.</li>
        </ul>
        <p className="mt-4 text-sm text-zinc-400">
          Payments are processed by Wuji Xuan Life Wellness Ltd. It shows on the checkout page and your card statement.
        </p>
        <p className="mt-6 leading-relaxed text-zinc-300">
          Want to keep working between sessions?{" "}
          <a href="/membership" className="underline decoration-zinc-500 underline-offset-4 hover:text-zinc-50">
            The Secret Menu
          </a>{" "}
          is the monthly membership.
        </p>
      </section>

      <p className="mt-10 text-sm text-zinc-400">
        This is coaching in magick and personal practice. It is not medical treatment, diagnosis or health care. It is not
        clinical training, and it does not carry continuing-education credit.
      </p>
    </article>
  );
}
