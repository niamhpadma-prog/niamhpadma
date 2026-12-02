"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

export interface CarouselPhoto {
  src: string;
  alt: string;
}

// A swipeable photo gallery: native scroll-snap for touch and trackpads,
// arrow buttons and arrow keys for mouse users, and a thumbnail strip so you
// can jump straight to any picture. Built for the Restore (Água) accommodation, where
// the pictures do the selling.
export function PhotoCarousel({ photos, label }: { photos: CarouselPhoto[]; label: string }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const thumbsRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  const goTo = useCallback(
    (i: number) => {
      const track = trackRef.current;
      if (!track) return;
      const next = (i + photos.length) % photos.length;
      track.scrollTo({ left: next * track.clientWidth, behavior: "smooth" });
    },
    [photos.length]
  );

  // Keep the counter and thumbnails in step with swiping.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        setIndex(Math.round(track.scrollLeft / Math.max(1, track.clientWidth)));
      });
    };
    track.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      track.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Keep the active thumbnail visible in the strip.
  useEffect(() => {
    const strip = thumbsRef.current;
    const thumb = strip?.children[index] as HTMLElement | undefined;
    if (!strip || !thumb) return;
    const left = thumb.offsetLeft - strip.clientWidth / 2 + thumb.clientWidth / 2;
    strip.scrollTo({ left, behavior: "smooth" });
  }, [index]);

  const arrow =
    "absolute top-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-full bg-cream/90 text-espresso shadow-md flex items-center justify-center text-xl hover:bg-white transition-colors";

  return (
    <div role="region" aria-roledescription="carousel" aria-label={label}>
      <div className="relative">
        <div
          ref={trackRef}
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") {
              e.preventDefault();
              goTo(index + 1);
            } else if (e.key === "ArrowLeft") {
              e.preventDefault();
              goTo(index - 1);
            }
          }}
          className="flex overflow-x-auto snap-x snap-mandatory rounded-3xl [scrollbar-width:none] [&::-webkit-scrollbar]:hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-sage"
        >
          {photos.map((p, i) => (
            <div
              key={p.src}
              className="relative flex-none w-full aspect-[4/3] snap-center bg-sand/30"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${photos.length}`}
            >
              <Image
                src={p.src}
                alt={p.alt}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 720px"
                priority={i === 0}
              />
            </div>
          ))}
        </div>

        <button type="button" onClick={() => goTo(index - 1)} aria-label="Previous photo" className={`${arrow} left-3`}>
          &lsaquo;
        </button>
        <button type="button" onClick={() => goTo(index + 1)} aria-label="Next photo" className={`${arrow} right-3`}>
          &rsaquo;
        </button>
        <p className="absolute bottom-3 right-4 rounded-full bg-espresso/60 px-3 py-1 font-sans text-xs text-cream">
          {index + 1} / {photos.length}
        </p>
      </div>

      <div
        ref={thumbsRef}
        className="mt-3 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:thin]"
        aria-label="Choose a photo"
      >
        {photos.map((p, i) => (
          <button
            key={p.src}
            type="button"
            onClick={() => goTo(i)}
            aria-label={`Show photo ${i + 1}`}
            aria-current={i === index}
            className={`relative flex-none w-20 h-14 md:w-24 md:h-16 rounded-xl overflow-hidden transition-opacity ${
              i === index ? "ring-2 ring-espresso opacity-100" : "opacity-60 hover:opacity-100"
            }`}
          >
            <Image src={p.src} alt="" fill className="object-cover" sizes="96px" />
          </button>
        ))}
      </div>
    </div>
  );
}
