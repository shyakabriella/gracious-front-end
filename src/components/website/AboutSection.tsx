export default function AboutSection() {
  return (
    <section
      id="about-us"
      data-layout="gracious-about-section"
      className="bg-[#FAF7EF] py-10 sm:py-14 lg:py-16"
    >
      <div className="mx-auto w-full max-w-[1500px] px-4 sm:px-6 lg:px-[5.5%]">

        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">

          {/* Company photograph placeholder */}
          <div className="relative flex aspect-[5/4] items-center justify-center overflow-hidden rounded-2xl border border-[#003020]/10 bg-[#E1E8E2]">

            <div className="absolute left-5 top-5 h-16 w-16 rounded-tl-xl border-l-2 border-t-2 border-[#B58A24]" />

            <div className="absolute bottom-5 right-5 h-16 w-16 rounded-br-xl border-b-2 border-r-2 border-[#B58A24]" />

            <div className="flex flex-col items-center gap-3 text-[#648174]">
              <svg
                width="56"
                height="56"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.2"
                aria-hidden="true"
              >
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <circle cx="8.5" cy="8.5" r="1.5" />
                <path d="m21 15-5-5L5 21" />
              </svg>

              <p className="text-sm font-medium">
                Company photograph
              </p>
            </div>
          </div>

          {/* Company information */}
          <div className="flex flex-col items-start">

            <div className="mb-4 flex items-center gap-3">
              <span className="h-[2px] w-9 bg-[#B58A24]" />

              <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#9B741C]">
                About Our Company
              </span>
            </div>

            <h2 className="max-w-xl text-3xl font-bold leading-tight tracking-tight text-[#003020] sm:text-4xl lg:text-[42px]">
              Your Trusted Partner in Real Estate
            </h2>

            <p className="mt-5 text-[15px] leading-7 text-gray-600">
              Gracious Investment Ltd is committed to helping
              individuals, families and businesses find the
              right property in Rwanda.
            </p>

            <p className="mt-3 text-[15px] leading-7 text-gray-600">
              From property sales and rentals to professional
              property management and real estate consultation,
              we provide reliable, transparent and personalized
              services tailored to your needs.
            </p>

            <p className="mt-5 border-l-2 border-[#B58A24] pl-4 text-base font-semibold italic text-[#003020]">
              Your Property, Our Commitment.
            </p>

            <a
              href="#featured-properties"
              className="mt-7 inline-flex items-center gap-3 rounded-lg bg-[#003020] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#07543B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B58A24]"
            >
              Explore Properties
              <span aria-hidden="true">→</span>
            </a>

          </div>
        </div>
      </div>
    </section>
  );
}
