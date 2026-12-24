type LogoIconProps = {
  className?: string;
};

export default function LogoIcon({ className }: LogoIconProps) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="40 40 160 160" className={className} aria-hidden="true">
      <circle cx="120" cy="120" r="78" fill="none" stroke="currentColor" strokeWidth="8" />
      <g fill="currentColor">
        <g transform="rotate(-45 120 120)">
          <path d="M70 108 C70 104 73 102 77 102 L94 102 L94 138 L77 138 C73 138 70 136 70 132 Z" />
          <rect x="76" y="112" width="11" height="16" rx="5" className="fill-primary" />
          <path d="M94 106 L170 112 L170 124 L94 130 Z" />
          <path d="M96 130 l4 5 l4 -5 l4 5 l4 -5 l4 5 l4 -5 l4 5 l4 -5 l4 5 l4 -5 l4 5 l4 -5 l4 5 l4 -5 l4 5 l4 -5 l4 5 l4 -5 l4 5 l4 -5 L170 124 Z" />
        </g>
        <g transform="rotate(-135 120 120)">
          <rect x="72" y="115" width="88" height="10" rx="5" />
          <path d="M152 98 L166 98 L166 142 L152 142 Z" />
          <path d="M152 98 C146 96 142 92 140 86 L148 88 C150 92 152 94 156 95 Z" />
        </g>
      </g>
    </svg>
  );
}