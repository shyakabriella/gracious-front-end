import HeroVideoBackground from "@/components/website/HeroVideoBackground";

export default function Hero() {
  return (
    <section
      data-layout="compact-hero"
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-[555px]
        items-center overflow-hidden bg-[#003020]
        px-5 pb-6 pt-[120px] text-white
        sm:px-8 md:pt-[144px]
        sm:min-h-[585px] lg:min-h-[75vh] lg:pt-[152px]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0
          bg-gradient-to-r from-[#003020] via-[#004D37] to-[#003020]"
      />

      <HeroVideoBackground />

      <div className="relative z-10 mx-auto w-full max-w-5xl text-center">
        <h1
          id="hero-heading"
          className="gracious-hero-enter gracious-hero-delay-1
            text-3xl font-semibold leading-tight tracking-tight
            sm:text-4xl lg:text-5xl"
        >
          Find a place to call{" "}
          <span className="text-[#FFD050]">your own.</span>
        </h1>

        <p
          className="gracious-hero-enter gracious-hero-delay-2
            mx-auto mt-4 max-w-3xl text-sm leading-6
            text-[#F8EDD2] sm:text-base"
        >
          Discover houses, apartments, land and investment properties in Rwanda.
        </p>
      </div>
    </section>
  );
}
