interface SectionTracesProps {
  variant?: 'left' | 'right' | 'split';
}

/**
 * Faint PCB routing traces and subtle glowing solder-point vias placed behind section content.
 * Uses layered translucent circles instead of SVG blur filters for crisp, zero-jank rendering.
 */
export function SectionTraces({ variant = 'right' }: SectionTracesProps) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <svg
        viewBox="0 0 1440 420"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full opacity-55"
      >
        {variant === 'right' && (
          <g stroke="#243B61" strokeWidth="1.15" strokeLinecap="round" strokeLinejoin="round">
            <path d="M 960 0 V 64 L 1018 122 H 1240 L 1288 74 H 1440" />
            <path d="M 1100 420 V 330 L 1164 266 H 1330 L 1384 212 H 1440" />
            <path d="M 1220 122 V 196 L 1264 240 H 1440" opacity="0.7" />
            <circle cx="1018" cy="122" r="3" fill="#0E182B" stroke="#22D3EE" strokeOpacity="0.65" />
            <circle cx="1288" cy="74" r="7" fill="#22D3EE" fillOpacity="0.18" stroke="none" />
            <circle cx="1288" cy="74" r="2.4" fill="#22D3EE" fillOpacity="0.8" stroke="none" />
            <circle cx="1164" cy="266" r="3" fill="#0E182B" stroke="#14B8A6" strokeOpacity="0.7" />
            <circle cx="1264" cy="240" r="6.5" fill="#14B8A6" fillOpacity="0.18" stroke="none" />
            <circle cx="1264" cy="240" r="2.2" fill="#2DD4BF" fillOpacity="0.75" stroke="none" />
          </g>
        )}

        {variant === 'left' && (
          <g stroke="#243B61" strokeWidth="1.15" strokeLinecap="round" strokeLinejoin="round">
            <path d="M 0 92 H 168 L 224 148 H 370" />
            <path d="M 0 296 H 112 L 164 244 H 284 L 326 202" />
            <path d="M 88 0 V 58 L 122 92" opacity="0.75" />
            <circle cx="224" cy="148" r="3" fill="#0A1120" stroke="#22D3EE" strokeOpacity="0.65" />
            <circle cx="370" cy="148" r="6.5" fill="#22D3EE" fillOpacity="0.18" stroke="none" />
            <circle cx="370" cy="148" r="2.3" fill="#22D3EE" fillOpacity="0.8" stroke="none" />
            <circle cx="164" cy="244" r="3" fill="#0A1120" stroke="#14B8A6" strokeOpacity="0.7" />
            <circle cx="326" cy="202" r="6" fill="#14B8A6" fillOpacity="0.18" stroke="none" />
            <circle cx="326" cy="202" r="2.2" fill="#2DD4BF" fillOpacity="0.75" stroke="none" />
          </g>
        )}

        {variant === 'split' && (
          <g stroke="#243B61" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round">
            <path d="M 0 74 H 136 L 182 120 H 286" />
            <path d="M 1440 342 H 1264 L 1212 290 H 1094" />
            <path d="M 1180 0 V 54 L 1224 98 H 1440" opacity="0.7" />
            <path d="M 210 420 V 352 L 166 308 H 0" opacity="0.65" />
            <circle cx="286" cy="120" r="6.5" fill="#22D3EE" fillOpacity="0.18" stroke="none" />
            <circle cx="286" cy="120" r="2.3" fill="#22D3EE" fillOpacity="0.78" stroke="none" />
            <circle cx="1094" cy="290" r="6.5" fill="#14B8A6" fillOpacity="0.18" stroke="none" />
            <circle cx="1094" cy="290" r="2.3" fill="#2DD4BF" fillOpacity="0.78" stroke="none" />
            <circle cx="182" cy="120" r="3" fill="#0A1120" stroke="#22D3EE" strokeOpacity="0.6" />
            <circle cx="1212" cy="290" r="3" fill="#0A1120" stroke="#14B8A6" strokeOpacity="0.6" />
          </g>
        )}
      </svg>
    </div>
  );
}
