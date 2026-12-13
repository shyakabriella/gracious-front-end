import Image from "next/image";
import Link from "next/link";
import type { Property } from "@/types/property";
import { formatPrice } from "@/lib/properties";

export default function PropertyCard({
  property,
  compact = false,
}: {
  property: Property;
  compact?: boolean;
}) {
  const price = property.currency
    ? `${new Intl.NumberFormat("en-US", {
        maximumFractionDigits: 0,
      }).format(property.price)} ${property.currency}`
    : formatPrice(property.price);

  const specifications = [
    typeof property.beds === "number" && property.beds > 0
      ? `${property.beds} Beds`
      : null,
    typeof property.baths === "number" && property.baths > 0
      ? `${property.baths} Baths`
      : null,
  ].filter(Boolean);

  return (
    <article
      data-layout="compact-property-card"
      className={`group h-full overflow-hidden rounded-xl border border-gray-200 bg-white transition-all duration-200 hover:shadow-md ${
        compact ? "p-0" : "p-1.5"
      }`}
    >
      <Link
        href={`/properties/${property.slug}`}
        className="block h-full rounded-lg focus-visible:outline-2 focus-visible:outline-[#025a58]"
        aria-label={`View ${property.location}`}
      >
        <div className={`relative w-full overflow-hidden bg-slate-100 ${
          compact ? "aspect-video" : "aspect-[5/4] rounded-lg"
        }`}>
          {property.image ? (
            <Image
              src={property.image}
              alt={`${property.location} property`}
              fill
              sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover transition-transform duration-300 group-hover:scale-105"
              unoptimized
            />
          ) : (
            <div className="flex h-full flex-col items-center justify-center gap-2 text-slate-400">
              <svg
                width="30"
                height="30"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                aria-hidden="true"
              >
                <path d="m3 10 9-7 9 7v10H3z" />
                <path d="M9 20v-7h6v7" />
              </svg>

              <span className="text-xs">
                Property photo coming soon
              </span>
            </div>
          )}
        </div>

        <div className={compact ? "p-4" : "px-1.5 pb-2 pt-2.5"}>
          <p className={`font-bold text-[#003020] ${
            compact ? "text-xl leading-6" : "text-[16px] leading-5"
          }`}>
            {price}
          </p>

          <h3 className={`mt-1 text-[13px] font-semibold leading-5 text-gray-800 ${
            compact ? "line-clamp-2" : "truncate"
          }`}>
            {property.location}
          </h3>

          {specifications.length > 0 && (
            <p className="mt-0.5 text-[12px] leading-5 text-gray-500">
              {specifications.join(" · ")}
            </p>
          )}

          <div className="mt-0.5 flex items-center gap-1 text-[12px] text-gray-500">
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="#d4a321"
              className="shrink-0"
              aria-hidden="true"
            >
              <path d="M12 2a8 8 0 0 0-8 8c0 6 8 12 8 12s8-6 8-12a8 8 0 0 0-8-8zm0 11a3 3 0 1 1 0-6 3 3 0 0 1 0 6z" />
            </svg>

            <span className="truncate">
              {property.address}
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}
