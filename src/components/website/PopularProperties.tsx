import HomePropertyBrowser from "./HomePropertyBrowser";
import {
  getHomeProperties,
  getHomeCategories,
} from "@/lib/home-property-browser";

export default async function PopularProperties() {
  const [result, categories] = await Promise.all([
    getHomeProperties(),
    getHomeCategories(),
  ]);

  return (
    <section
      id="featured-properties"
      className="bg-[#FAF7EF] py-5 sm:py-7 lg:py-8"
    >
      <div className="mx-auto w-full max-w-[1500px] px-4 sm:px-6 lg:px-[5.5%]">
        <HomePropertyBrowser
          initialProperties={result.properties}
          initialAvailable={result.available}
          categories={categories}
        />
      </div>
    </section>
  );
}
