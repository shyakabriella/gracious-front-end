"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import PropertyCard from "./PropertyCard";
import type { Property } from "@/types/property";
import type { HomeCategory } from "@/lib/home-property-browser";

type Filters = {
  listing_type: string;
  category_id: string;
  search: string;
};

const emptyFilters: Filters = {
  listing_type: "",
  category_id: "",
  search: "",
};

export default function HomePropertyBrowser({
  initialProperties,
  initialAvailable,
  categories,
}: {
  initialProperties: Property[];
  initialAvailable: boolean;
  categories: HomeCategory[];
}) {
  const [properties, setProperties] = useState(initialProperties);
  const [available, setAvailable] = useState(initialAvailable);
  const [filters, setFilters] = useState<Filters>(emptyFilters);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);

  const [failedPhotos, setFailedPhotos] = useState<string[]>([]);
  const cover = [...properties, ...initialProperties].find(
    ({ image }) => image && !failedPhotos.includes(image)
  );
  const photo = cover?.image;

  const pending = useRef<AbortController | null>(null);

  useEffect(() => {
    return () => pending.current?.abort();
  }, []);

  async function apply(next: Filters) {
    pending.current?.abort();
    setFilters(next);

    if (!next.listing_type && !next.category_id && !next.search) {
      setProperties(initialProperties);
      setAvailable(initialAvailable);
      setLoading(false);
      return;
    }

    const controller = new AbortController();
    pending.current = controller;

    setLoading(true);
    setAvailable(true);

    try {
      const params = new URLSearchParams();

      Object.entries(next).forEach(([key, value]) => {
        if (value) params.set(key, value);
      });

      const response = await fetch(
        `/api/public/home-property-filter?${params.toString()}`,
        {
          cache: "no-store",
          signal: controller.signal,
        }
      );

      if (!response.ok) throw new Error("Filter unavailable");

      const result = await response.json();

      if (controller.signal.aborted) return;

      setProperties(result.properties);
      setAvailable(result.available);
    } catch {
      if (!controller.signal.aborted) {
        setProperties([]);
        setAvailable(false);
      }
    } finally {
      if (!controller.signal.aborted) {
        setLoading(false);
      }
    }
  }

  const active = Boolean(
    filters.listing_type || filters.category_id || filters.search
  );

  return (
    <div data-layout="gracious-property-search">

      {/* Property search card */}
      <div className="overflow-hidden rounded-2xl border border-[#003020]/10 bg-white shadow-sm lg:grid lg:grid-cols-[56%_44%]">

        <div className="relative flex min-h-[230px] items-center justify-center overflow-hidden bg-[#DCE5DF] sm:min-h-[300px] lg:min-h-[430px]">
          {photo ? (
            <Image
              key={photo}
              src={photo}
              alt={cover.location}
              fill
              sizes="(min-width: 1024px) 56vw, 100vw"
              className="object-cover"
              unoptimized
              onError={() => setFailedPhotos((failed) => [...failed, photo])}
            />
          ) : (
            <span className="text-sm font-medium text-[#648174]">
              Property photo coming soon
            </span>
          )}
        </div>

        {/* Functional property search */}
        <div className="flex flex-col justify-center bg-[#F8F7F2] p-5 sm:p-8 lg:p-10">

          <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[#9B741C]">
            Find your ideal property
          </p>

          <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#003020] sm:text-4xl">
            Find Your Next Home
          </h2>

          <p className="mt-2 text-xl font-semibold text-[#B58A24]">
            Discover Properties in Rwanda
          </p>

          <form
            className="mt-6 space-y-3"
            onSubmit={(event) => {
              event.preventDefault();
              void apply({
                ...filters,
                search: search.trim(),
              });
            }}
          >

            {/* Buy and rent options */}
            <div className="grid grid-cols-3 gap-2">
              {[
                ["", "All"],
                ["sale", "Buy"],
                ["rent", "Rent"],
              ].map(([value, label]) => (
                <button
                  key={value}
                  type="button"
                  aria-pressed={filters.listing_type === value}
                  onClick={() =>
                    void apply({
                      ...filters,
                      listing_type: value,
                      search: search.trim(),
                    })
                  }
                  className={`rounded-lg border px-3 py-3 text-sm font-semibold transition-colors ${
                    filters.listing_type === value
                      ? "border-[#003020] bg-[#003020] text-white"
                      : "border-gray-200 bg-white text-[#003020] hover:border-[#B58A24]"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            {/* Location search */}
            <input
              type="search"
              aria-label="Search property or location"
              placeholder="Enter a property or location"
              maxLength={100}
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3.5 text-sm text-gray-800 outline-offset-2 focus:border-[#B58A24]"
            />

            {/* Property category */}
            <select
              aria-label="Property type"
              value={filters.category_id}
              onChange={(event) =>
                void apply({
                  ...filters,
                  category_id: event.target.value,
                  search: search.trim(),
                })
              }
              className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3.5 text-sm text-gray-700"
            >
              <option value="">All Property Types</option>

              {categories.map((category) => (
                <option
                  key={category.id}
                  value={String(category.id)}
                >
                  {category.name}
                </option>
              ))}
            </select>

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#003020] px-5 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#07543B] disabled:opacity-60"
            >
              <svg
                width="19"
                height="19"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-4-4" />
              </svg>

              {loading ? "Searching..." : "Search Properties"}
            </button>

            {active && (
              <button
                type="button"
                className="text-sm font-medium text-[#025a58] hover:underline"
                onClick={() => {
                  setSearch("");
                  void apply(emptyFilters);
                }}
              >
                Clear filters
              </button>
            )}
          </form>
        </div>
      </div>

      {/* Property results heading */}
      <div className="mt-10 mb-5">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#9B741C]">
          Explore our listings
        </p>

        <h2 className="mt-2 text-2xl font-bold text-[#003020] sm:text-3xl">
          Discover Available Properties
        </h2>
      </div>

      <div className="mt-6 flex flex-wrap gap-6 border-b border-gray-200">
        {[
          ["", "All Listings"],
          ["sale", "Listings for Sale"],
          ["rent", "Listings for Rent"],
        ].map(([value, label]) => (
          <button
            key={value}
            type="button"
            aria-pressed={filters.listing_type === value}
            onClick={() =>
              void apply({
                ...filters,
                listing_type: value,
                search: search.trim(),
              })
            }
            className={`border-b-2 pb-3 text-sm font-semibold transition-colors ${
              filters.listing_type === value
                ? "border-[#003020] text-[#003020]"
                : "border-transparent text-gray-500 hover:text-[#003020]"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div
        data-layout="gracious-compact-listings"
        aria-live="polite"
        aria-busy={loading}
        className="mt-4"
      >
        {loading ? (
          <p className="rounded-lg bg-white py-8 text-center text-sm text-gray-500">
            Loading properties...
          </p>
        ) : !available ? (
          <p className="rounded-lg bg-white py-8 text-center text-sm text-gray-500">
            Properties are temporarily unavailable. Please try again.
          </p>
        ) : properties.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {(active ? properties : properties.slice(0, 3)).map((property) => (
              <PropertyCard
                key={property.id}
                property={property}
                compact
              />
            ))}

            {!active && (
              <Link
                href="/properties"
                className="flex min-h-[250px] flex-col justify-between rounded-xl bg-[#003020] p-6 text-white transition-colors hover:bg-[#07543B]"
              >
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-[#E0A020]">
                    Explore more
                  </p>

                  <h3 className="mt-3 text-2xl font-bold leading-tight">
                    Discover more properties
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-white/75">
                    Find your next home or investment opportunity.
                  </p>
                </div>

                <span className="mt-6 flex items-center justify-center gap-3 rounded-lg bg-white px-4 py-3 text-sm font-bold text-[#003020]">
                  See More
                  <span aria-hidden="true">→</span>
                </span>
              </Link>
            )}
          </div>
        ) : (
          <p className="rounded-lg bg-white py-8 text-center text-sm text-gray-500">
            No properties match your selection.
          </p>
        )}
      </div>

      <p className="mx-auto mt-8 max-w-5xl text-center text-base font-medium leading-7 text-gray-600 sm:text-lg">
        Discover apartments, houses, plots and commercial
        properties for sale and rent across Rwanda.
      </p>

      <div className={`mt-5 text-center ${
        !active && properties.length > 0 ? "hidden" : ""
      }`}>
        <Link
          href="/properties"
          className="text-sm font-semibold text-[#025a58] hover:underline"
        >
          Browse All Properties →
        </Link>
      </div>
    </div>
  );
}
