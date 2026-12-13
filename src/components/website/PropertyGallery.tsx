"use client";

import Image from "next/image";
import { useState, useEffect, useRef } from "react";

type Props = {
  images: string[];
  title: string;
  listingType?: string | null;
};

export default function PropertyGallery({
  images,
  title,
  listingType,
}: Props) {
  const [active, setActive] = useState(0);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const total = images.length;

  function move(direction: number) {
    if (total > 0) {
      setActive((current) =>
        (current + direction + total) % total
      );
    }
  }

  useEffect(() => {
    function handleKey(event: KeyboardEvent) {
      if (!dialogRef.current?.open || total < 2) return;

      if (event.key === "ArrowRight") {
        setActive((current) => (current + 1) % total);
      }

      if (event.key === "ArrowLeft") {
        setActive((current) =>
          (current - 1 + total) % total
        );
      }
    }

    window.addEventListener("keydown", handleKey);

    return () =>
      window.removeEventListener("keydown", handleKey);
  }, [total]);

  if (!total) {
    return (
      <div className="flex aspect-[4/3] sm:aspect-[16/10] items-center justify-center rounded-xl bg-[#E1E8E2] text-sm text-[#648174]">
        Property photos coming soon
      </div>
    );
  }

  const arrowClass =
    "absolute top-1/2 z-10 flex h-11 w-11 " +
    "-translate-y-1/2 items-center justify-center " +
    "rounded-full bg-white/95 text-xl text-[#003020] " +
    "shadow-md transition-colors hover:bg-[#E0A020]";

  return (
    <div className="min-w-0 space-y-3">

      {/* Main property photograph */}
      <div className="group relative aspect-[4/3] sm:aspect-[16/10] overflow-hidden rounded-xl bg-[#E1E8E2]">

        <Image
          key={images[active]}
          src={images[active]}
          alt={`${title} - photo ${active + 1}`}
          fill
          unoptimized
          priority={active === 0}
          sizes="(min-width: 1024px) 65vw, 100vw"
          className="object-cover motion-safe:animate-[propertyPhotoIn_450ms_ease-out]"
        />

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />

        {(listingType === "rent" ||
          listingType === "sale") && (
          <span className="absolute left-4 top-4 rounded-md bg-[#003020] px-3 py-1.5 text-xs font-semibold text-white shadow-sm">
            {listingType === "rent"
              ? "For Rent"
              : "For Sale"}
          </span>
        )}

        {total > 1 && (
          <>
            <button
              type="button"
              aria-label="Previous photo"
              onClick={() => move(-1)}
              className={`${arrowClass} left-3`}
            >
              ‹
            </button>

            <button
              type="button"
              aria-label="Next photo"
              onClick={() => move(1)}
              className={`${arrowClass} right-3`}
            >
              ›
            </button>
          </>
        )}

        <div
          aria-live="polite"
          className="absolute bottom-3 left-3 sm:bottom-4 sm:left-4 rounded-md bg-black/60 px-3 py-1.5 text-xs font-medium text-white"
        >
          {active + 1} / {total} Photos
        </div>

        <button
          type="button"
          onClick={() => dialogRef.current?.showModal()}
          className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 flex items-center gap-2 rounded-md bg-white px-3 py-3 text-xs font-semibold text-[#003020] shadow-md transition-colors hover:bg-[#E0A020]"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            aria-hidden="true"
          >
            <path d="M8 3H3v5M16 3h5v5M3 16v5h5M21 16v5h-5" />
          </svg>
          View Photos
        </button>
      </div>

      {/* Scrollable thumbnails */}
      {total > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-2">

          {images.map((url, index) => (
            <button
              key={url}
              type="button"
              aria-label={`View photo ${index + 1}`}
              aria-pressed={active === index}
              onClick={() => setActive(index)}
              className={`group relative aspect-[4/3] w-[23%] min-w-[76px] sm:min-w-[85px] max-w-[155px] shrink-0 overflow-hidden rounded-lg border-2 transition-all duration-300 ${
                active === index
                  ? "border-[#E0A020]"
                  : "border-transparent opacity-75 hover:opacity-100"
              }`}
            >
              <Image
                src={url}
                alt={`${title} thumbnail ${index + 1}`}
                fill
                unoptimized
                sizes="155px"
                className="object-cover transition-transform duration-300 motion-safe:group-hover:scale-105"
              />
            </button>
          ))}
        </div>
      )}

      {/* Fullscreen image viewer */}
      <dialog
        ref={dialogRef}
        aria-label="Property photo viewer"
        className="fixed inset-0 m-auto h-[100dvh] max-h-none w-screen max-w-none border-0 bg-[#08110e] p-0 text-white backdrop:bg-black/90"
      >
        <div className="flex h-full flex-col">

          <div className="flex items-center justify-between gap-4 p-4 sm:px-8">
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold">
                {title}
              </p>
              <p className="mt-1 text-xs text-white/60">
                Photo {active + 1} of {total}
              </p>
            </div>

            <button
              type="button"
              aria-label="Close photo viewer"
              onClick={() => dialogRef.current?.close()}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/10 text-2xl hover:bg-white/20"
            >
              ×
            </button>
          </div>

          <div className="relative min-h-0 flex-1">
            <Image
              key={`full-${active}`}
              src={images[active]}
              alt={`${title} - photo ${active + 1}`}
              fill
              unoptimized
              sizes="100vw"
              className="object-contain motion-safe:animate-[propertyPhotoIn_350ms_ease-out]"
            />

            {total > 1 && (
              <>
                <button
                  type="button"
                  aria-label="Previous photo"
                  onClick={() => move(-1)}
                  className={`${arrowClass} left-4`}
                >
                  ‹
                </button>

                <button
                  type="button"
                  aria-label="Next photo"
                  onClick={() => move(1)}
                  className={`${arrowClass} right-4`}
                >
                  ›
                </button>
              </>
            )}
          </div>

          <div className="flex justify-start gap-2 overflow-x-auto p-4">
            {images.map((url, index) => (
              <button
                key={url}
                type="button"
                aria-label={`View photo ${index + 1}`}
                aria-pressed={active === index}
                onClick={() => setActive(index)}
                className={`relative h-16 w-24 shrink-0 overflow-hidden rounded-md border-2 ${
                  active === index
                    ? "border-[#E0A020]"
                    : "border-transparent opacity-60"
                }`}
              >
                <Image
                  src={url}
                  alt={`${title} thumbnail ${index + 1}`}
                  fill
                  unoptimized
                  sizes="96px"
                  className="object-cover"
                />
              </button>
            ))}
          </div>
        </div>
      </dialog>

      <style>{`
        @keyframes propertyPhotoIn {
          from {
            opacity: 0.35;
            transform: scale(1.015);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
      `}</style>
    </div>
  );
}
