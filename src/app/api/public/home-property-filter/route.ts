import { NextRequest, NextResponse } from "next/server";
import { getHomeProperties } from "@/lib/home-property-browser";

export async function GET(request: NextRequest) {
  const query = request.nextUrl.searchParams;
  const filters = new URLSearchParams();

  const listing = query.get("listing_type") || "";
  const category = query.get("category_id") || "";
  const search = (query.get("search") || "").trim().slice(0, 100);

  if (listing === "sale" || listing === "rent") {
    filters.set("listing_type", listing);
  }

  if (/^[1-9][0-9]{0,9}$/.test(category)) {
    filters.set("category_id", category);
  }

  if (search) filters.set("search", search);

  const result = await getHomeProperties(filters);

  return NextResponse.json(result, {
    status: result.available ? 200 : 503,
    headers: { "Cache-Control": "no-store" },
  });
}
