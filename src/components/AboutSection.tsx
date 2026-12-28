import { BlossomIcon, OrnamentalDivider, RibbonBow, StarMark } from './Decorations';
import { ProductImage } from './ProductImage';

const ABOUT_IMAGE = '/src/assets/images/category_chocolates_1798453425502.jpg';

const VALUES = [
  {
    title: 'Baked Fresh Daily',
    text: 'Small morning batches using real butter, ripe strawberries, and fragrant vanilla bean.',
  },
  {
    title: 'Hand-Decorated Beauty',
    text: 'Every swirl, ribbon bow, and petal finish is piped with patience and boutique care.',
  },
  {
    title: 'Wrapped to Gift',
    text: 'Delivered in soft blush and cream boxes tied with silk ribbon, ready to make hearts smile.',
  },
];

export function AboutSection() {
  return (
    <section
      id="story"
      className="py-18 sm:py-24 bg-[#FCE4EC]/55 border-y border-[#F8C8DC]/50 scroll-mt-18 relative overflow-hidden"
    >
      <div
        className="pointer-events-none absolute -right-12 top-16 text-[#DCC6F1]/55"
        aria-hidden="true"
      >
        <BlossomIcon className="w-36 h-36" />
      </div>

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Image Column */}
          <div className="lg:col-span-6 relative">
            <div className="rounded-[2rem] bg-white p-3 shadow-card">
              <div className="aspect-[4/3] rounded-[1.5rem] overflow-hidden bg-[#FCE4EC]">
                <ProductImage
                  src={ABOUT_IMAGE}
                  alt="Keepsake cream box filled with handcrafted pink ruby chocolate truffles, hearts, and satin ribbon"
                  objectPosition="48% 50%"
                />
              </div>
            </div>
            <div
              className="hidden sm:flex absolute -top-4 -left-4 w-12 h-12 rounded-full bg-[#DCC6F1] items-center justify-center text-[#3D212B] shadow-sm"
              aria-hidden="true"
            >
              <StarMark className="w-5 h-5" />
            </div>
          </div>

          {/* Story Prose Column */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 text-xs font-medium tracking-wider text-[#C94C65] mb-3">
              <RibbonBow className="w-7 h-4" />
              <span>Our Story</span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#3D212B] leading-tight text-balance">
              Born From a Love of Pretty Cakes &amp; Warm Gatherings
            </h2>

            <p className="mt-5 text-sm sm:text-base leading-relaxed text-[#76525F]">
              Named after the word for{' '}
              <em className="font-display text-[#3D212B] text-[1.05em]">
                stars
              </em>
              , <strong className="text-[#3D212B] font-semibold">Najuum Sweets</strong>{' '}
              began with a simple dream: creating desserts that feel as joyful
              to behold as they are unforgettable to taste. From vintage ribbon
              cakes to jewel-like ruby truffles, every box brings a soft touch
              of magic to birthdays, bridal teas, Eid mornings, and everyday
              celebrations across Somalia.
            </p>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-6 pt-7 border-t border-[#F8C8DC]">
              {VALUES.map((item) => (
                <div key={item.title}>
                  <h3 className="font-display text-lg font-semibold text-[#3D212B]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#76525F]">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex justify-start">
              <OrnamentalDivider label="Najuum" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
