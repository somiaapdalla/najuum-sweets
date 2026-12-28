import { Star } from 'lucide-react';
import { REVIEWS } from '../data/storefront';
import { OrnamentalDivider } from './Decorations';

export function ReviewsSection() {
  return (
    <section id="reviews" className="py-18 sm:py-24 bg-[#FFF8F0] scroll-mt-18">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <OrnamentalDivider />
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold text-[#3D212B] text-balance">
            Sweet Words From Our Guests
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#76525F]">
            Moments shared over pink ribbons, soft sponge, and boxes tied with
            love.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {REVIEWS.map((review, index) => {
            const cardBg =
              index === 1
                ? 'bg-[#FCE4EC]/75'
                : 'bg-white';

            return (
              <article
                key={review.id}
                className={`${cardBg} rounded-[1.75rem] p-7 shadow-card flex flex-col justify-between h-full transition-transform duration-300 hover:-translate-y-1`}
              >
                <div>
                  <div
                    className="flex items-center gap-1 text-[#C94C65] mb-5"
                    aria-label={`${review.rating} out of 5 stars`}
                  >
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="w-4 h-4 fill-[#C94C65]"
                        aria-hidden="true"
                      />
                    ))}
                  </div>

                  <p className="font-display text-lg leading-relaxed text-[#3D212B] italic">
                    “{review.quote}”
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-[#F8C8DC]/70">
                  <p className="text-sm font-semibold text-[#3D212B]">
                    {review.name}
                  </p>
                  <p className="text-xs text-[#76525F] mt-0.5">
                    {review.occasion}
                    <span aria-hidden="true"> · </span>
                    {review.city}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
