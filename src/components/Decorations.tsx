interface IconProps {
  className?: string;
}

export function StarMark({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 1.8c.5 5.4 4.8 9.7 10.2 10.2-5.4.5-9.7 4.8-10.2 10.2-.5-5.4-4.8-9.7-10.2-10.2C7.2 11.5 11.5 7.2 12 1.8Z" />
    </svg>
  );
}

export function RibbonBow({ className = 'w-10 h-6' }: IconProps) {
  return (
    <svg
      viewBox="0 0 64 40"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M31 19C24 9 11 6 7 13c-3.2 5.6 4.5 12 14.5 10.2C26.3 22.3 29.4 20.6 31 19Z"
        fill="#F8C8DC"
        stroke="#C94C65"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M33 19C40 9 53 6 57 13c3.2 5.6-4.5 12-14.5 10.2C37.7 22.3 34.6 20.6 33 19Z"
        fill="#F8C8DC"
        stroke="#C94C65"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M28 21.5L19 36l6.2-3L31 23.2"
        stroke="#C94C65"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M36 21.5L45 36l-6.2-3L33 23.2"
        stroke="#C94C65"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle
        cx="32"
        cy="19.5"
        r="3.8"
        fill="#FCE4EC"
        stroke="#C94C65"
        strokeWidth="1.5"
      />
    </svg>
  );
}

export function BlossomIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <circle cx="12" cy="7.2" r="3.4" opacity="0.88" />
      <circle cx="16.6" cy="10.6" r="3.4" opacity="0.82" />
      <circle cx="14.9" cy="16.1" r="3.4" opacity="0.88" />
      <circle cx="9.1" cy="16.1" r="3.4" opacity="0.82" />
      <circle cx="7.4" cy="10.6" r="3.4" opacity="0.88" />
      <circle cx="12" cy="12" r="2.2" fill="#FFF8F0" />
    </svg>
  );
}

export function OrnamentalDivider({ label }: { label?: string }) {
  return (
    <div className="flex items-center justify-center gap-3 py-2" aria-hidden="true">
      <span className="h-px w-12 sm:w-20 bg-[#F8C8DC]" />
      {label ? (
        <span className="flex items-center gap-1.5 text-[#C94C65]">
          <StarMark className="w-3 h-3" />
          <RibbonBow className="w-8 h-5" />
          <StarMark className="w-3 h-3" />
        </span>
      ) : (
        <RibbonBow className="w-9 h-6" />
      )}
      <span className="h-px w-12 sm:w-20 bg-[#F8C8DC]" />
    </div>
  );
}

export function WhatsAppIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.26 8.26 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.82c0 4.54-3.7 8.24-8.23 8.24Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.15.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.35-.77-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.57.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.23-.16-.48-.29Z" />
    </svg>
  );
}

export function TikTokIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48Z" />
    </svg>
  );
}

export function InstagramIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.6" cy="6.4" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  );
}
