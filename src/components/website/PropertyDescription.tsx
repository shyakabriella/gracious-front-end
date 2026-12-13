"use client";

import { useEffect, useId, useRef, useState } from "react";

type Props = {
  description?: string | null;
};

export default function PropertyDescription({
  description,
}: Props) {
  const [expanded, setExpanded] = useState(false);
  const contentId = useId();
  const textRef = useRef<HTMLParagraphElement>(null);
  const [contentHeight, setContentHeight] = useState(0);

  const content =
    description?.trim() ||
    "Contact Gracious Investment for more details about this property.";

  useEffect(() => {
    const element = textRef.current;

    if (!element) return;

    const measure = () => {
      setContentHeight(element.scrollHeight);
    };

    measure();

    const observer = new ResizeObserver(measure);
    observer.observe(element);

    return () => observer.disconnect();
  }, [content]);

  const isLong = contentHeight > 112;

  return (
    <div>
      <div className="relative">
        <div
          id={contentId}
          className="overflow-hidden motion-safe:transition-[max-height] motion-safe:duration-500 motion-safe:ease-in-out"
          style={{
            maxHeight: contentHeight
              ? expanded || !isLong
                ? contentHeight
                : 112
              : undefined,
          }}
        >
          <div
            className="min-w-0"
          >
            <p ref={textRef} className="whitespace-pre-line break-words text-sm leading-7 text-gray-600">
              {content}
            </p>
          </div>
        </div>

        {isLong && (
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-white to-transparent transition-opacity duration-300 ${
              expanded ? "opacity-0" : "opacity-100"
            }`}
          />
        )}
      </div>

      {isLong && (
        <button
          type="button"
          aria-expanded={expanded}
          aria-controls={contentId}
          onClick={() => setExpanded(!expanded)}
          className="group mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#003020] transition-colors hover:text-[#9B741C] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B58A24]"
        >
          {expanded ? "Read Less" : "Read More"}

          <svg
            width="17"
            height="17"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
            className={`motion-safe:transition-transform motion-safe:duration-300 ${
              expanded ? "rotate-180" : ""
            }`}
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </button>
      )}
    </div>
  );
}
