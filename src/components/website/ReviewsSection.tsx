const reviews = [
  {
    name: "Client 1",
    position: "Property Buyer",
    review: "Customer review coming soon.",
  },
  {
    name: "Client 2",
    position: "Property Owner",
    review: "Customer review coming soon.",
  },
  {
    name: "Client 3",
    position: "Rental Client",
    review: "Customer review coming soon.",
  },
  {
    name: "Client 4",
    position: "Property Seller",
    review: "Customer review coming soon.",
  },
  {
    name: "Client 5",
    position: "Property Management Client",
    review: "Customer review coming soon.",
  },
];

export default function ReviewsSection() {
  return (
    <section
      id="customer-reviews"
      className="overflow-hidden bg-[#FAF7EF] py-10 sm:py-14"
    >
      <style>{`
        @keyframes gracious-review-slide {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }

        .gracious-review-track {
          display: flex;
          width: max-content;
          animation: gracious-review-slide 40s linear infinite;
        }

        .gracious-review-window:hover .gracious-review-track,
        .gracious-review-window:focus-within .gracious-review-track {
          animation-play-state: paused;
        }

        @media (prefers-reduced-motion: reduce) {
          .gracious-review-track {
            animation: none;
          }

          .gracious-review-window {
            overflow-x: auto;
          }

          .gracious-review-copy {
            display: none;
          }
        }
      `}</style>

      <div className="mx-auto w-full max-w-[1500px] px-4 sm:px-6 lg:px-[5.5%]">

        <div className="mb-8 text-center">

          <div className="mb-3 flex items-center justify-center gap-3">
            <span className="h-[2px] w-8 bg-[#B58A24]" />

            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#9B741C]">
              Customer Testimonials
            </span>

            <span className="h-[2px] w-8 bg-[#B58A24]" />
          </div>

          <h2 className="text-2xl font-bold text-[#003020] sm:text-3xl">
            What Our Clients Say
          </h2>

          <p className="mt-3 text-sm text-gray-600">
            Your trust is our greatest achievement.
          </p>

        </div>

        <div
          className="gracious-review-window overflow-hidden"
          tabIndex={0}
          aria-label="Customer testimonials. Focus to pause animation."
        >

          <div className="gracious-review-track">

            {[0, 1].map((copy) => (
              <div
                key={copy}
                aria-hidden={copy === 1 ? true : undefined}
                className={`flex shrink-0 gap-4 pr-4 ${
                  copy === 1 ? "gracious-review-copy" : ""
                }`}
              >

                {reviews.map((review) => (
                  <article
                    key={review.name}
                    className="flex w-[260px] shrink-0 flex-col rounded-lg border border-[#003020]/10 bg-white p-5 sm:w-[290px]"
                  >

                    <div
                      className="mb-3 text-lg tracking-wider text-[#B58A24]"
                      aria-hidden="true"
                    >
                      ☆☆☆☆☆
                    </div>

                    <p className="min-h-[65px] text-sm leading-6 text-gray-600">
                      {review.review}
                    </p>

                    <div className="mt-4 flex items-center gap-3 border-t border-[#003020]/10 pt-4">

                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E1E8E2] text-[#648174]">

                        <svg
                          width="22"
                          height="22"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.3"
                          aria-hidden="true"
                        >
                          <circle cx="12" cy="8" r="4" />
                          <path d="M4 21v-2a8 8 0 0 1 16 0v2" />
                        </svg>

                      </div>

                      <div>
                        <h3 className="text-sm font-semibold text-[#003020]">
                          {review.name}
                        </h3>

                        <p className="mt-1 text-xs text-[#9B741C]">
                          {review.position}
                        </p>
                      </div>

                    </div>

                  </article>
                ))}

              </div>
            ))}

          </div>
        </div>
      </div>
    </section>
  );
}
