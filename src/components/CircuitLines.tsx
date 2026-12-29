/**
 * Subtle PCB circuit-trace vector layer rendered behind the deep-navy hero section.
 * Uses compositor-safe stroke-dashoffset & opacity animations and layered halo circles
 * (zero heavy SVG blur filters) so rendering stays crisp and fast on all devices.
 */
export function CircuitLines() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden circuit-mask"
    >
      <svg
        viewBox="0 0 1440 760"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full opacity-90"
      >
        <defs>
          <linearGradient id="trace-base-navy" x1="0" y1="0" x2="1440" y2="760" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1E3A5F" stopOpacity="0.45" />
            <stop offset="50%" stopColor="#0891B2" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#0D9488" stopOpacity="0.32" />
          </linearGradient>
          <linearGradient id="pulse-cyan-teal" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#22D3EE" />
            <stop offset="100%" stopColor="#2DD4BF" />
          </linearGradient>
        </defs>

        {/* Base PCB routing traces (45-degree chamfered geometry) */}
        <g stroke="url(#trace-base-navy)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M 80 128 H 430 L 496 194 H 790 L 842 142 H 1290" />
          <path d="M 160 156 H 418 L 484 222 H 720 L 760 262 H 960" />
          <path d="M 640 72 V 134 L 688 182 H 860 L 926 116 H 1160" />

          <path d="M 1030 40 V 148 L 1094 212 V 370 L 1168 444 H 1380" />
          <path d="M 1185 80 V 196 L 1128 253 V 396 L 1224 492 H 1410" />
          <path d="M 960 660 V 560 L 1024 496 H 1140 L 1200 556 H 1390" />

          <path d="M 110 612 H 490 L 548 554 H 768 L 832 618 H 1120" />
          <path d="M 240 644 H 510 L 568 586 H 744 L 802 644 H 1040" />

          <path d="M 40 310 H 190 L 236 356 H 330" />
          <path d="M 70 468 H 246 L 296 418 H 420" />
          <path d="M 320 68 V 176 L 366 222" />
          <path d="M 708 690 V 604 L 664 560" />
        </g>

        {/* Animated subtle signal pulses traveling along select traces */}
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path
            d="M 80 128 H 430 L 496 194 H 790 L 842 142 H 1290"
            stroke="url(#pulse-cyan-teal)"
            strokeWidth="1.6"
            className="circuit-pulse-a"
          />
          <path
            d="M 1030 40 V 148 L 1094 212 V 370 L 1168 444 H 1380"
            stroke="#2DD4BF"
            strokeWidth="1.5"
            className="circuit-pulse-b"
          />
          <path
            d="M 110 612 H 490 L 548 554 H 768 L 832 618 H 1120"
            stroke="#22D3EE"
            strokeWidth="1.5"
            className="circuit-pulse-c"
          />
          <path
            d="M 160 156 H 418 L 484 222 H 720 L 760 262 H 960"
            stroke="#06B6D4"
            strokeWidth="1.3"
            className="circuit-pulse-d"
          />
        </g>

        {/* Solder vias / pad rings */}
        <g fill="#0A1120" stroke="#2C4A75" strokeWidth="1.25">
          <circle cx="430" cy="128" r="3.5" />
          <circle cx="842" cy="142" r="3.5" />
          <circle cx="688" cy="182" r="3.5" />
          <circle cx="1094" cy="212" r="4" />
          <circle cx="1168" cy="444" r="3.5" />
          <circle cx="548" cy="554" r="3.5" />
          <circle cx="832" cy="618" r="3.5" />
          <circle cx="330" cy="356" r="3" />
          <circle cx="420" cy="418" r="3" />
          <circle cx="366" cy="222" r="3" />
          <circle cx="1024" cy="496" r="3.5" />
          <circle cx="760" cy="262" r="3.5" />
        </g>

        {/* Soft glowing breathing solder-point centers (lightweight layered halo rings) */}
        <g>
          <circle cx="842" cy="142" r="6" fill="#22D3EE" fillOpacity="0.2" className="circuit-node-pulse" />
          <circle cx="842" cy="142" r="2.2" fill="#22D3EE" className="circuit-node-pulse" />

          <circle cx="1094" cy="212" r="6.5" fill="#2DD4BF" fillOpacity="0.2" className="circuit-node-pulse-delayed" />
          <circle cx="1094" cy="212" r="2.3" fill="#2DD4BF" className="circuit-node-pulse-delayed" />

          <circle cx="548" cy="554" r="6" fill="#22D3EE" fillOpacity="0.18" className="circuit-node-pulse-delayed" />
          <circle cx="548" cy="554" r="2.2" fill="#22D3EE" className="circuit-node-pulse-delayed" />

          <circle cx="760" cy="262" r="6" fill="#2DD4BF" fillOpacity="0.18" className="circuit-node-pulse" />
          <circle cx="760" cy="262" r="2.2" fill="#2DD4BF" className="circuit-node-pulse" />
        </g>

        {/* Subtle IC footprint outline */}
        <g stroke="#243B61" strokeWidth="1" opacity="0.75">
          <rect x="1198" y="218" width="44" height="44" rx="4" />
          <line x1="1208" y1="210" x2="1208" y2="218" />
          <line x1="1220" y1="210" x2="1220" y2="218" />
          <line x1="1232" y1="210" x2="1232" y2="218" />
          <line x1="1208" y1="262" x2="1208" y2="270" />
          <line x1="1220" y1="262" x2="1220" y2="270" />
          <line x1="1232" y1="262" x2="1232" y2="270" />
          <line x1="1190" y1="228" x2="1198" y2="228" />
          <line x1="1190" y1="240" x2="1198" y2="240" />
          <line x1="1190" y1="252" x2="1198" y2="252" />
          <line x1="1242" y1="228" x2="1250" y2="228" />
          <line x1="1242" y1="240" x2="1250" y2="240" />
          <line x1="1242" y1="252" x2="1250" y2="252" />
        </g>
      </svg>
    </div>
  );
}
