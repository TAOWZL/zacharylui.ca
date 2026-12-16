"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/site.config";
import { isLaneZPath } from "@/lib/laneZ";

// On Lane Z pages the top menu stays inside Lane Z: no links to the clinic
// pages (About, Services, Press carry the clinic and acupuncture details).
// Readings are the main door, so they lead the menu.
const LANE_Z_NAV = [
  { label: "Readings", short: "Readings", href: "/divination" },
  { label: "Free Index", short: "Index", href: "/free-index" },
  { label: "The Secret Menu", short: "Secret Menu", href: "/membership", sale: true },
  { label: "Coaching", short: "Coaching", href: "/coaching", more: true },
  { label: "Watch", short: "Watch", href: "/watch", more: true },
  { label: "Writing", short: "Read", href: "/writing", more: true }
];

// The Secret Menu is the main sale, so its pill carries the cinnabar of anything paid.
const saleClass =
  "inline-flex min-h-[44px] items-center rounded-md border border-cinnabar-500 bg-cinnabar-600/25 px-2 py-1.5 text-base font-semibold sm:px-3 text-cream-50 visited:text-cream-50 no-underline hover:bg-cinnabar-600 hover:text-cream-50";

const linkClass =
  "inline-flex min-h-[44px] items-center rounded-md border border-charcoal-800 bg-charcoal-950/70 px-2 py-1.5 text-base sm:px-3 text-cream-200 visited:text-cream-200 no-underline hover:border-cinnabar-500 hover:text-cream-50";

export default function HeaderNav() {
  const pathname = usePathname() ?? "";
  const laneZ = isLaneZPath(pathname);
  const items: { label: string; short?: string; href: string; sale?: boolean; more?: boolean }[] = laneZ
    ? LANE_Z_NAV
    : siteConfig.nav.map((item) => ({ label: item.label, href: item.slug ? `/${item.slug}` : "/" }));
  const extra = items.filter((item) => item.more);
  const here = pathname.replace(/\/$/, "");
  const moreRef = useRef<HTMLDetailsElement>(null);
  // The phone More menu closes on a tap outside it, on Escape and on scroll.
  useEffect(() => {
    const close = () => moreRef.current?.removeAttribute("open");
    const onDown = (e: Event) => {
      if (moreRef.current?.open && !moreRef.current.contains(e.target as Node)) close();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && moreRef.current?.open) {
        close();
        moreRef.current.querySelector("summary")?.focus();
      }
    };
    const onScroll = () => moreRef.current?.open && close();
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);
  return (
    <nav aria-label="Main" className="relative flex flex-wrap items-center gap-1.5 sm:gap-2">
      {items.map((item) => (
        <a
          key={item.href}
          href={item.href}
          aria-current={pathname.replace(/\/$/, "") === item.href ? "page" : undefined}
          className={`${item.sale && pathname.replace(/\/$/, "") !== item.href ? saleClass : linkClass}${item.more ? " max-sm:!hidden" : ""}`}
        >
          {item.short ? (
            <>
              {/* Short labels keep the phone menu compact. */}
              <span className="sm:hidden">{item.short}</span>
              <span className="hidden sm:inline">{item.label}</span>
            </>
          ) : (
            item.label
          )}
        </a>
      ))}
      {extra.length > 0 ? (
        <details ref={moreRef} className="nav-more sm:hidden">
          <summary className={linkClass} data-current={extra.some((item) => item.href === here) ? "" : undefined}>More</summary>
          <div className="absolute right-0 top-full z-20 mt-1 flex min-w-[10rem] flex-col p-1">
            {extra.map((item) => (
              <a key={item.href} href={item.href} aria-current={item.href === here ? "page" : undefined} className={linkClass}>
                {item.label}
              </a>
            ))}
          </div>
        </details>
      ) : null}
    </nav>
  );
}

export function HeaderHomeLink({ className, children }: { className: string; children: React.ReactNode }) {
  const pathname = usePathname() ?? "";
  const href = isLaneZPath(pathname) ? "/" : "/in-person";
  return (
    <a href={href} className={className}>
      {children}
    </a>
  );
}
