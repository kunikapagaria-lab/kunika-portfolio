import { useState } from 'react';

export default function Folder({
  color,
  shadeColor,
  label,
  tabX = 0.6,
  tabWidth = 320,
  onClick,
  width = 1040,
  height = 520,
  style = {},
  hoverLift = true,
  showPortfolio = false,
  id,
}) {
  const [hover, setHover] = useState(false);
  const [focused, setFocused] = useState(false);

  const penCursor = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='20' viewBox='0 0 20 20'%3E%3Cpath d='M13 1 L19 6 L7 18 L1 13 Z' fill='%23D6BFA6' stroke='%233B2A22' stroke-width='0.9' stroke-linejoin='round'/%3E%3Cpath d='M1 13 L4 17 L7 18 L1 19 Z' fill='%23B08968' stroke='%233B2A22' stroke-width='0.6'/%3E%3Cpath d='M13 1 L19 6 L17 5 L12 2 Z' fill='%23B08968'/%3E%3C/svg%3E") 1 19, pointer`;

  const tabH  = 52;  // height of tab area above folder body
  const r     = 26;  // dome corner radius (large = semicircular top)
  const baseR = 14;  // shoulder radius where tab wall meets folder body
  const bR    = 42;  // folder body corner radius (all four corners)

  const tabLeft = (width - tabWidth) * tabX;

  // Folder body with dome tab + rounded body corners
  const folderPath = `
    M ${bR} ${tabH}
    L ${tabLeft - baseR} ${tabH}
    Q ${tabLeft} ${tabH} ${tabLeft} ${tabH - baseR}
    L ${tabLeft} ${r}
    Q ${tabLeft} 0 ${tabLeft + r} 0
    L ${tabLeft + tabWidth - r} 0
    Q ${tabLeft + tabWidth} 0 ${tabLeft + tabWidth} ${r}
    L ${tabLeft + tabWidth} ${tabH - baseR}
    Q ${tabLeft + tabWidth} ${tabH} ${tabLeft + tabWidth + baseR} ${tabH}
    L ${width - bR} ${tabH}
    Q ${width} ${tabH} ${width} ${tabH + bR}
    L ${width} ${height + tabH}
    L 0 ${height + tabH}
    L 0 ${tabH + bR}
    Q 0 ${tabH} ${bR} ${tabH}
    Z
  `;

  return (
    <button
      type="button"
      data-folder-id={id}
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      aria-label={`Open ${label}`}
      style={{
        position: 'absolute',
        left: 0,
        bottom: 0,
        width: width + 'px',
        height: (height + tabH) + 'px',
        cursor: hover ? penCursor : 'default',
        transition: 'transform 360ms cubic-bezier(.2,.8,.2,1)',
        transformOrigin: 'bottom center',
        transform: hoverLift && hover ? 'translateY(-18px)' : 'translateY(0)',
        background: 'none',
        border: 'none',
        padding: 0,
        outline: focused ? '3px solid rgba(255,255,255,0.65)' : 'none',
        outlineOffset: '4px',
        borderRadius: bR + 'px',
        ...style,
      }}
    >
      <svg
        viewBox={`0 0 ${width} ${height + tabH}`}
        width="100%"
        height="100%"
        style={{ display: 'block', overflow: 'visible' }}
      >
        <defs>
          <filter id={`noise-${id}`} x="0" y="0" width="100%" height="100%">
            <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed={id ? id.length : 1} />
            <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.10 0" />
            <feComposite in2="SourceGraphic" operator="in" />
          </filter>
          <linearGradient id={`grad-${id}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%"   stopColor={color}     />
            <stop offset="100%" stopColor={shadeColor} />
          </linearGradient>
        </defs>

        {/* Three stacked paper sheets — each one narrower and peeking higher to show depth */}
        <rect x={90}  y={tabH - 30} width={width - 180} height={height - 18} rx={bR} fill="rgba(255,255,255,0.42)" />
        <rect x={62}  y={tabH - 20} width={width - 124} height={height - 12} rx={bR} fill="rgba(255,255,255,0.65)" />
        <rect x={38}  y={tabH - 11} width={width - 76}  height={height - 6}  rx={bR} fill="rgba(255,255,255,0.88)" />

        {/* Folder body + dome tab */}
        <path d={folderPath} fill={`url(#grad-${id})`} />

        {/* Paper noise texture — intensifies on hover for tactile feel */}
        <path
          d={folderPath}
          fill={`url(#grad-${id})`}
          filter={`url(#noise-${id})`}
          opacity={hover ? 0.82 : 0.5}
          style={{ transition: 'opacity 300ms ease' }}
        />

        {/* Highlight stripe across folder body top (either side of tab) */}
        <path
          d={`
            M ${bR} ${tabH + 3}
            L ${tabLeft - baseR} ${tabH + 3}
            M ${tabLeft + tabWidth + baseR} ${tabH + 3}
            L ${width - bR} ${tabH + 3}
          `}
          stroke="rgba(255,255,255,0.22)"
          strokeWidth="3"
          fill="none"
        />

        {/* Tab label */}
        <text
          x={tabLeft + tabWidth / 2}
          y={tabH / 2 + 2}
          textAnchor="middle"
          dominantBaseline="middle"
          fontFamily="Caveat, cursive"
          fontSize="28"
          fontWeight="600"
          fill="rgba(255,255,255,0.92)"
          style={{ pointerEvents: 'none' }}
        >
          {label}
        </text>


        {/* PORTFOLIO 2026 watermark on front folder */}
        {showPortfolio && (
          <text
            x={width / 2}
            y={tabH + height * 0.62}
            textAnchor="middle"
            dominantBaseline="middle"
            fontFamily="Inter, sans-serif"
            fontSize="110"
            fontWeight="700"
            letterSpacing="8"
            fill="rgba(255,255,255,0.10)"
            style={{ pointerEvents: 'none', textTransform: 'uppercase' }}
          >
            PORTFOLIO 2026
          </text>
        )}

        {/* Drop shadow */}
        <ellipse
          cx={width / 2}
          cy={height + tabH}
          rx={width * 0.44}
          ry={12}
          fill="rgba(0,0,0,0.22)"
          style={{ filter: 'blur(8px)' }}
        />
      </svg>
    </button>
  );
}
