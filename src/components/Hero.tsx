import { ArrowRight, Heart } from 'lucide-react';
import { HERO_IMAGE } from '../data/storefront';
import { BlossomIcon, RibbonBow, StarMark } from './Decorations';
import { ProductImage } from './ProductImage';

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-gradient-to-b from-[#FCE4EC]/75 via-[#FFF8F0] to-[#FFF8F0]"
    >
      {/* Soft pastel atmospheric halos */}
      <div
        className="pointer-events-none absolute -top-24 -left-24 w-80 h-80 rounded-full bg-[#F8C8DC]/45 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-16 right-0 w-72 h-72 rounded-full bg-[#DCC6F1]/40 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8 pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Editorial Copy Column */}
          <div className="lg:col-span-5 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 text-xs font-medium tracking-wider text-[#C94C65] mb-5">
              <StarMark className="w-3.5 h-3.5" />
              <span>Artisanal Pink Dessert Boutique</span>
              <StarMark className="w-3.5 h-3.5" />
            </div>

            <h1 className="font-display text-[clamp(2.4rem,4.6vw,3.9rem)] leading-[1.1] font-semibold text-[#3D212B] tracking-tight text-balance">
              A Little Sweetness,{' '}
              <span className="italic font-medium text-[#C94C65]">
                A Lot of Happiness.
              </span>
            </h1>

            <p className="mt-6 text-base sm:text-lg leading-relaxed text-[#76525F] max-w-lg mx-auto lg:mx-0">
              Made with love, decorated with magic, and created to make every
              moment sweeter.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <a
                href="#shop"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#C94C65] text-white text-sm font-semibold hover:bg-[#A9364E] transition-all duration-200 shadow-soft hover:-translate-y-0.5 whitespace-nowrap"
              >
                <span>Explore Our Sweets</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white text-[#3D212B] border border-[#F8C8DC] text-sm font-medium hover:bg-[#FCE4EC]/70 hover:border-[#C94C65]/40 transition-all duration-200 whitespace-nowrap"
              >
                <Heart className="w-4 h-4 text-[#C94C65]" />
                <span>Custom Orders</span>
              </a>
            </div>

            <div className="mt-9 flex flex-wrap items-center justify-center lg:justify-start gap-x-4 gap-y-2 text-xs text-[#76525F]">
              <span>Handcrafted Daily</span>
              <span aria-hidden="true" className="text-[#F8C8DC]">•</span>
              <span>Satin Ribbon Gift Packaging</span>
              <span aria-hidden="true" className="text-[#F8C8DC]">•</span>
              <span>Easy WhatsApp Ordering</span>
            </div>
          </div>

          {/* Framed Boutique Campaign Photo */}
          <div className="lg:col-span-7 relative">
            {/* Floating feminine accents outside the photo frame */}
            <div
              className="hidden sm:block absolute -top-5 -right-3 z-20 text-[#DCC6F1] animate-float-gentle"
              aria-hidden="true"
            >
              <StarMark className="w-9 h-9 drop-shadow-sm" />
            </div>
            <div
              className="hidden sm:block absolute -bottom-4 -left-4 z-20 text-[#F8C8DC] animate-float-gentle"
              style={{ animationDelay: '1.5s' }}
              aria-hidden="true"
            >
              <BlossomIcon className="w-10 h-10" />
            </div>

            <div className="relative rounded-[2rem] p-2.5 sm:p-3 bg-white shadow-card">
              <div className="relative aspect-[16/10] sm:aspect-[4/3] lg:aspect-[16/10] rounded-[1.5rem] overflow-hidden bg-[#FCE4EC]">
                <ProductImage
                  src={HERO_IMAGE}
                  alt="Dreamy two-tier pink buttercream cake with satin cream bows, macarons, strawberries, and blush cupcakes"
                  objectPosition="50% 45%"
                />
              </div>

              {/* Quiet bow crest tucked on the bottom frame edge */}
              <div
                className="absolute -bottom-3.5 left-1/2 -translate-x-1/2 bg-[#FFF8F0] px-3 py-1 rounded-full border border-[#F8C8DC] shadow-sm"
                aria-hidden="true"
              >
                <RibbonBow className="w-8 h-5" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
