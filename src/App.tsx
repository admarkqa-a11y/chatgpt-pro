import { useEffect, useMemo, useState } from 'react';
import { ArrowDownToLine, Check, ChevronRight, CircleHelp, Code2, Eye, FileJson, Layers3, Palette, RotateCcw, UserRound, WandSparkles } from 'lucide-react';
import EditorPanel from './components/EditorPanel';
import PortfolioPreview from './components/PortfolioPreview';
import { defaultPortfolio } from './data/defaultPortfolio';
import type { EditorTab, PortfolioData } from './types';
import { createPortfolioHtml, downloadFile } from './utils/exportPortfolio';

const STORAGE_KEY = 'orbit-portfolio-generator-v1';

const tabs: { id: EditorTab; label: string; description: string; icon: typeof UserRound }[] = [
  { id: 'profile', label: 'Profile', description: 'Your story & links', icon: UserRound },
  { id: 'skills', label: 'Expertise', description: 'Skills & strengths', icon: Code2 },
  { id: 'projects', label: 'Projects', description: 'Your selected work', icon: Layers3 },
  { id: 'style', label: 'Appearance', description: 'Colour & 3D scene', icon: Palette },
];

function readSavedPortfolio(): PortfolioData {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return defaultPortfolio;
    const parsed = JSON.parse(saved) as Partial<PortfolioData>;
    return {
      ...defaultPortfolio,
      ...parsed,
      skills: Array.isArray(parsed.skills) ? parsed.skills : defaultPortfolio.skills,
      projects: Array.isArray(parsed.projects) ? parsed.projects : defaultPortfolio.projects,
    };
  } catch {
    return defaultPortfolio;
  }
}

export default function App() {
  const [data, setData] = useState<PortfolioData>(readSavedPortfolio);
  const [activeTab, setActiveTab] = useState<EditorTab>('profile');
  const [notice, setNotice] = useState('');
  const [showHelp, setShowHelp] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // The editor remains usable when browser storage is unavailable.
    }
  }, [data]);

  const currentTabIndex = useMemo(() => tabs.findIndex((tab) => tab.id === activeTab), [activeTab]);

  const updateData = (patch: Partial<PortfolioData>) => {
    setData((current) => ({ ...current, ...patch }));
  };

  const exportHtml = () => {
    downloadFile(`${(data.name || 'my').trim().toLowerCase().replace(/[^a-z0-9]+/g, '-')}-portfolio.html`, createPortfolioHtml(data), 'text/html;charset=utf-8');
    setNotice('Portfolio HTML exported');
  };

  const exportJson = () => {
    downloadFile('portfolio-content.json', JSON.stringify(data, null, 2), 'application/json;charset=utf-8');
    setNotice('Portfolio data exported');
  };

  const resetDemo = () => {
    setData(defaultPortfolio);
    setActiveTab('profile');
    setNotice('Demo content restored');
  };

  const goToNextTab = () => {
    const next = tabs[(currentTabIndex + 1) % tabs.length];
    setActiveTab(next.id);
  };

  return (
    <main className="app-shell">
      <header className="app-header">
        <a className="brand-lockup" href="#home" onClick={(event) => event.preventDefault()} aria-label="Orbit home">
          <span className="brand-mark"><span /><span /><span /></span>
          <span className="brand-name">orbit<span>®</span><small>PORTFOLIO STUDIO</small></span>
        </a>
        <div className="header-center"><span className="header-project-dot" /> UNTITLED PORTFOLIO <span className="header-slash">/</span> <span className="header-muted">WORKSPACE</span></div>
        <div className="header-actions">
          <button className="help-button" onClick={() => setShowHelp((value) => !value)} aria-label="How it works"><CircleHelp size={16} /></button>
          <button className="reset-button" onClick={resetDemo}><RotateCcw size={13} /> RESET DEMO</button>
          <button className="export-json-button" onClick={exportJson}><FileJson size={14} /> JSON</button>
          <button className="export-button" onClick={exportHtml}><ArrowDownToLine size={15} /> EXPORT SITE</button>
        </div>
      </header>

      {showHelp && <div className="help-popover"><b>A portfolio in four steps</b><p>Edit your profile, add your best work, choose your visual style, then export your portfolio as an HTML file.</p><button onClick={() => setShowHelp(false)}>GOT IT</button></div>}

      <div className="workspace">
        <aside className="sidebar">
          <div className="sidebar-top"><span className="eyebrow">WORKSPACE</span><span className="sidebar-status"><i /> DRAFT</span></div>
          <div className="sidebar-section-label">BUILD YOUR PORTFOLIO</div>
          <nav className="editor-nav" aria-label="Portfolio editor sections">
            {tabs.map(({ id, label, description, icon: Icon }, index) => (
              <button className={activeTab === id ? 'nav-item active' : 'nav-item'} key={id} onClick={() => setActiveTab(id)}>
                <span className="nav-icon"><Icon size={17} strokeWidth={1.7} /></span>
                <span className="nav-copy"><b>{label}</b><small>{description}</small></span>
                <span className="nav-number">0{index + 1}</span>
                {activeTab === id && <span className="nav-active-line" />}
              </button>
            ))}
          </nav>
          <div className="sidebar-bottom">
            <div className="progress-card"><div className="progress-top"><span>YOUR PROGRESS</span><b>{Math.round(((currentTabIndex + 1) / tabs.length) * 100)}%</b></div><div className="progress-track"><span style={{ width: `${((currentTabIndex + 1) / tabs.length) * 100}%` }} /></div><small>Keep going — it’s coming together.</small></div>
            <div className="sidebar-version"><span className="version-mark">O</span><span>ORBIT STUDIO<small>BUILD 1.0.0 · BETA</small></span></div>
          </div>
        </aside>

        <div className="editor-column">
          <EditorPanel activeTab={activeTab} data={data} onChange={updateData} />
          <div className="editor-navigation"><span>STEP 0{currentTabIndex + 1} <i>OF 04</i></span><button onClick={goToNextTab}>NEXT STEP <ChevronRight size={15} /></button></div>
        </div>

        <div className="preview-column">
          <PortfolioPreview data={data} />
        </div>
      </div>

      {notice && <div className="toast" role="status"><Check size={15} /> {notice}<button onClick={() => setNotice('')} aria-label="Dismiss notification">×</button></div>}
      <footer className="global-footer"><span>ORBIT STUDIO <i>·</i> MAKE YOUR WORK IMPOSSIBLE TO IGNORE.</span><span><Eye size={12} /> LIVE PREVIEW <i>·</i> <WandSparkles size={12} /> AUTO-SAVED</span></footer>
    </main>
  );
}
