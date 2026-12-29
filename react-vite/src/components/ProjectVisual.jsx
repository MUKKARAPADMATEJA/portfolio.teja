/**
 * Minimal cinema-inspired SVG plates for short film cards and detail modals.
 * Pure vector compositions matching the warm archival editorial palette.
 */
export default function ProjectVisual({ theme, title }) {
  switch (theme) {
    case 'cut-one':
      return (
        <svg viewBox="0 0 640 400" fill="none" role="img" aria-label={`${title} editing timeline plate`}>
          <rect width="640" height="400" fill="#EAE5D9" />
          <rect x="44" y="42" width="552" height="316" rx="8" fill="#FBF9F4" stroke="#171614" strokeOpacity="0.14" />
          <rect x="76" y="72" width="488" height="172" rx="4" fill="#171614" />
          <rect x="76" y="72" width="488" height="18" fill="#262420" />
          <rect x="76" y="226" width="488" height="18" fill="#262420" />
          <circle cx="320" cy="158" r="38" stroke="#F6F4EF" strokeOpacity="0.28" strokeWidth="1" />
          <polygon points="312,144 336,158 312,172" fill="#F6F4EF" />
          <text x="94" y="108" fill="#F6F4EF" fillOpacity="0.62" fontFamily="JetBrains Mono, monospace" fontSize="10" letterSpacing="1.2">
            CUT 01 — 2.39:1
          </text>
          <rect x="76" y="264" width="128" height="16" rx="3" fill="#171614" fillOpacity="0.82" />
          <rect x="212" y="264" width="96" height="16" rx="3" fill="#8F472D" />
          <rect x="316" y="264" width="164" height="16" rx="3" fill="#171614" fillOpacity="0.65" />
          <rect x="488" y="264" width="76" height="16" rx="3" fill="#171614" fillOpacity="0.32" />
          <rect x="76" y="288" width="212" height="14" rx="3" fill="#2B6248" fillOpacity="0.72" />
          <rect x="296" y="288" width="134" height="14" rx="3" fill="#2B6248" fillOpacity="0.4" />
          <rect x="438" y="288" width="126" height="14" rx="3" fill="#2B6248" fillOpacity="0.72" />
          <rect x="76" y="310" width="488" height="8" rx="2" fill="#171614" fillOpacity="0.1" />
          <line x1="254" y1="254" x2="254" y2="332" stroke="#8F472D" strokeWidth="2" />
          <polygon points="248,252 260,252 254,261" fill="#8F472D" />
        </svg>
      );

    case 'cut-two':
      return (
        <svg viewBox="0 0 640 400" fill="none" role="img" aria-label={`${title} film strip sequence plate`}>
          <rect width="640" height="400" fill="#E8E4DB" />
          <rect x="32" y="96" width="576" height="208" rx="6" fill="#171614" />
          {[56, 108, 160, 212, 264, 316, 368, 420, 472, 524, 576].map((x) => (
            <g key={x}>
              <rect x={x - 9} y="110" width="18" height="12" rx="2" fill="#E8E4DB" />
              <rect x={x - 9} y="278" width="18" height="12" rx="2" fill="#E8E4DB" />
            </g>
          ))}
          <rect x="52" y="138" width="164" height="124" rx="2" fill="#EFECE4" />
          <rect x="238" y="138" width="164" height="124" rx="2" fill="#8F472D" />
          <rect x="424" y="138" width="164" height="124" rx="2" fill="#DAD5C8" />
          <circle cx="134" cy="196" r="28" fill="#171614" fillOpacity="0.16" />
          <rect x="78" y="222" width="112" height="22" fill="#171614" fillOpacity="0.72" />
          <circle cx="320" cy="200" r="34" stroke="#F6F4EF" strokeWidth="1.5" />
          <circle cx="320" cy="200" r="9" fill="#F6F4EF" />
          <path d="M446 232 L494 176 L532 214 L568 188 V246 H446 Z" fill="#171614" fillOpacity="0.58" />
          <text x="52" y="72" fill="#5D5950" fontFamily="JetBrains Mono, monospace" fontSize="10" letterSpacing="1.4">
            SEQ. 02 — EDITING &amp; ASSEMBLY
          </text>
          <text x="52" y="340" fill="#5D5950" fontFamily="JetBrains Mono, monospace" fontSize="10" letterSpacing="1.4">
            00:01:14:08 → 00:01:28:19
          </text>
        </svg>
      );

    case 'cut-three':
      return (
        <svg viewBox="0 0 640 400" fill="none" role="img" aria-label={`${title} clapperboard and sound rhythm plate`}>
          <rect width="640" height="400" fill="#EFEBE2" />
          <g transform="translate(150 78)">
            <g transform="rotate(-7 0 42)">
              <rect x="0" y="0" width="340" height="40" rx="4" fill="#171614" />
              <polygon points="34,0 74,0 44,40 4,40" fill="#F6F4EF" />
              <polygon points="114,0 154,0 124,40 84,40" fill="#F6F4EF" />
              <polygon points="194,0 234,0 204,40 164,40" fill="#F6F4EF" />
              <polygon points="274,0 314,0 284,40 244,40" fill="#8F472D" />
            </g>
            <rect x="0" y="48" width="340" height="196" rx="6" fill="#FBF9F4" stroke="#171614" strokeWidth="1.4" />
            <line x1="20" y1="104" x2="320" y2="104" stroke="#171614" strokeOpacity="0.16" />
            <line x1="20" y1="156" x2="320" y2="156" stroke="#171614" strokeOpacity="0.16" />
            <line x1="170" y1="104" x2="170" y2="156" stroke="#171614" strokeOpacity="0.16" />
            <text x="24" y="84" fill="#171614" fontFamily="JetBrains Mono, monospace" fontSize="11" letterSpacing="1.2">
              PRODUCTION — SHORT FILM 03
            </text>
            <text x="24" y="135" fill="#5D5950" fontFamily="JetBrains Mono, monospace" fontSize="10" letterSpacing="1">
              ROLE: EDITOR
            </text>
            <text x="188" y="135" fill="#8F472D" fontFamily="JetBrains Mono, monospace" fontSize="10" letterSpacing="1">
              TAKE: 03
            </text>
            {[
              14, 26, 40, 22, 48, 34, 20, 56, 44, 26, 38, 60, 30, 42, 24, 50, 32, 18, 36, 22,
            ].map((h, i) => (
              <rect
                key={i}
                x={28 + i * 14.5}
                y={202 - h / 2}
                width="6"
                height={h}
                rx="3"
                fill={i === 11 ? '#8F472D' : '#171614'}
                fillOpacity={i === 11 ? 1 : 0.65}
              />
            ))}
          </g>
        </svg>
      );

    case 'camera':
    default:
      return (
        <svg viewBox="0 0 640 400" fill="none" role="img" aria-label={`${title} cinematography viewfinder plate`}>
          <rect width="640" height="400" fill="#E3E6E2" />
          <g stroke="#171614" strokeOpacity="0.1" strokeWidth="1">
            <line x1="213" y1="48" x2="213" y2="352" />
            <line x1="427" y1="48" x2="427" y2="352" />
            <line x1="72" y1="149" x2="568" y2="149" />
            <line x1="72" y1="251" x2="568" y2="251" />
          </g>
          <g stroke="#171614" strokeWidth="2">
            <path d="M72 92 V48 H116" />
            <path d="M524 48 H568 V92" />
            <path d="M568 308 V352 H524" />
            <path d="M116 352 H72 V308" />
          </g>
          <circle cx="320" cy="200" r="96" stroke="#171614" strokeOpacity="0.28" strokeWidth="1.2" />
          <circle cx="320" cy="200" r="68" fill="#171614" fillOpacity="0.92" />
          <circle cx="320" cy="200" r="42" stroke="#F6F4EF" strokeOpacity="0.32" strokeWidth="1" />
          <circle cx="320" cy="200" r="18" fill="#2B6248" />
          <circle cx="312" cy="192" r="5" fill="#F6F4EF" fillOpacity="0.55" />
          <line x1="306" y1="200" x2="288" y2="200" stroke="#F6F4EF" strokeOpacity="0.45" />
          <line x1="334" y1="200" x2="352" y2="200" stroke="#F6F4EF" strokeOpacity="0.45" />
          <circle cx="102" cy="76" r="5" fill="#8F472D" />
          <text x="116" y="80" fill="#171614" fontFamily="JetBrains Mono, monospace" fontSize="11" letterSpacing="1.2">
            CAM A · DP CREDIT
          </text>
          <text x="444" y="330" fill="#5D5950" fontFamily="JetBrains Mono, monospace" fontSize="10" letterSpacing="1.2">
            24 FPS · 16:9
          </text>
        </svg>
      );
  }
}
