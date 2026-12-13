const team = [
  { name: "Team Member 1", position: "Managing Director" },
  { name: "Team Member 2", position: "Operations Manager" },
  { name: "Team Member 3", position: "Real Estate Consultant" },
  { name: "Team Member 4", position: "Property Manager" },
];

export default function TeamSection() {
  return (
    <section
      id="our-team"
      className="bg-[#FAF7EF] py-6 sm:py-8"
    >
      <div className="mx-auto w-full max-w-[1500px] px-4 sm:px-6 lg:px-[5.5%]">

        <div className="overflow-hidden rounded-2xl bg-[#003020] px-5 py-8 sm:px-10 sm:py-10">

          <div className="mb-6 text-center">

            <h2 className="text-2xl font-bold text-white sm:text-3xl">
              Our Team
            </h2>

            <p className="mt-2 text-xs text-[#D8C28C] sm:text-sm">
              Meet the professionals behind Gracious Investment Ltd.
            </p>

          </div>

          <div className="mx-auto grid max-w-[850px] grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">

            {team.map((member) => (
              <article
                key={member.name}
                className="overflow-hidden rounded-md bg-white transition-transform duration-300 hover:-translate-y-1"
              >

                <div className="flex aspect-[5/4] items-center justify-center overflow-hidden bg-[#E1E8E2] text-[#648174]">

                  <svg
                    width="40"
                    height="40"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="8" r="4" />
                    <path d="M4 21v-2a8 8 0 0 1 16 0v2" />
                  </svg>

                </div>

                <div className="px-2 py-3 text-center">

                  <h3 className="text-sm font-semibold text-[#003020]">
                    {member.name}
                  </h3>

                  <p className="mt-1 text-[11px] leading-tight text-[#9B741C]">
                    {member.position}
                  </p>

                </div>

              </article>
            ))}

          </div>
        </div>
      </div>
    </section>
  );
}
