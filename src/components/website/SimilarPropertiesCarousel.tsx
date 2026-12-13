"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import PropertyCard from "./PropertyCard";
import type { Property } from "@/types/property";

type Props = {
  properties: Property[];
};

export default function SimilarPropertiesCarousel({
  properties,
}: Props) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [paused, setPaused] = useState(false);

  function move(direction: number) {
    const track = trackRef.current;

    if (!track) return;

    const card = track.firstElementChild as HTMLElement | null;

    if (!card) return;

    const gap =
      parseFloat(window.getComputedStyle(track).columnGap) || 16;

    const step = card.offsetWidth + gap;

    const maxScroll =
      track.scrollWidth - track.clientWidth;

    if (maxScroll <= 2) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const behavior = reducedMotion ? "auto" : "smooth";

    if (
      direction > 0 &&
      track.scrollLeft >= maxScroll - 5
    ) {
      track.scrollTo({ left: 0, behavior });
    } else if (
      direction < 0 &&
      track.scrollLeft <= 5
    ) {
      track.scrollTo({ left: maxScroll, behavior });
    } else {
      track.scrollBy({
        left: step * direction,
        behavior,
      });
    }
  }

  useEffect(() => {
    if (
      paused ||
      hovered ||
      focused ||
      properties.length < 2
    ) return;

    const preference = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const timer = window.setInterval(() => {
      if (!preference.matches && !document.hidden) {
        move(1);
      }
    }, 4500);

    return () => window.clearInterval(timer);
  }, [paused, hovered, focused, properties.length]);

  if (!properties.length) return null;

  const controlClass =
    "flex h-11 w-11 items-center justify-center rounded-full border border-[#003020]/20 bg-white text-[#003020] transition-colors hover:bg-[#003020] hover:text-white focus-visible:outline-2 focus-visible:outline-[#B58A24]";

  return (
    <section
      aria-label="Similar properties"
      className="mt-12 border-t border-[#003020]/10 pt-9 sm:mt-16 sm:pt-12"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setFocused(false);
        }
      }}
    >
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">

        <div>
          <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#9B741C]">
            Explore More
          </p>

          <h2 className="text-2xl font-bold text-[#003020] sm:text-3xl">
            Similar Properties
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            Discover other properties you may like.
          </p>
        </div>

        {properties.length > 1 && (
          <div className="flex items-center gap-2">

            <button
              type="button"
              aria-label="Previous property"
              onClick={() => move(-1)}
              className={controlClass}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>

            <button
              type="button"
              aria-label={paused ? "Play carousel" : "Pause carousel"}
              onClick={() => setPaused(!paused)}
              className={controlClass}
            >
              {paused ? (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="m8 5 12 7-12 7z" />
                </svg>
              ) : (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M7 5h4v14H7zm6 0h4v14h-4z" />
                </svg>
              )}
            </button>

            <button
              type="button"
              aria-label="Next property"
              onClick={() => move(1)}
              className={controlClass}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>

          </div>
        )}
      </div>

      <div
        ref={trackRef}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        onTouchStart={() => setPaused(true)}
      >
        {properties.map((property) => (
          <div
            key={property.slug}
            className="w-[82%] shrink-0 snap-start motion-safe:transition-transform motion-safe:duration-300 motion-safe:hover:-translate-y-1 sm:w-[calc((100%_-_1rem)/2)] lg:w-[calc((100%_-_3rem)/4)]"
          >
            <PropertyCard
              property={property}
              compact
            />
          </div>
        ))}
      </div>

      <div className="mt-6 text-center">
        <Link
          href="/properties"
          className="inline-flex items-center gap-3 rounded-lg bg-[#003020] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#07543B]"
        >
          View All Properties
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  );
}
