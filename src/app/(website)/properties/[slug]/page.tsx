import SimilarProperties from "@/components/website/SimilarProperties";
import PropertyDescription from "@/components/website/PropertyDescription";
import { Suspense } from "react";
import Image from "next/image";
import PropertyGallery from "@/components/website/PropertyGallery";
import Link from "next/link";
import { notFound } from "next/navigation";
import { apiUrl } from "@/lib/auth/server";
import PropertyInquiryForm from "@/components/website/PropertyInquiryForm";

type PageProps = {
  params: Promise<{ slug: string }>;
};

type ImageRecord = {
  id?: number;
  url?: string | null;
  is_cover?: boolean;
};

type PropertyRecord = {
  title: string;
  slug: string;
  reference?: string | null;
  description?: string | null;
  listing_type?: string | null;
  asking_price?: string | number | null;
  currency?: string | null;
  province?: string | null;
  district?: string | null;
  sector?: string | null;
  address?: string | null;
  bedrooms?: number | null;
  bathrooms?: number | null;
  land_size_sqm?: string | number | null;
  building_size_sqm?: string | number | null;
  parking_spaces?: number | null;
  is_furnished?: boolean | null;
  cover_image?: ImageRecord | null;
  images?: ImageRecord[];
  category?: {
    name?: string | null;
  } | null;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return (
    typeof value === "object" &&
    value !== null &&
    !Array.isArray(value)
  );
}

function validImageUrl(value: unknown): value is string {
  if (typeof value !== "string") return false;

  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}

function displayPrice(property: PropertyRecord): string {
  const price = Number(property.asking_price);

  if (
    property.asking_price === null ||
    property.asking_price === undefined ||
    !Number.isFinite(price) ||
    price <= 0
  ) {
    return "Price on request";
  }

  if (property.currency === "RWF" || property.currency === "USD") {
    return new Intl.NumberFormat("en-RW", {
      style: "currency",
      currency: property.currency,
      maximumFractionDigits: 0,
    }).format(price);
  }

  return price.toLocaleString("en-RW");
}

async function PropertyDetailsContent({ params }: PageProps) {
  const { slug } = await params;

  let property: PropertyRecord;

  try {
    const response = await fetch(
      apiUrl(`/public/properties/${encodeURIComponent(slug)}`),
      {
        cache: "no-store",
        headers: { Accept: "application/json" },
      }
    );

    if (response.status === 404) {
      throw new Error("PROPERTY_NOT_FOUND");
    }

    if (!response.ok) {
      throw new Error("Property API unavailable");
    }

    const payload: unknown = await response.json();

    if (!isRecord(payload) || !isRecord(payload.property)) {
      throw new Error("Invalid property API response");
    }

    const result = payload.property;

    if (
      typeof result.title !== "string" ||
      typeof result.slug !== "string"
    ) {
      throw new Error("Invalid property details");
    }

    property = result as PropertyRecord;
  } catch (error) {
    if (
      error instanceof Error &&
      error.message === "PROPERTY_NOT_FOUND"
    ) {
      notFound();
    }

    return (
      <section className="mx-auto max-w-7xl px-5 py-32">
        <h1 className="text-3xl font-semibold text-[#123b39]">
          Property temporarily unavailable
        </h1>
        <p className="mt-4 text-slate-600">
          We could not load this property right now.
          Please try again later.
        </p>
        <Link
          href="/properties"
          className="mt-6 inline-block text-[#025a58] underline"
        >
          Browse properties
        </Link>
      </section>
    );
  }

  const location = [
    property.address,
    property.sector,
    property.district,
    property.province,
  ]
    .filter((value): value is string =>
      typeof value === "string" && value.trim().length > 0
    )
    .join(", ");

  const imageRecords = [
    property.cover_image,
    ...(Array.isArray(property.images) ? property.images : []),
  ];

  const images = Array.from(
    new Set(
      imageRecords
        .map((image) => image?.url)
        .filter(validImageUrl)
    )
  );

  const specifications = [
    ["Bedrooms", property.bedrooms],
    ["Bathrooms", property.bathrooms],
    ["Parking Spaces", property.parking_spaces],
    ["Land Size", property.land_size_sqm],
    ["Building Size", property.building_size_sqm],
  ].filter((entry) =>
    entry[1] !== null &&
    entry[1] !== undefined &&
    entry[1] !== ""
  );

  const whatsappMessage = encodeURIComponent(
    `Hello Gracious Investment, I am interested in ${property.title}. Reference: ${property.reference || property.slug}. https://graciousinvestment.com/properties/${encodeURIComponent(property.slug)}`
  );

  const listingLabel =
    property.listing_type === "rent"
      ? "For Rent"
      : property.listing_type === "sale"
        ? "For Sale"
        : "Property";

  const cardClass =
    "rounded-xl border border-[#003020]/10 bg-white p-4 sm:p-6 shadow-sm transition-shadow duration-300 hover:shadow-md";

  return (
    <div className="min-h-screen bg-[#FAF7EF] text-slate-900 [color-scheme:light]">
      <style>{`
        @keyframes graciousDetailsIn {
          from {
            opacity: 0;
            transform: translateY(15px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>

      <section className="mx-auto w-full max-w-[1600px] px-3 pb-12 pt-28 sm:px-6 sm:pb-16 lg:px-[5.5%] lg:pt-40">

        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-5 flex flex-wrap items-center gap-2 text-xs text-gray-500 sm:text-sm"
        >
          <Link href="/" className="hover:text-[#003020]">
            Home
          </Link>
          <span>/</span>
          <Link href="/properties" className="hover:text-[#003020]">
            Properties
          </Link>
          <span>/</span>
          <span className="text-[#003020]">
            Property Details
          </span>
        </nav>

        {/* Property title and price */}
        <div className="mb-6 flex flex-col justify-between gap-3 motion-safe:animate-[graciousDetailsIn_500ms_ease-out] lg:flex-row lg:items-end">

          <div className="min-w-0">
            <p className="mb-2 text-xs font-bold uppercase tracking-widest text-[#9B741C]">
              {listingLabel}
              {property.category?.name
                ? ` · ${property.category.name}`
                : ""}
            </p>

            <h1 className="break-words text-xl font-bold leading-tight text-[#003020] sm:text-3xl lg:text-[32px]">
              {property.title}
            </h1>

            {location && (
              <p className="mt-2 flex items-start gap-2 text-sm text-gray-500">
                <svg
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#B58A24"
                  strokeWidth="2"
                  className="shrink-0"
                  aria-hidden="true"
                >
                  <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                {location}
              </p>
            )}
          </div>

          <div className="shrink-0">
            <p className="text-2xl font-bold text-[#003020] sm:text-3xl">
              {displayPrice(property)}
            </p>
          </div>
        </div>

        {/* Main two-column layout */}
        <div className="grid min-w-0 items-start gap-5 lg:grid-cols-[minmax(0,2.15fr)_minmax(320px,1fr)] lg:gap-8">

          {/* Left column */}
          <div className="min-w-0 space-y-4 sm:space-y-6 motion-safe:animate-[graciousDetailsIn_650ms_ease-out]">

            <PropertyGallery
              images={images}
              title={property.title}
              listingType={property.listing_type}
            />

            {/* Quick property information */}
            <div className={cardClass}>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-3 text-xs sm:gap-x-6 sm:text-sm text-gray-600">

                <span className="rounded-md bg-[#003020]/5 px-3 py-2 font-semibold text-[#003020]">
                  {property.category?.name || "Property"} · {listingLabel}
                </span>

                {property.bedrooms != null && (
                  <span className="flex items-center gap-2">
                    <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="#003020" strokeWidth="1.6" aria-hidden="true">
                      <path d="M3 18V7m18 11v-7H3m0 4h18M7 11V7h10v4M3 18v2m18-2v2" />
                    </svg>
                    {property.bedrooms} Bedrooms
                  </span>
                )}

                {property.bathrooms != null && (
                  <span className="flex items-center gap-2">
                    <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="#003020" strokeWidth="1.6" aria-hidden="true">
                      <path d="M3 12h18v3a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5v-3ZM6 12V5a2 2 0 0 1 4 0v1M7 20v2m10-2v2" />
                    </svg>
                    {property.bathrooms} Bathrooms
                  </span>
                )}

                {property.parking_spaces != null && (
                  <span>
                    {property.parking_spaces} Parking Spaces
                  </span>
                )}

                {property.is_furnished === true && (
                  <span className="font-medium text-[#9B741C]">
                    Furnished
                  </span>
                )}
              </div>
            </div>

            {/* Property description */}
            <article className={cardClass}>
              <h2 className="mb-4 text-xl font-bold text-[#003020]">
                About this property
              </h2>

              <PropertyDescription
                description={property.description}
              />
            </article>

            {/* Property specifications */}
            {specifications.length > 0 && (
              <section className={cardClass}>
                <h2 className="mb-5 text-xl font-bold text-[#003020]">
                  Property Features
                </h2>

                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {specifications.map(([label, value]) => (
                    <div
                      key={String(label)}
                      className="rounded-lg border border-[#003020]/10 bg-[#FAF7EF]/60 p-3 sm:p-4 transition-colors hover:border-[#B58A24]"
                    >
                      <p className="text-xs text-gray-500">
                        {label}
                      </p>

                      <p className="mt-1 break-words text-base font-bold sm:text-lg text-[#003020]">
                        {String(value)}
                        {label === "Land Size" ||
                        label === "Building Size"
                          ? " m²"
                          : ""}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Location */}
            {location && (
              <section className={cardClass}>
                <h2 className="mb-5 text-xl font-bold text-[#003020]">
                  Property Location
                </h2>

                <div className="flex flex-col items-start justify-between gap-4 rounded-lg border border-[#003020]/10 bg-[#E1E8E2] p-3 sm:p-5 sm:flex-row sm:items-center">

                  <div className="flex items-center gap-3">
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#003020" strokeWidth="1.7" aria-hidden="true">
                      <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>

                    <div>
                      <p className="font-semibold text-[#003020]">
                        {location}
                      </p>
                      <p className="mt-1 text-xs text-gray-500">
                        Search the surrounding area
                      </p>
                    </div>
                  </div>

                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location + ", Rwanda")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 rounded-md bg-white px-4 py-2.5 text-xs font-semibold text-[#003020] shadow-sm transition-colors hover:bg-[#E0A020]"
                  >
                    Open Google Maps ↗
                  </a>
                </div>
              </section>
            )}

          </div>

          {/* Sticky contact panel */}
          <aside className="min-w-0 self-start motion-safe:animate-[graciousDetailsIn_800ms_ease-out] lg:sticky lg:top-36 lg:max-h-[calc(100dvh_-_10rem)] lg:overflow-y-auto lg:overscroll-contain">

            <div className="overflow-hidden rounded-xl border border-[#003020]/10 bg-white shadow-sm">

              {/* Company identity */}
              <div className="flex items-center gap-3 bg-[#003020] px-4 py-3 sm:px-5 sm:py-4">
                <Image
                  src="/logo.png"
                  alt="Gracious Investment"
                  width={48}
                  height={48}
                  className="h-12 w-12 rounded-full object-contain"
                />

                <div>
                  <h2 className="text-sm font-bold text-white">
                    Gracious Investment Ltd
                  </h2>
                  <p className="mt-1 text-xs text-[#FFD050]">
                    Your Property, Our Commitment.
                  </p>
                </div>
              </div>

              {property.reference && (
                <div className="flex flex-wrap justify-between gap-2 border-b border-gray-100 bg-[#FAF7EF] px-5 py-3 text-xs">
                  <span className="text-gray-500">
                    Listing Reference
                  </span>
                  <span className="font-bold text-[#003020]">
                    {property.reference}
                  </span>
                </div>
              )}

              <div className="p-4">

                <h3 className="text-base font-bold text-[#003020]">
                  Contact Our Team
                </h3>

                <p className="mt-1 text-xs leading-5 text-gray-500">
                  Ask about this property or arrange a viewing.
                </p>

                {/* Direct contact buttons */}
                <div className="mt-4 grid grid-cols-2 gap-2">

                  <a
                    href={`https://wa.me/250786875674?text=${whatsappMessage}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 rounded-lg border border-[#168347] bg-[#F0FDF4] px-2 py-3 text-xs font-bold text-[#168347] transition-colors hover:bg-[#168347] hover:text-white"
                  >
                    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                      <path d="M21 11.5a9 9 0 0 1-13 8L3 21l1.5-5A9 9 0 1 1 21 11.5Z" />
                      <path d="M9 8c0 4 3 7 7 7l1-2-3-1-1 1-2-2 1-1-1-3Z" />
                    </svg>
                    WhatsApp
                  </a>

                  <a
                    href="tel:+250786875674"
                    className="flex items-center justify-center gap-2 rounded-lg bg-[#E0A020] px-2 py-3 text-xs font-bold text-[#003020] transition-colors hover:bg-[#FFD050]"
                  >
                    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                      <path d="M7 3H4a1 1 0 0 0-1 1c0 9 8 17 17 17a1 1 0 0 0 1-1v-3l-5-2-2 2a14 14 0 0 1-7-7l2-2Z" />
                    </svg>
                    Call Agent
                  </a>
                </div>

                {/* Existing CRM enquiry form */}
                <PropertyInquiryForm
                  slug={property.slug}
                  propertyTitle={property.title}
                  listingType={property.listing_type}
                />

                {/* Share property */}
                <div className="mt-6 border-t border-gray-100 pt-5">
                  <p className="mb-3 text-xs font-semibold text-gray-500">
                    Share this property
                  </p>

                  <div className="grid grid-cols-3 gap-2">

                    <a
                      href={`https://wa.me/?text=${encodeURIComponent(property.title + " https://graciousinvestment.com/properties/" + encodeURIComponent(property.slug))}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-md bg-[#E1E8E2] px-2 py-2.5 text-center text-xs font-semibold text-[#003020] hover:bg-[#C9DDD0]"
                    >
                      WhatsApp
                    </a>

                    <a
                      href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent("https://graciousinvestment.com/properties/" + encodeURIComponent(property.slug))}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-md bg-blue-50 px-2 py-2.5 text-center text-xs font-semibold text-blue-700 hover:bg-blue-100"
                    >
                      Facebook
                    </a>

                    <a
                      href={`mailto:?subject=${encodeURIComponent(property.title)}&body=${encodeURIComponent("https://graciousinvestment.com/properties/" + encodeURIComponent(property.slug))}`}
                      className="rounded-md bg-gray-100 px-2 py-2.5 text-center text-xs font-semibold text-gray-700 hover:bg-gray-200"
                    >
                      Email
                    </a>
                  </div>
                </div>

              </div>
            </div>
          </aside>

        </div>

        <Suspense fallback={null}>
          <SimilarProperties
            currentSlug={property.slug}
            listingType={property.listing_type}
            district={property.district}
            sector={property.sector}
          />
        </Suspense>

        <div className="mt-10">
          <Link
            href="/properties"
            className="inline-flex items-center gap-2 rounded-lg border border-[#003020]/20 bg-white px-5 py-3 text-sm font-semibold text-[#003020] transition-colors hover:bg-[#003020] hover:text-white"
          >
            ← Browse More Properties
          </Link>
        </div>

      </section>
    </div>
  );
}

export default function PropertyDetailsPage({ params }: PageProps) {
  return (
    <Suspense
      fallback={
        <section className="mx-auto max-w-7xl px-5 py-32">
          <p className="text-slate-600">Loading property details...</p>
        </section>
      }
    >
      <PropertyDetailsContent params={params} />
    </Suspense>
  );
}
