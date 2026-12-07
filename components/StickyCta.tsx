"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

// Phone-only bar that keeps the one action in reach while people read a long sales page.
const ACTIONS: Record<string, { label: string; href: string }> = {
  "": { label: "Book a reading", href: "https://wujixuan.janeapp.com/#/staff_member/1/treatment/65" },
  "/membership": { label: "Join The Secret Menu", href: "/join" },
  "/divination": { label: "Book a reading", href: "https://wujixuan.janeapp.com/#/staff_member/1/treatment/65" },
  "/coaching": { label: "Book a session", href: "https://buy.stripe.com/3cI6oGdLggwXcLA2il3Nm0B" }
};

// The bar steps aside while a booking or join button on the page itself is on screen,
// so it never covers that button or sits as a second copy of it.
const PAGE_CTA = "#main .btn-buy, #main .btn-buy-outline, #main .button-link, #main .btn-primary";

export default function StickyCta() {
  const pathname = (usePathname() ?? "").replace(/\/$/, "");
  const action = ACTIONS[pathname];
  const [hidden, setHidden] = useState(true);

  useEffect(() => {
    if (!action || typeof IntersectionObserver === "undefined") return;
    const targets = Array.from(document.querySelectorAll(PAGE_CTA));
    if (!targets.length) return;
    const visible = new Set<Element>();
    // The bar waits until the first booking button has scrolled off the top, then steps aside
    // whenever another booking button on the page is on screen.
    const update = () => {
      const past = targets[0].getBoundingClientRect().bottom < 0;
      setHidden(!past || visible.size > 0);
    };
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target));
      update();
    });
    targets.forEach((t) => io.observe(t));
    window.addEventListener("scroll", update, { passive: true });
    update();
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", update);
    };
  }, [action]);

  if (!action) return null;
  return (
    <>
      {/* Spacer the height of the bar, so it never covers the end of the page. */}
      <div aria-hidden="true" className="h-24 sm:hidden" />
      <div
        className={`fixed inset-x-0 bottom-0 z-40 border-t border-charcoal-800 bg-charcoal-950/95 px-4 py-3 backdrop-blur transition-transform duration-200 sm:hidden ${hidden ? "translate-y-full" : ""}`}
        aria-hidden={hidden}
      >
        <a href={action.href} className={`${pathname === "/membership" ? "btn-buy" : "btn-buy-outline bg-[#560b09]"} flex w-full justify-center self-auto`} tabIndex={hidden ? -1 : undefined}>
          {action.label} →
        </a>
      </div>
    </>
  );
}
