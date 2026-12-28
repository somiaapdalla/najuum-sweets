import { Phone } from 'lucide-react';
import { buildWhatsAppUrl, CONTACT_CONFIG } from '../data/storefront';
import {
  InstagramIcon,
  StarMark,
  TikTokIcon,
  WhatsAppIcon,
} from './Decorations';

export function Footer() {
  const year = new Date().getFullYear();
  const whatsappUrl = buildWhatsAppUrl(
    'Hello Najuum Sweets! I would like to ask about your dessert menu.'
  );

  return (
    <footer className="bg-[#FCE4EC]/75 border-t border-[#F8C8DC]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12">
        <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-8">
          <div className="text-center md:text-left max-w-sm">
            <a
              href="#top"
              className="inline-flex items-center gap-2 font-display text-2xl font-semibold text-[#3D212B]"
            >
              <StarMark className="w-4 h-4 text-[#C94C65]" />
              <span>Najuum Sweets</span>
            </a>
            <p className="mt-2.5 text-sm text-[#76525F] leading-relaxed">
              A little sweetness, a lot of happiness. Handcrafted cakes,
              cupcakes, cookies, donuts, and chocolates made with love in
              Somalia.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-7 gap-y-2 text-sm font-medium text-[#76525F]">
            <a href="#shop" className="hover:text-[#C94C65] transition-colors">
              Shop
            </a>
            <a href="#story" className="hover:text-[#C94C65] transition-colors">
              Our Story
            </a>
            <a
              href="#reviews"
              className="hover:text-[#C94C65] transition-colors"
            >
              Reviews
            </a>
            <a
              href="#contact"
              className="hover:text-[#C94C65] transition-colors"
            >
              Contact
            </a>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="w-10 h-10 rounded-full bg-white text-[#C94C65] inline-flex items-center justify-center shadow-sm hover:bg-[#C94C65] hover:text-white transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4" />
            </a>
            <a
              href={CONTACT_CONFIG.phoneHref}
              aria-label="Call us"
              className="w-10 h-10 rounded-full bg-white text-[#C94C65] inline-flex items-center justify-center shadow-sm hover:bg-[#C94C65] hover:text-white transition-colors"
            >
              <Phone className="w-4 h-4" />
            </a>
            <a
              href={CONTACT_CONFIG.tiktokHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TikTok"
              className="w-10 h-10 rounded-full bg-white text-[#C94C65] inline-flex items-center justify-center shadow-sm hover:bg-[#C94C65] hover:text-white transition-colors"
            >
              <TikTokIcon className="w-4 h-4" />
            </a>
            <a
              href={CONTACT_CONFIG.instagramHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="w-10 h-10 rounded-full bg-white text-[#C94C65] inline-flex items-center justify-center shadow-sm hover:bg-[#C94C65] hover:text-white transition-colors"
            >
              <InstagramIcon className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[#F8C8DC]/80 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#76525F]">
          <p>© {year} Najuum Sweets. All rights reserved.</p>
          <p>{CONTACT_CONFIG.locationDisplay} · {CONTACT_CONFIG.hours}</p>
        </div>
      </div>
    </footer>
  );
}
