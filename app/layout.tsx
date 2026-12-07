import type { Metadata } from "next";
import "./globals.css";
import "@fontsource/eb-garamond/500.css";
import "@fontsource/eb-garamond/600.css";
import "@fontsource/eb-garamond/700.css";
import "@fontsource/bodoni-moda/500.css";
import "@fontsource/bodoni-moda/600.css";
import "@fontsource/jost/400.css";
import "@fontsource/jost/500.css";
import "@fontsource/noto-serif-tc/900.css";
import { siteConfig } from "@/site.config";
import FooterContact from "@/components/FooterContact";
import LaneZRoot from "@/components/LaneZRoot";
import StickyCta from "@/components/StickyCta";
import HeaderNav, { HeaderHomeLink } from "@/components/HeaderNav";
import { FooterNav, FooterDisclaimer } from "@/components/FooterBody";

// Cookie-free analytics (Umami Cloud, free Hobby plan). Paste the Website ID from
// cloud.umami.is to switch it on; empty means off. Events are sent to Umami.
const UMAMI_WEBSITE_ID = "352369a4-0fbc-4fa1-b35c-1378ebc411bb";

// Cookie-free page counts (GoatCounter), switched on Dec 6 2026. Runs alongside Umami;
// empty means off.
const GOATCOUNTER_CODE = "zacharylui";

// Fallback for any page that sets no description of its own.
const SITE_DESCRIPTION =
  "Zachary Lui teaches Chinese medicine as magick, with every operation traced to named sources. Wu shaman and Daoist folk priest, based in Toronto.";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Zachary Lui",
    template: "%s | Zachary Lui"
  },
  description: SITE_DESCRIPTION,
  openGraph: {
    type: "website",
    title: "Zachary Lui",
    description: SITE_DESCRIPTION,
    url: siteConfig.url,
    images: ["/images/og-plain.jpg"]
  },
  robots: {
    index: true,
    follow: true
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const year = new Date().getFullYear();

  return (
    <html lang="en">
      <body>
        <a href="#main" className="skip-link">Skip to content</a>
        {GOATCOUNTER_CODE ? (
          <script
            data-goatcounter={`https://${GOATCOUNTER_CODE}.goatcounter.com/count`}
            async
            src="https://gc.zgo.at/count.js"
          />
        ) : null}
        {UMAMI_WEBSITE_ID ? (
          <>
            <script defer src="https://cloud.umami.is/script.js" data-website-id={UMAMI_WEBSITE_ID} />
            {/* Events for the clicks that make money: Stripe checkouts, Jane bookings, Index signups. */}
            <script
              dangerouslySetInnerHTML={{
                __html: `document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a[href]");if(!a||!window.umami)return;var h=a.href,n=/stripe\\.com|systeme\\.io/.test(h)?"Checkout click":/janeapp\\.com/.test(h)?"Jane click":null;if(n)window.umami.track(n,{page:location.pathname,button:(a.textContent||"").trim().slice(0,60),offer:/3cI6oGaz4a8z3b05ux3Nm0H|treatment\\/(63|65|3)\\b/.test(h)?"reading":/systeme\\.io|3cI8wObD81C38vkg9b3Nm0w/.test(h)?"secret-menu":/3cI6oGdLggwXcLA2il3Nm0B/.test(h)?"coaching":"other",href:h.slice(0,120)})});document.addEventListener("submit",function(e){if(window.umami&&/kit|convertkit/.test(e.target.action||""))window.umami.track("Index signup",{page:location.pathname})},true);`
              }}
            />
          </>
        ) : null}
        <LaneZRoot className="mx-auto flex min-h-screen w-full max-w-6xl flex-col px-4 py-4 sm:px-6 sm:py-8 lg:px-8">
          <header className="header-shell">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <HeaderHomeLink className="home-name inline-flex min-h-[44px] items-center gap-[0.25em] text-xl font-display font-semibold tracking-wide text-cream-50 visited:text-cream-50 no-underline md:text-2xl">
                <span aria-hidden="true" lang="zh-Hant" className="chop zh mr-2 h-9 w-9 items-center justify-center bg-[#c8281f] text-[1.3rem] text-cream-50">巫</span><span className="first text-cinnabar-400">Zachary</span> Lui
              </HeaderHomeLink>
              <HeaderNav />
            </div>
          </header>

          <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">{children}</main>
          <StickyCta />

          <footer className="footer-shell">
            <div className="grid gap-8 md:grid-cols-2">
              <FooterContact />

              <FooterNav />
            </div>

            <FooterDisclaimer />

            <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-charcoal-800 pt-4 text-xs text-zinc-400">
              <p>&copy; {year} Zachary Lui. All rights reserved.</p>
              <p>
                <a href="/terms#privacy" className="inline-flex min-h-[44px] max-w-full items-center text-zinc-400 visited:text-zinc-400 no-underline hover:text-cream-50">Privacy</a>
              </p>
            </div>
          </footer>
        </LaneZRoot>
      </body>
    </html>
  );
}
