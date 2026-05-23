// Shared UI primitives for the Renovatie Totaal DIY app.
// Uses globals: Icon (from icons.jsx), TRANSLATIONS (from data.jsx)

const useT = (lang) => {
  const t = TRANSLATIONS[lang] || TRANSLATIONS.nl;
  return (key, vars = {}) => {
    let v = key.split('.').reduce((o, k) => (o ? o[k] : undefined), t);
    if (typeof v !== 'string') return v ?? key;
    Object.entries(vars).forEach(([k, val]) => { v = v.replace(`{${k}}`, val); });
    return v;
  };
};

const NAV_ITEMS = [
  { id: 'start', tKey: 'navStart' },
  { id: 'material', tKey: 'navMateriaal' },
  { id: 'dimensions', tKey: 'navAfmetingen' },
  { id: 'tools', tKey: 'navGereedschap' },
  { id: 'steps', tKey: 'navStappen' },
  { id: 'shop', tKey: 'navMateriaallijst' },
  { id: 'info', tKey: 'navInfo' },
  { id: 'contact', tKey: 'navContact' },
];

const TopNav = ({ screen, setScreen, lang, setLang, t, tweaks }) => {
  return (
    <nav className="topnav" data-screen-label="topnav">
      <div className="brand">
        <span className="brand-logo">
          <img src="assets/logo-rt.png" alt="Renovatie Totaal" />
        </span>
        <span className="brand-tag">{t('tagline')}</span>
      </div>
      <div className="nav-links">
        {NAV_ITEMS.slice(0, 6).map(item => (
          <button
            key={item.id}
            className={`nav-link ${screen === item.id ? 'active' : ''}`}
            onClick={() => setScreen(item.id)}
          >
            {t(item.tKey)}
          </button>
        ))}
      </div>
      <div className="right">
        <button className={`nav-link ${screen === 'info' ? 'active' : ''}`} onClick={() => setScreen('info')}>
          <Icon name="info" size={16}/> {t('navInfo')}
        </button>
        <button className={`nav-link ${screen === 'contact' ? 'active' : ''}`} onClick={() => setScreen('contact')}>
          {t('navContact')}
        </button>
        <div className="lang-toggle">
          <button className={lang === 'nl' ? 'active' : ''} onClick={() => setLang('nl')}>NL</button>
          <button className={lang === 'en' ? 'active' : ''} onClick={() => setLang('en')}>EN</button>
        </div>
      </div>
    </nav>
  );
};

const FLOW = ['start', 'material', 'dimensions', 'tools', 'steps', 'shop'];

const ProgressRail = ({ screen }) => {
  const idx = FLOW.indexOf(screen);
  if (idx < 0) return null;
  return (
    <div className="progress-rail">
      {FLOW.map((s, i) => (
        <div key={s} className={`progress-step ${i < idx ? 'done' : i === idx ? 'active' : ''}`} />
      ))}
    </div>
  );
};

const HelpBar = ({ t, setScreen }) => (
  <div className="help-bar">
    <button className="btn-icon-mini" onClick={() => setScreen('contact')} aria-label="Help">
      <Icon name="phone" size={18}/>
    </button>
    <span>{t('helpBar')}</span>
  </div>
);

const Eyebrow = ({ children, color }) => (
  <span className="eyebrow" style={color ? { color } : undefined}>{children}</span>
);

const FlowBar = ({ onBack, onNext, nextLabel, nextDisabled, t, backLabel }) => (
  <div className="flow-bar">
    <button className="btn btn-ghost" onClick={onBack} disabled={!onBack}>
      <Icon name="arrow_left" size={18}/> {backLabel || t('back')}
    </button>
    <button
      className="btn btn-primary btn-lg"
      onClick={onNext}
      disabled={nextDisabled}
      style={nextDisabled ? { opacity: 0.4, cursor: 'not-allowed' } : undefined}
    >
      {nextLabel || t('next')} <Icon name="arrow_right" size={18}/>
    </button>
  </div>
);

// A small decorative organic blob — used as background flourish.
const Blob = ({ color = 'var(--moss)', size = 240, style }) => (
  <svg
    width={size} height={size} viewBox="0 0 200 200"
    style={{ position: 'absolute', filter: 'blur(40px)', opacity: 0.4, pointerEvents: 'none', ...style }}
    aria-hidden="true"
  >
    <path d="M40,-60C52,-50,62,-40,68,-25C74,-10,75,8,68,22C61,36,46,46,30,55C13,64,-5,73,-22,69C-39,65,-55,48,-63,30C-71,12,-71,-7,-64,-22C-57,-37,-44,-49,-29,-58C-14,-67,2,-74,18,-72C34,-70,28,-70,40,-60Z" transform="translate(100 100)" fill={color}/>
  </svg>
);

// Logo mark only (small, for inline use). The "rt" house monogram.
const LogoMark = ({ size = 40 }) => (
  <span style={{
    display: 'inline-flex', background: 'var(--bg-paper)',
    padding: '4px 6px', borderRadius: 10,
  }}>
    <img src="assets/logo-rt.png" alt="Renovatie Totaal" style={{ height: size, display: 'block' }} />
  </span>
);

Object.assign(window, { useT, TopNav, ProgressRail, HelpBar, Eyebrow, FlowBar, Blob, LogoMark, FLOW, NAV_ITEMS });
