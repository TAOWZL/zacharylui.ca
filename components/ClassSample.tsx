"use client";

import { useRef } from "react";

type Umami = { track: (name: string, data?: Record<string, unknown>) => void };

// A free, uncut stretch of the Hand Seals class, so visitors see the teaching before they join.
// Nothing but the poster loads until play is pressed. The first play is counted in Umami.
export default function ClassSample() {
  const counted = useRef(false);
  const onPlay = () => {
    if (counted.current) return;
    counted.current = true;
    (window as unknown as { umami?: Umami }).umami?.track("Class sample play", { page: location.pathname });
  };
  return (
    <figure className="m-0">
      <video
        className="block aspect-video w-full border border-[#a8843f] bg-black"
        controls
        playsInline
        preload="none"
        poster="/images/kun-class-sample.jpg"
        onPlay={onPlay}
        aria-label="Free sample from the Hand Seals class, 2 minutes 24 seconds"
      >
        <source src="/videos/kun-class-sample.mp4" type="video/mp4" />
        <track kind="captions" src="/videos/kun-class-sample.vtt" srcLang="en" label="English" />
      </video>
      <figcaption className="mt-3 text-base leading-relaxed text-[#d9bf92]">
        From the Hand Seals class, uncut. 2 min 24 s. The narration is an AI version of my voice.
      </figcaption>
    </figure>
  );
}
