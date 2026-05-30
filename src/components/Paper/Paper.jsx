
export default function Paper({ stage, closing, color, label, children, onClose, tabs, activeTab, onTabSwitch }) {
  const visible       = stage >= 1;
  const opening       = stage >= 2;
  const contentReady  = stage >= 3; // content fades in, paper still small
  const expanded      = stage >= 4; // paper expands to full size

  const sizes = {
    1: { w: 320, h: 420 },
    2: { w: 320, h: 420 },
    3: { w: 320, h: 420 },
    4: { w: 'min(94vw, 1240px)', h: 'min(88vh, 820px)' },
  };
  const cur = sizes[Math.max(1, Math.min(4, stage))];
  const cssW = typeof cur.w === 'number' ? cur.w + 'px' : cur.w;
  const cssH = typeof cur.h === 'number' ? cur.h + 'px' : cur.h;

  const liftY = stage === 0 ? 220 : 0;

  // Paper grain noise (SVG filter) — applied to both surfaces
  const grainUrl = `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='280' height='280'><filter id='g'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.14 0'/></filter><rect width='100%' height='100%' filter='url(%23g)'/></svg>")`;

  const grain = (
    <div style={{
      position: 'absolute', inset: 0,
      backgroundImage: grainUrl,
      mixBlendMode: 'multiply',
      opacity: 0.7,
      pointerEvents: 'none',
    }} />
  );

  // Darken helper: 15% darker hex
  const darken = (hex, pct = 0.15) => {
    const h = hex.replace('#', '');
    const r = parseInt(h.substring(0,2), 16);
    const g = parseInt(h.substring(2,4), 16);
    const b = parseInt(h.substring(4,6), 16);
    const f = 1 - pct;
    return '#' + [r,g,b].map(c => Math.round(c * f).toString(16).padStart(2,'0')).join('');
  };
  const innerColor = darken(color, 0.15);

  // coverEase — natural overshoot
  const coverEase = 'cubic-bezier(0.4, 0, 0.2, 1.4)';

  return (
    <div
      style={{
        position: 'absolute',
        left: '50%',
        top: '50%',
        transform: `translate(-50%, -50%) translateY(${liftY}px)`,
        width: cssW,
        height: cssH,
        opacity: visible ? 1 : 0,
        transition: `width 750ms cubic-bezier(0.34, 1.56, 0.64, 1), height 750ms cubic-bezier(0.34, 1.56, 0.64, 1), transform 650ms cubic-bezier(.4,.1,.2,1), opacity 350ms`,
        perspective: '1000px',
        perspectiveOrigin: '50% 40%',
        transformStyle: 'preserve-3d',
        zIndex: 50,
        pointerEvents: expanded ? 'auto' : 'none',
      }}
    >
      {/* DROP SHADOW — large/soft when closed, small/sharp as it lifts */}
      {!expanded && (
        <div style={{
          position: 'absolute',
          left: 0, right: 0,
          bottom: opening ? '-8px' : '-26px',
          height: opening ? 14 : 32,
          margin: '0 auto',
          width: opening ? '68%' : '96%',
          background: 'radial-gradient(ellipse at center, rgba(0,0,0,0.45), transparent 70%)',
          opacity: opening ? 0.55 : 0.85,
          filter: opening ? 'blur(3px)' : 'blur(10px)',
          transition: `all 1000ms ${coverEase}`,
          pointerEvents: 'none',
          zIndex: 1,
        }} />
      )}

      {/* FOLDER BODY (interior) — subtly shifts down 4px as cover opens */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          transform: opening && !expanded ? 'translateY(4px)' : 'translateY(0)',
          transition: `transform 1000ms ${coverEase}`,
          background: 'var(--paper)',
          backgroundImage: `
            radial-gradient(ellipse 90% 40% at 50% 0%, rgba(0,0,0,0.10), transparent 65%),
            radial-gradient(circle at 25% 30%, rgba(255,255,255,0.35), transparent 55%),
            radial-gradient(circle at 78% 82%, rgba(0,0,0,0.05), transparent 60%)
          `,
          borderRadius: 6,
          boxShadow: expanded
            ? '0 30px 80px rgba(0,0,0,0.35), 0 0 0 1px rgba(0,0,0,0.04), inset 0 0 40px rgba(0,0,0,0.04)'
            : '0 10px 28px rgba(0,0,0,0.25), inset 0 0 32px rgba(0,0,0,0.06)',
          overflow: 'hidden',
        }}
      >
        {grain}

        {/* SPINE / HINGE AMBIENT OCCLUSION — left vertical strip, fades as cover opens */}
        {!expanded && (
          <div style={{
            position: 'absolute',
            left: 0, top: 0, bottom: 0,
            width: 60,
            background: 'linear-gradient(90deg, rgba(0,0,0,0.42), rgba(0,0,0,0.14) 40%, transparent)',
            opacity: opening ? 0 : 1,
            transition: `opacity 1000ms ${coverEase}`,
            pointerEvents: 'none',
          }} />
        )}

        {/* interior content — fades in at ~70% of cover opening */}

        {contentReady && (
          <div
            key={activeTab}
            style={{
              position: 'absolute', inset: 0,
              animation: 'paperFadeIn 450ms 0ms both',
            }}
          >
            {children}
          </div>
        )}
      </div>

      {/* FOLDER COVER — LEFT hinge, rotates open horizontally like a door/book */}
      {!expanded && (
        <div
          className="folder-cover"
          style={{
            position: 'absolute',
            left: 0, right: 0, top: 0,
            height: '100%',
            transformOrigin: 'left center',
            transform: opening ? 'rotateY(-270deg)' : 'rotateY(0deg)',
            animation: opening
              ? (closing ? 'coverClose 1800ms ease forwards' : 'coverOpen 1800ms ease forwards')
              : 'none',
            transformStyle: 'preserve-3d',
            willChange: 'transform',
            zIndex: 3,
            pointerEvents: 'none',
          }}
        >
          {/* FRONT (outside of folder cover) */}
          <div style={{
            position: 'absolute', inset: 0,
            background: color,
            backgroundImage: `
              radial-gradient(ellipse 80% 50% at 50% 100%, rgba(0,0,0,0.18), transparent 75%),
              linear-gradient(180deg, rgba(255,255,255,0.22), rgba(0,0,0,0) 45%),
              radial-gradient(circle at 30% 40%, rgba(255,255,255,0.08), transparent 70%)
            `,
            borderRadius: '6px 6px 4px 4px',
            backfaceVisibility: 'hidden',
            boxShadow: 'inset 0 -10px 20px rgba(0,0,0,0.18), inset 0 2px 4px rgba(255,255,255,0.25)',
            overflow: 'hidden',
          }}>
            {grain}

            {/* folder tab */}
            <div style={{
              position: 'absolute',
              top: -18, left: '55%',
              width: 120, height: 24,
              background: color,
              borderRadius: '6px 6px 0 0',
              boxShadow: 'inset 0 2px 4px rgba(255,255,255,0.2), inset 0 -2px 4px rgba(0,0,0,0.1)',
            }} />

            {/* Cover label — folder name while opening, "thank you" while closing */}
            <div style={{
              position: 'absolute',
              left: 0, right: 0, top: '50%',
              transform: 'translateY(-50%)',
              textAlign: 'center',
              fontFamily: 'Caveat, cursive',
              fontSize: 38,
              color: '#fff',
              opacity: (opening && !closing) ? 0 : 0.95,
              transition: 'opacity 300ms ease-out',
              letterSpacing: 1,
              textShadow: '0 2px 4px rgba(0,0,0,0.15)',
            }}>
              {closing ? '✦ thank you ✦' : `⌇ ${label} ⌇`}
            </div>

            {/* bottom edge thickness hint */}
            <div style={{
              position: 'absolute',
              left: 8, right: 8, bottom: 0,
              height: 3,
              background: 'linear-gradient(90deg, transparent, rgba(0,0,0,0.28), transparent)',
            }} />
          </div>

          {/* BACK (inside of folder cover) — 15% darker */}
          <div style={{
            position: 'absolute', inset: 0,
            background: innerColor,
            transform: 'rotateY(180deg)',
            backfaceVisibility: 'hidden',
            borderRadius: '4px 4px 6px 6px',
            backgroundImage: `
              radial-gradient(ellipse 80% 50% at 50% 0%, rgba(0,0,0,0.22), transparent 70%),
              linear-gradient(0deg, rgba(255,255,255,0.08), rgba(0,0,0,0) 50%)
            `,
            boxShadow: 'inset 0 10px 24px rgba(0,0,0,0.22), inset 0 -4px 10px rgba(0,0,0,0.1)',
            overflow: 'hidden',
          }}>
            {grain}
          </div>
        </div>
      )}

      {/* Bookmark tabs — switch between sections */}
      {expanded && tabs && tabs.length > 1 && (
        <div style={{
          position: 'absolute',
          top: -28,
          left: 40,
          display: 'flex',
          alignItems: 'flex-end',
          gap: 5,
          zIndex: 7,
          pointerEvents: 'auto',
        }}>
          {tabs.map(tab => {
            const isActive = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                onClick={() => !isActive && onTabSwitch(tab.id)}
                style={{
                  fontFamily: 'Caveat, cursive',
                  fontSize: 15,
                  fontWeight: 600,
                  letterSpacing: 0.5,
                  padding: isActive ? '7px 22px 2px' : '5px 18px 2px',
                  border: 'none',
                  borderRadius: '6px 6px 0 0',
                  cursor: isActive ? 'default' : 'pointer',
                  background: isActive ? 'var(--paper)' : tab.color,
                  color: isActive ? tab.color : 'rgba(255,255,255,0.92)',
                  opacity: isActive ? 1 : 0.82,
                  boxShadow: isActive
                    ? '-1px -3px 7px rgba(0,0,0,0.10), 1px -3px 7px rgba(0,0,0,0.07)'
                    : '0 -2px 4px rgba(0,0,0,0.08)',
                  transition: 'padding 160ms ease, opacity 160ms ease, background 160ms ease',
                  whiteSpace: 'nowrap',
                }}
                onMouseEnter={e => { if (!isActive) e.currentTarget.style.opacity = '1'; }}
                onMouseLeave={e => { if (!isActive) e.currentTarget.style.opacity = '0.82'; }}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      )}

      {/* Accent tab on full-expanded page */}
      {expanded && (
        <div style={{
          position: 'absolute',
          top: -6, left: 44,
          width: 64, height: 14,
          background: color,
          borderRadius: '3px 3px 0 0',
          boxShadow: '0 2px 6px rgba(0,0,0,0.15)',
          opacity: 0.9,
          zIndex: 6,
        }} />
      )}

      {/* Close button */}
      {expanded && onClose && (
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: 24, right: 24,
            width: 44, height: 44,
            borderRadius: '50%',
            border: '1.5px solid rgba(0,0,0,0.15)',
            background: 'rgba(255,255,255,0.7)',
            cursor: 'pointer',
            fontSize: 16, color: '#555',
            zIndex: 10,
            backdropFilter: 'blur(4px)',
            transition: 'transform 240ms, background 240ms',
          }}
          onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.95)'; e.currentTarget.style.transform = 'rotate(90deg)'; }}
          onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.7)'; e.currentTarget.style.transform = 'rotate(0deg)'; }}
          aria-label="Close"
        >
          ✕
        </button>
      )}
    </div>
  );
}
