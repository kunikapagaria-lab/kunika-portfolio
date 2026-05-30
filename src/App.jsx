import { useState, useEffect, useRef } from 'react';
import './App.css';
import Folder from './components/Folder/Folder';
import Paper from './components/Paper/Paper';
import AboutMe from './components/sections/AboutMe';
import Work from './components/sections/Work';
import Contact from './components/sections/Contact';
import { usePortfolioData } from './hooks/usePortfolioData';

const COLORS = {
  bg:      "#F3E9D7",
  contact: "#B08968",
  about:   "#7A553A",
  work:    "#3B2A22",
};

function shade(hex, pct) {
  hex = hex.replace('#', '');
  const r = parseInt(hex.substring(0,2), 16);
  const g = parseInt(hex.substring(2,4), 16);
  const b = parseInt(hex.substring(4,6), 16);
  const f = 1 + pct / 100;
  const nr = Math.max(0, Math.min(255, Math.round(r * f)));
  const ng = Math.max(0, Math.min(255, Math.round(g * f)));
  const nb = Math.max(0, Math.min(255, Math.round(b * f)));
  return '#' + [nr, ng, nb].map(x => x.toString(16).padStart(2, '0')).join('');
}

export default function App() {
  const { data, loading } = usePortfolioData();
  const [openFolder, setOpenFolder] = useState(null);
  const [stage, setStage] = useState(0);
  const [closing, setClosing] = useState(false);
  const [scale, setScale] = useState(1);
  const [isMobile, setIsMobile] = useState(false);
  const timeoutsRef = useRef([]);

  useEffect(() => {
    const compute = () => {
      const mobile = window.innerWidth < 640;
      setIsMobile(mobile);
      if (!mobile) {
        const sx = (window.innerWidth - 40) / 1820;
        const sy = (window.innerHeight - 120) / 820;
        setScale(Math.min(sx, sy, 1));
      }
    };
    compute();
    window.addEventListener('resize', compute);
    return () => window.removeEventListener('resize', compute);
  }, []);

  useEffect(() => {
    document.documentElement.style.setProperty('--bg-coral', COLORS.bg);
  }, []);

  useEffect(() => () => {
    timeoutsRef.current.forEach(clearTimeout);
  }, []);

  const openPaper = (id) => {
    if (openFolder) return;
    setOpenFolder(id);
    timeoutsRef.current.forEach(clearTimeout);
    timeoutsRef.current = [];
    setStage(0);
    timeoutsRef.current.push(setTimeout(() => setStage(1), 300));    // lift out
    timeoutsRef.current.push(setTimeout(() => setStage(2), 1000));   // cover rotates open (1800ms animation)
    timeoutsRef.current.push(setTimeout(() => setStage(3), 2000));   // content fades in while cover fades out (overlap)
    timeoutsRef.current.push(setTimeout(() => setStage(4), 2500));   // paper expands once content is visible
  };

  const switchTab = (id) => {
    if (id === openFolder || stage < 4) return;
    setOpenFolder(id);
  };

  const closePaper = () => {
    timeoutsRef.current.forEach(clearTimeout);
    timeoutsRef.current = [];
    setClosing(true);
    setStage(2);
    timeoutsRef.current.push(setTimeout(() => setStage(1), 1900));
    timeoutsRef.current.push(setTimeout(() => setStage(0), 2200));
    timeoutsRef.current.push(setTimeout(() => {
      setOpenFolder(null);
      setClosing(false);
    }, 2500));
  };

  const folderMeta = {
    contact: { color: COLORS.contact, shade: shade(COLORS.contact, -10), label: 'contact',  tabX: 0.78, height: 720 },
    about:   { color: COLORS.about,   shade: shade(COLORS.about,   -10), label: 'about me', tabX: 0.33, height: 600 },
    work:    { color: COLORS.work,    shade: shade(COLORS.work,    -10), label: 'work',     tabX: 0.46, height: 480 },
  };

  const stackOrder = ['contact', 'about', 'work'];

  const renderPage = () => {
    if (!openFolder) return null;
    const accent = folderMeta[openFolder].color;
    if (openFolder === 'about')   return <AboutMe accent={accent} data={data.profile}  loading={loading} />;
    if (openFolder === 'work')    return <Work    accent={accent} data={data.projects} loading={loading} />;
    if (openFolder === 'contact') return <Contact accent={accent} data={data.contact}  loading={loading} />;
  };

  return (
    <div style={{ width: '100%', height: '100%', position: 'relative' }}>
      <div className="topbar">
        <div className="brand">
          KUNIKA PAGARIA <span className="smiley-text">:)</span>
        </div>
      </div>

      <div className="stage">
        {isMobile ? (
          <div style={{
            position: 'absolute', inset: 0,
            opacity: openFolder ? 0.3 : 1,
            transition: 'opacity 600ms',
            pointerEvents: openFolder ? 'none' : 'auto',
          }}>
            {stackOrder.map((id, i) => {
              const m = folderMeta[id];
              const tops = { contact: '15%', about: '34%', work: '53%' };
              return (
                <button
                  key={id}
                  className="mobile-folder-btn"
                  style={{ top: tops[id], background: m.color, zIndex: i + 1 }}
                  onClick={() => openPaper(id)}
                >
                  <span className="mobile-folder-label">{m.label}</span>
                </button>
              );
            })}
          </div>
        ) : (
          <div className="stage-scaler" style={{
            position: 'absolute',
            left: '50%',
            bottom: 0,
            width: '1820px',
            height: '820px',
            transform: `translateX(-50%) scale(${scale})`,
            transformOrigin: 'bottom center',
            transition: 'opacity 600ms',
            opacity: openFolder ? 0.3 : 1,
            pointerEvents: openFolder ? 'none' : 'auto',
          }}>
            {stackOrder.map((id, i) => {
              const m = folderMeta[id];
              return (
                <div
                  key={id}
                  style={{ position: 'absolute', left: 0, right: 0, bottom: 0, zIndex: 5 + i }}
                >
                  <Folder
                    id={id}
                    color={m.color}
                    shadeColor={m.shade}
                    label={m.label}
                    tabX={m.tabX}
                    width={1820}
                    height={m.height}
                    showPortfolio={id === 'work'}
                    onClick={() => openPaper(id)}
                  />
                </div>
              );
            })}
          </div>
        )}
      </div>

      <div className="email-tag">kunikapagaria4918@gmail.com</div>

      {openFolder && (
        <div style={{
          position: 'fixed', inset: 0,
          background: folderMeta[openFolder].color,
          opacity: stage >= 3 || (closing && stage >= 2) ? 1 : 0,
          transition: 'opacity 500ms ease',
          zIndex: 38,
          pointerEvents: 'none',
        }} />
      )}

      {openFolder && (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget && stage >= 3) closePaper();
          }}
          style={{
            position: 'fixed', inset: 0,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            zIndex: 40,
            pointerEvents: stage >= 4 ? 'auto' : 'none',
          }}
        >
          <Paper
            stage={stage}
            closing={closing}
            color={folderMeta[openFolder].color}
            label={folderMeta[openFolder].label}
            onClose={stage >= 4 ? closePaper : null}
            tabs={['about', 'work', 'contact'].map(id => ({ id, color: folderMeta[id].color, label: folderMeta[id].label }))}
            activeTab={openFolder}
            onTabSwitch={switchTab}
          >
            {renderPage()}
          </Paper>
        </div>
      )}
    </div>
  );
}
