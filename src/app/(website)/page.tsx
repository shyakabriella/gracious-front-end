import ReviewsSection from "@/components/website/ReviewsSection";
import TeamSection from "@/components/website/TeamSection";
import { Suspense } from "react";
import Hero from "@/components/website/Hero";
import AboutSection from "@/components/website/AboutSection";
import PopularProperties from "@/components/website/PopularProperties";

export default function HomePage() {
  return (
    <>
      <Hero />

      <Suspense
        fallback={
          <section
            className="bg-[#FAF7EF] px-5 py-8 text-center text-sm text-slate-500"
            aria-label="Properties loading"
          >
            Loading properties...
          </section>
        }
      >
        <PopularProperties />
      </Suspense>

      <AboutSection />

      <TeamSection />

      <ReviewsSection />
    </>
  );
}
