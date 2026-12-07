"use client";

import { usePathname } from "next/navigation";
import { isLaneZPath } from "@/lib/laneZ";

// Marks Lane Z pages with .lane-z so Lane Z-only styles never reach the clinic pages.
export default function LaneZRoot({ className, children }: { className: string; children: React.ReactNode }) {
  const pathname = usePathname() ?? "";
  return <div className={isLaneZPath(pathname) ? `${className} lane-z` : className}>{children}</div>;
}
