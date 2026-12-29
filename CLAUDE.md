# zacharylui.ca

Zachary Lui's personal site. It has two halves that never mix:

- **Lane Z** (the default, almost every page): Chinese medicine as magick. The free Index, The Secret Menu membership, Private Coaching, Mahjong Divination, Commissioned Ritual, Watch, Writing.
- **Clinic pages** (the exception): the paths listed in `CLINIC_PREFIXES` in `lib/laneZ.ts` (/about, /acupuncture, /qigong, /reiki, /services, /in-person and the rest). They carry the acupuncture and clinic details.

Previous versions of this file described an older "three doors" clinic site, with Wuji Xuan NAP, LocalBusiness schema and acupuncture keywords on the homepage. That brief is retired. Do not follow it.

## Stack

- Next.js static export, served by GitHub Pages at zacharylui.ca.
- Pages: `docs/*.md` (rendered by `app/[...slug]/page.tsx` and `components/MarkdownPage.tsx`). Custom routes live in `app/` (homepage, coaching, free-index, join, members, watch, writing).
- Nav: `components/HeaderNav.tsx`. Footer: `components/FooterBody.tsx`. Lane split: `lib/laneZ.ts`.
- `scripts/postbuild.mjs` writes sitemap.xml, robots.txt and llms.txt into `out/`.
- `npm run build` must pass before any PR.

## Workflow

- Work on a branch and open a PR. Never push to main.
- Merging to main deploys the live site (workflow on docs/, public/, app/, components/, lib/, scripts/). Zac merges, or says "merge".
- Before a PR: build, then screenshot every changed page at 1280px and 390px wide.

## The firewall (hard rule)

- Lane Z pages never link to or name clinic pages, the clinic, acupuncture, patients or Wuji Xuan in body copy. Lane Z nav and footer come from `isLaneZPath`. New pages are Lane Z by default.
- Exceptions already in place, leave them as they are: the "Payments are processed by Wuji Xuan Life Wellness Ltd." line on checkout and offer pages, and the seller name on /terms and /course-terms.
- Clinic pages: do not shrink, restructure or rework them. They only need to point to JaneApp for acupuncture.
- Wuji Xuan's own site and assets are off-limits. Never edit, copy or reuse them.
- Divination bookings go through Jane, not Stripe or cal.com (Zac, Dec 7 2026). Online: Jane treatment/65 (Mahjong Divination, online, Zac only). In person: Jane treatment/63 (Zac only). treatment/3 is Divination Coaching (tarot, Zac and Andrieh), linked only from the clinic services page. Every other page links /divination, and the offer is called a "reading" everywhere. Private Coaching books the same online hour, Jane treatment/65, with "say it's for coaching" in the intake (Zac, Dec 7 2026); no Stripe or cal.com for coaching.
- llms.txt reads `CLINIC_PREFIXES` and leaves clinic pages out. Keep it that way.

## Copy rules (everything on the site)

- No em dashes. Use commas, colons or full stops.
- Chinese characters are traditional only.
- No concessions or apologies in copy under Zac's name. State a limit as scope, never as a shortfall.
- On Lane Z, authority comes from lineage, transmission, teachers and named sources: Wu (巫), a shaman, and Daoist folk priest (Mao Shan Shangqing 茅山上清 transmission from Robert Youngs; "Daoist priest" without "folk" is retired, Dec 7 2026), Andrieh Vitimus, named translators and editions. It never comes from licence, clinic, patients or years in practice.
- Never describe Zac as an herbalist or imply he prescribes herbs.
- Lane Z is education and spiritual work. No health claims, no outcome promises, no "cure", "heal" or "treat" for a condition.
- Clinic pages: R.Ac is the only title. No testimonials of any kind. The CTCMPAO name appears only in the footer disclaimer and on the privacy page. Say "TCM pattern assessment", never "diagnosis".
- Run every draft through the anti-ai pattern strip before it ships.

## Colour rules

Defined in `tailwind.config.ts` and `app/globals.css`.

**Lane Z: the banquet hall (Zac, Dec 7 2026).** A 1930s Cantonese back room: oxblood red room (#6b0f0c), gold hairlines (#d4ad5f), black lacquer panels, light film grain on desktop. Headings in Bodoni Moda, body in Jost, Chinese in Noto Serif TC 900. All of it hangs off `.lane-z` and `body:has(.lane-z)` in the "Lane Z: the banquet hall" block of `app/globals.css`, so clinic pages never see it.

- On Lane Z, paid actions use the gold outline (`.btn-buy-outline`, "Book a reading"). The one filled cinnabar button is the Secret Menu Join (`.btn-buy`). Gold fill (`.btn-primary`) marks the free Index and downloads.
- The Secret Menu block is black lacquer in a gold frame on Lane Z (the cream paper card is retired there). `.offer-card-paper` renders that way automatically on Lane Z.
- Homepage: plaque 巫占卜, the film frame (real reading photo), lineage line, 價目 menu, photo row, back room, 一二三 steps, Secret Menu, Index. Photos live in `public/images/lane-z/`, graded to the room. Never use the same photo twice on a page, and no crystals, tarot or Western ceremonial gear in Lane Z photos.
- No diamonds as list separators; plain dots or nothing.

**Clinic pages** keep the ink ground (`charcoal-950` #14100c) and cream text. Gold marks the free Index, cinnabar marks paid, paper (`bg-paper-100`) is the one talisman-paper block.

- Review Umami "Reading click" against "Checkout click" after 30 days to decide whether a reading takes the filled button.
- Exception: "Cut from the curriculum" tiles in the nine operations grid stay cinnabar on purpose.

## Structured data (AI and search)

- Homepage: Person (`#person`) and WebSite. `subjectOf` lists podcast appearances and citations. Add new press there.
- Offer pages: add a `service:` block to the frontmatter and the page emits Service plus Offer (CAD, tax extra) instead of Article.
  ```yaml
  service:
    type: Mahjong divination reading
    price: 175
    from: true        # optional, "from $X" pricing
    billing: month    # optional, subscriptions
    area: [Online, "Toronto, Ontario, Canada"]
  ```
- FAQ: a `## Questions` section made of `### question` headings, placed before the closing disclaimers, emits FAQPage from the visible text. Answers restate what the page already says. Nothing new.
- Dated pages (`date:` in frontmatter) show a visible `<time>` and carry datePublished.
- When a price changes, change it on the page and in the `service:` block together.

## Analytics

Umami Cloud (free Hobby plan, cookie-free), switched by `UMAMI_WEBSITE_ID` in `app/layout.tsx`. Empty means off. When on, it counts page views plus four events, each tagged with the page: "Checkout click" (Stripe or systeme.io), "Jane click", "Index signup" and "Class sample play" (first play of the free class clip, `components/ClassSample.tsx`).

GoatCounter (`GOATCOUNTER_CODE`, site code `zacharylui`) is off. Zac chose Umami as the only analytics tool (Dec 6 2026); leave `GOATCOUNTER_CODE` empty.
