import { ArrowUpRight, MapPin, Phone } from 'lucide-react';
import { buildWhatsAppUrl, CONTACT_CONFIG } from '../data/storefront';
import {
  InstagramIcon,
  OrnamentalDivider,
  StarMark,
  TikTokIcon,
  WhatsAppIcon,
} from './Decorations';

export function ContactSection() {
  const generalWhatsAppUrl = buildWhatsAppUrl(
    'Hello Najuum Sweets! I would love to inquire about placing a sweet order.'
  );

  const cards = [
    {
      id: 'whatsapp',
      label: 'WhatsApp',
      value: CONTACT_CONFIG.whatsappDisplay,
      helper: 'Chat directly to order cakes & gift boxes',
      actionLabel: 'Chat on WhatsApp',
      href: generalWhatsAppUrl,
      external: true,
      icon: <WhatsAppIcon className="w-6 h-6" />,
      surface: 'bg-[#FCE4EC]',
      iconBg: 'bg-[#C94C65] text-white',
    },
    {
      id: 'phone',
      label: 'Phone Number',
      value: CONTACT_CONFIG.phoneDisplay,
      helper: 'Tap to call our boutique team directly',
      actionLabel: 'Call Us Now',
      href: CONTACT_CONFIG.phoneHref,
      external: false,
      icon: <Phone className="w-5 h-5" />,
      surface: 'bg-white',
      iconBg: 'bg-[#F8C8DC] text-[#3D212B]',
    },
    {
      id: 'tiktok',
      label: 'TikTok',
      value: CONTACT_CONFIG.tiktokDisplay,
      helper: 'Watch decorating clips & new drops',
      actionLabel: 'Follow on TikTok',
      href: CONTACT_CONFIG.tiktokHref,
      external: true,
      icon: <TikTokIcon className="w-5 h-5" />,
      surface: 'bg-[#DCC6F1]/45',
      iconBg: 'bg-white text-[#C94C65]',
    },
    {
      id: 'instagram',
      label: 'Instagram',
      value: CONTACT_CONFIG.instagramDisplay,
      helper: 'See daily pink cakes & customer stories',
      actionLabel: 'Visit Instagram',
      href: CONTACT_CONFIG.instagramHref,
      external: true,
      icon: <InstagramIcon className="w-5 h-5" />,
      surface: 'bg-white',
      iconBg: 'bg-[#FCE4EC] text-[#C94C65]',
    },
  ];

  return (
    <section
      id="contact"
      className="py-18 sm:py-24 bg-gradient-to-b from-[#FCE4EC]/60 via-[#FCE4EC]/40 to-[#FFF8F0] border-t border-[#F8C8DC]/60 scroll-mt-18"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <OrnamentalDivider />
          <div className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium tracking-wider text-[#C94C65]">
            <StarMark className="w-3.5 h-3.5" />
            <span>Contact &amp; Socials</span>
            <StarMark className="w-3.5 h-3.5" />
          </div>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#3D212B] text-balance">
            Let&apos;s Stay Connected
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#76525F] leading-relaxed">
            Have a custom celebration cake in mind or want to send a sweet
            surprise today? Reach out on WhatsApp, give us a call, or follow our
            latest bakes.
          </p>
        </div>

        {/* 4 Social & Direct Contact Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((card) => (
            <a
              key={card.id}
              href={card.href}
              target={card.external ? '_blank' : undefined}
              rel={card.external ? 'noopener noreferrer' : undefined}
              className={`group ${card.surface} rounded-[1.75rem] p-6 shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between min-h-[210px] border border-[#F8C8DC]/60`}
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span
                    className={`w-12 h-12 rounded-2xl inline-flex items-center justify-center shadow-sm transition-transform duration-300 group-hover:scale-105 ${card.iconBg}`}
                  >
                    {card.icon}
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[#C94C65] opacity-70 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </div>

                <h3 className="mt-5 font-display text-xl font-semibold text-[#3D212B]">
                  {card.label}
                </h3>
                <p className="mt-1 text-sm font-medium text-[#C94C65] break-words">
                  {card.value}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#76525F]">
                  {card.helper}
                </p>
              </div>

              <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#3D212B] group-hover:text-[#C94C65] transition-colors">
                {card.actionLabel}
              </span>
            </a>
          ))}
        </div>

        {/* Location Card (Somalia) + Quick WhatsApp CTA */}
        <div className="mt-6 rounded-[1.75rem] bg-white border border-[#F8C8DC]/70 p-6 sm:p-8 shadow-card flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <span className="w-12 h-12 rounded-2xl bg-[#FCE4EC] text-[#C94C65] inline-flex items-center justify-center shrink-0">
              <MapPin className="w-5 h-5" />
            </span>
            <div>
              <h3 className="font-display text-xl font-semibold text-[#3D212B]">
                Location · Somalia
              </h3>
              <p className="mt-1 text-sm font-medium text-[#C94C65]">
                {CONTACT_CONFIG.locationDisplay}
              </p>
              <p className="mt-1 text-xs sm:text-sm text-[#76525F]">
                {CONTACT_CONFIG.locationSublabel} · {CONTACT_CONFIG.hours}
              </p>
            </div>
          </div>

          <a
            href={generalWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full md:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#C94C65] text-white text-sm font-semibold hover:bg-[#A9364E] transition-all duration-200 shadow-soft whitespace-nowrap shrink-0 hover:-translate-y-0.5"
          >
            <WhatsAppIcon className="w-4 h-4" />
            <span>Start a WhatsApp Order</span>
          </a>
        </div>
      </div>
    </section>
  );
}
