import { getHomeProperties } from "@/lib/home-property-browser";
import SimilarPropertiesCarousel from "./SimilarPropertiesCarousel";

type Props = {
  currentSlug: string;
  listingType?: string | null;
  district?: string | null;
  sector?: string | null;
};

export default async function SimilarProperties({
  currentSlug,
  listingType,
  district,
  sector,
}: Props) {
  const filters = new URLSearchParams({
    per_page: "12",
    sort: "latest",
  });

  if (
    listingType === "rent" ||
    listingType === "sale"
  ) {
    filters.set("listing_type", listingType);
  }

  const result = await getHomeProperties(filters);

  if (!result.available) return null;

  function normalize(value?: string | null) {
    return value?.trim().toLowerCase() || "";
  }

  const currentDistrict = normalize(district);
  const currentSector = normalize(sector);

  const properties = result.properties
    .filter((property) => property.slug !== currentSlug)
    .map((property) => {
      const addressParts = property.address
        .split(",")
        .map((part) => normalize(part));

      let score = 0;

      if (
        currentDistrict &&
        addressParts.includes(currentDistrict)
      ) {
        score += 3;
      }

      if (
        currentSector &&
        addressParts.includes(currentSector)
      ) {
        score += 5;
      }

      return { property, score };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 8)
    .map(({ property }) => property);

  if (!properties.length) return null;

  return (
    <SimilarPropertiesCarousel
      properties={properties}
    />
  );
}
