import type { Metadata } from "next";
import RedirectTo from "@/components/RedirectTo";

// Retired URL. Forwards straight to the clinic acupuncture page and stays out of search.
export const metadata: Metadata = {
  title: { absolute: "Wuji Xuan Life Wellness" },
  robots: { index: false, follow: true },
  alternates: { canonical: "https://wujixuan.ca/acupuncture" }
};

export default function Page() {
  return <RedirectTo href="https://wujixuan.ca/acupuncture" label="Continue to Wuji Xuan Life Wellness" />;
}
