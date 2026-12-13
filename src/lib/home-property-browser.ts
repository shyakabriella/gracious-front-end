import { apiUrl } from "@/lib/auth/server";
import type { Property } from "@/types/property";

type FeaturedApiProperty = {
  reference?: string;
  title: string;
  slug: string;
  asking_price: string | number;
  currency?: string;
  province?: string | null;
  district?: string | null;
  sector?: string | null;
  address?: string | null;
  bedrooms?: number | null;
  bathrooms?: number | null;
  cover_image?: {
    url?: string | null;
  } | null;
};

type FeaturedResult = {
  properties: Property[];
  available: boolean;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return (
    value !== null &&
    typeof value === "object" &&
    !Array.isArray(value)
  );
}

function isFeaturedProperty(value: unknown): value is FeaturedApiProperty {
  return (
    isRecord(value) &&
    typeof value.title === "string" &&
    value.title.length > 0 &&
    typeof value.slug === "string" &&
    value.slug.length > 0 &&
    (typeof value.asking_price === "string" ||
      typeof value.asking_price === "number")
  );
}

export async function getHomeProperties(filters?: URLSearchParams): Promise<FeaturedResult> {
  try {
    const response = await fetch(apiUrl(
      filters
        ? `/public/properties?${filters.toString()}`
        : "/public/home"
    ), {
      cache: "no-store",
      headers: {
        Accept: "application/json",
      },
    });

    if (!response.ok) {
      throw new Error("Public property API unavailable");
    }

    const payload: unknown = await response.json();

    if (!isRecord(payload)) {
      throw new Error("Invalid property response");
    }

    const homepageListings = filters
      ? payload.data
      : [
          ...(Array.isArray(payload.featured_properties)
            ? payload.featured_properties : []),
          ...(Array.isArray(payload.latest_properties)
            ? payload.latest_properties : []),
        ];

    if (!Array.isArray(homepageListings)) {
      throw new Error("Invalid property listings");
    }

    const seen = new Set<string>();

    const properties: Property[] = homepageListings
      .filter(isFeaturedProperty)
      .filter((item) => {
        if (seen.has(item.slug)) return false;
        seen.add(item.slug);
        return true;
      })
      .slice(0, filters ? 12 : 6)
      .map((property) => {
        const price = Number(property.asking_price);

        const address = [
          property.address,
          property.sector,
          property.district,
          property.province,
        ]
          .filter(
            (part): part is string =>
              typeof part === "string" && part.trim().length > 0
          )
          .join(", ");

        return {
          id: property.slug,
          slug: property.slug,
          price,
          currency: property.currency || "RWF",
          address: address || "Rwanda",
          location: property.title,
          beds:
            typeof property.bedrooms === "number"
              ? property.bedrooms
              : null,
          baths:
            typeof property.bathrooms === "number"
              ? property.bathrooms
              : null,
          image:
            typeof property.cover_image?.url === "string" &&
            /^https?:\/\//.test(property.cover_image.url)
              ? property.cover_image.url
              : null,
        };
      })
      .filter(
        (property) =>
          Number.isFinite(property.price) && property.price > 0
      );

    return { properties, available: true };
  } catch {
    return { properties: [], available: false };
  }
}

export type HomeCategory = {
  id: number;
  name: string;
};

export async function getHomeCategories(): Promise<HomeCategory[]> {
  try {
    const response = await fetch(
      apiUrl("/public/property-categories"),
      {
        cache: "no-store",
        headers: { Accept: "application/json" },
      }
    );

    if (!response.ok) return [];

    const payload: unknown = await response.json();

    if (!isRecord(payload) || !Array.isArray(payload.data)) {
      return [];
    }

    return payload.data.filter(
      (item): item is HomeCategory =>
        isRecord(item) &&
        typeof item.id === "number" &&
        Number.isInteger(item.id) &&
        item.id > 0 &&
        typeof item.name === "string"
    );
  } catch {
    return [];
  }
}

