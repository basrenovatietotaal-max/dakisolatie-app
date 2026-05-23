// Simple SVG icons + roof illustrations. Custom-drawn but kept abstract/geometric.
// All inherit currentColor.

const Icon = ({ name, size = 22, stroke = 1.7, ...rest }) => {
  const props = {
    width: size, height: size, viewBox: '0 0 24 24',
    fill: 'none', stroke: 'currentColor',
    strokeWidth: stroke, strokeLinecap: 'round', strokeLinejoin: 'round',
    ...rest,
  };
  const paths = {
    arrow_right: <><path d="M5 12h14"/><path d="M13 6l6 6-6 6"/></>,
    arrow_left: <><path d="M19 12H5"/><path d="M11 6l-6 6 6 6"/></>,
    check: <path d="M5 12.5l4.5 4.5L19 7.5"/>,
    plus: <><path d="M12 5v14"/><path d="M5 12h14"/></>,
    minus: <path d="M5 12h14"/>,
    download: <><path d="M12 4v12"/><path d="M7 11l5 5 5-5"/><path d="M5 20h14"/></>,
    share: <><circle cx="6" cy="12" r="2.4"/><circle cx="18" cy="6" r="2.4"/><circle cx="18" cy="18" r="2.4"/><path d="M8.2 11l7.6-4M8.2 13l7.6 4"/></>,
    whatsapp: <><path d="M3.5 20.5l1.4-4a8 8 0 1 1 3.6 3.5l-5 .5z"/><path d="M9 9.5c.5 2.5 2.5 4.5 5 5l1.5-1.2L18 14.5l-.5 2.2a1.6 1.6 0 0 1-1.8 1.2c-3.5-.5-7-4-7.5-7.5a1.6 1.6 0 0 1 1.2-1.8L11.5 8 13 10.5z"/></>,
    phone: <path d="M6.5 3.5h2.7l1.4 4-1.8 1.5a12 12 0 0 0 6.2 6.2l1.5-1.8 4 1.4v2.7a1.7 1.7 0 0 1-1.9 1.7C12 19 5 12 4.8 5.4a1.7 1.7 0 0 1 1.7-1.9z"/>,
    mail: <><rect x="3.5" y="5.5" width="17" height="13" rx="2"/><path d="M4 7l8 6 8-6"/></>,
    info: <><circle cx="12" cy="12" r="9"/><path d="M12 8.5v0"/><path d="M11 12h1v5"/></>,
    warning: <><path d="M12 4l9 16H3z"/><path d="M12 10v4"/><path d="M12 17v.5"/></>,
    play: <path d="M8 5l11 7-11 7z" fill="currentColor"/>,
    menu: <><path d="M4 7h16"/><path d="M4 12h16"/><path d="M4 17h16"/></>,
    close: <><path d="M6 6l12 12"/><path d="M6 18L18 6"/></>,
    leaf: <><path d="M4 20c0-8 6-14 16-14 0 10-6 16-14 14"/><path d="M4 20c4-4 8-7 12-9"/></>,
    home: <><path d="M4 11l8-7 8 7"/><path d="M6 10v10h12V10"/></>,
    sun: <><circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.5 5.5l1.5 1.5M17 17l1.5 1.5M17 7l1.5-1.5M5.5 18.5L7 17"/></>,
    spark: <><path d="M12 4v4M12 16v4M4 12h4M16 12h4M6 6l2.5 2.5M15.5 15.5L18 18M18 6l-2.5 2.5M8.5 15.5L6 18"/></>,
    cart: <><circle cx="9" cy="20" r="1.4"/><circle cx="17" cy="20" r="1.4"/><path d="M3 4h2l2.4 11h11l1.6-7H6"/></>,
    pdf: <><rect x="5" y="3" width="13" height="18" rx="2"/><path d="M9 13h6M9 16h4"/></>,
    target: <><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none"/></>,
    sparkle: <><path d="M12 3l1.8 5.4L19 10l-5.2 1.6L12 17l-1.8-5.4L5 10l5.2-1.6z"/></>,
    ruler: <><path d="M3 14l11-11 7 7L10 21z"/><path d="M7 13l1 1M9 11l2 2M11 9l1 1M13 7l2 2"/></>,
    list: <><path d="M9 6h11M9 12h11M9 18h11"/><circle cx="5" cy="6" r="1.2"/><circle cx="5" cy="12" r="1.2"/><circle cx="5" cy="18" r="1.2"/></>,
    chevron_right: <path d="M9 6l6 6-6 6"/>,
    chevron_left: <path d="M15 6l-6 6 6 6"/>,
    chevron_down: <path d="M6 9l6 6 6-6"/>,
    truck: <><path d="M2 7h12v9H2z"/><path d="M14 10h4l3 3v3h-7"/><circle cx="6" cy="18" r="1.5"/><circle cx="17" cy="18" r="1.5"/></>,
    helmet: <><path d="M4 16h16v2H4z"/><path d="M5 16a7 7 0 0 1 14 0"/><path d="M12 8v-2"/></>,
    droplet: <path d="M12 3s-7 7-7 12a7 7 0 0 0 14 0c0-5-7-12-7-12z"/>,
  };
  return <svg {...props}>{paths[name] || null}</svg>;
};

// Roof type illustrations
const RoofIllustration = ({ type, accent = 'var(--brand-orange)' }) => {
  const stroke = 'currentColor';
  if (type === 'hellend') {
    return (
      <svg viewBox="0 0 160 110" width="100%" height="100%" fill="none">
        <path d="M14 90 L80 22 L146 90" stroke={stroke} strokeWidth="3" strokeLinejoin="round" />
        <path d="M30 78 L80 36 L130 78" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.5" />
        <path d="M44 70 L80 44" stroke={accent} strokeWidth="2.5" />
        <path d="M22 90 L138 90" stroke={stroke} strokeWidth="2"/>
        <path d="M52 64 L74 50" stroke={accent} strokeWidth="2" strokeOpacity="0.4" />
        <circle cx="124" cy="36" r="6" fill={accent} fillOpacity="0.18" stroke={accent} strokeWidth="1.5"/>
      </svg>
    );
  }
  if (type === 'plat') {
    return (
      <svg viewBox="0 0 160 110" width="100%" height="100%" fill="none">
        <rect x="20" y="32" width="120" height="14" stroke={stroke} strokeWidth="3" rx="3"/>
        <path d="M20 46 L20 90 L140 90 L140 46" stroke={stroke} strokeWidth="3" />
        <line x1="36" y1="55" x2="36" y2="86" stroke="currentColor" strokeOpacity="0.3" strokeWidth="1.4"/>
        <line x1="80" y1="55" x2="80" y2="86" stroke="currentColor" strokeOpacity="0.3" strokeWidth="1.4"/>
        <line x1="124" y1="55" x2="124" y2="86" stroke="currentColor" strokeOpacity="0.3" strokeWidth="1.4"/>
        <rect x="32" y="60" width="20" height="20" fill={accent} fillOpacity="0.18" stroke={accent} strokeWidth="1.5" rx="3"/>
      </svg>
    );
  }
  if (type === 'kapel') {
    return (
      <svg viewBox="0 0 160 110" width="100%" height="100%" fill="none">
        <path d="M10 90 L80 24 L150 90" stroke={stroke} strokeWidth="2.5" strokeOpacity="0.4" strokeLinejoin="round"/>
        <rect x="50" y="48" width="60" height="42" stroke={stroke} strokeWidth="3"/>
        <path d="M44 48 L80 24 L116 48" stroke={stroke} strokeWidth="3" strokeLinejoin="round"/>
        <rect x="62" y="60" width="36" height="24" fill={accent} fillOpacity="0.18" stroke={accent} strokeWidth="1.5" rx="2"/>
        <line x1="80" y1="60" x2="80" y2="84" stroke={accent} strokeOpacity="0.7" strokeWidth="1.5"/>
      </svg>
    );
  }
  if (type === 'knieschot') {
    return (
      <svg viewBox="0 0 160 110" width="100%" height="100%" fill="none">
        <path d="M10 90 L80 24 L150 90" stroke={stroke} strokeWidth="2.5" strokeOpacity="0.4" strokeLinejoin="round"/>
        <path d="M30 90 L30 70 L60 50" stroke={stroke} strokeWidth="3" strokeLinejoin="round"/>
        <path d="M130 90 L130 70 L100 50" stroke={stroke} strokeWidth="3" strokeLinejoin="round"/>
        <rect x="30" y="60" width="14" height="30" fill={accent} fillOpacity="0.18" stroke={accent} strokeWidth="1.5"/>
        <path d="M30 90 L130 90" stroke={stroke} strokeWidth="2"/>
      </svg>
    );
  }
  return null;
};

// Diagrams for the steps. Abstract but representative.
const StepDiagram = ({ stepKey }) => {
  const stroke = 'currentColor';
  const accent = 'var(--brand-orange)';
  const moss = 'var(--moss)';
  const blue = 'var(--brand-blue)';

  switch (stepKey) {
    case 'inspect':
      return (
        <svg viewBox="0 0 320 200" width="100%" height="100%" fill="none">
          <path d="M20 170 L160 50 L300 170" stroke={stroke} strokeWidth="3" strokeLinejoin="round"/>
          <line x1="40" y1="160" x2="280" y2="160" stroke={stroke} strokeWidth="2"/>
          <g transform="translate(180 100)">
            <circle r="22" stroke={accent} strokeWidth="2.5" fill="none"/>
            <path d="M-8 0a8 8 0 0 0 16 0a8 8 0 0 0 -16 0" stroke={accent} strokeWidth="2" fill="none"/>
            <line x1="15" y1="15" x2="32" y2="32" stroke={accent} strokeWidth="3"/>
          </g>
          <g opacity="0.35">
            <circle cx="90" cy="130" r="3" fill={accent}/>
            <circle cx="120" cy="100" r="3" fill={accent}/>
            <circle cx="240" cy="120" r="3" fill={accent}/>
          </g>
        </svg>
      );
    case 'ventilation':
      return (
        <svg viewBox="0 0 320 200" width="100%" height="100%" fill="none">
          <path d="M20 170 L160 40 L300 170" stroke={stroke} strokeWidth="3"/>
          <path d="M40 158 L160 56 L280 158" stroke={stroke} strokeOpacity="0.45" strokeWidth="2"/>
          <path d="M50 150 L160 70 L270 150" stroke={moss} strokeWidth="2"/>
          <text x="160" y="105" fontFamily="JetBrains Mono, monospace" fontSize="11" fill={moss} textAnchor="middle" letterSpacing="2">≥ 30 MM SPOUW</text>
          <g stroke={blue} strokeWidth="1.5">
            <path d="M70 130 q10 -6 20 0" />
            <path d="M100 116 q10 -6 20 0" />
            <path d="M200 116 q10 -6 20 0" />
            <path d="M230 130 q10 -6 20 0" />
          </g>
        </svg>
      );
    case 'foil':
      return (
        <svg viewBox="0 0 320 200" width="100%" height="100%" fill="none">
          <path d="M20 170 L160 40 L300 170" stroke={stroke} strokeWidth="3"/>
          <path d="M40 150 L160 64 L280 150" stroke={blue} strokeWidth="2.5" strokeDasharray="6 4"/>
          <rect x="60" y="110" width="40" height="32" fill={moss} fillOpacity="0.3" stroke={moss}/>
          <rect x="105" y="110" width="40" height="32" fill={moss} fillOpacity="0.3" stroke={moss}/>
          <rect x="150" y="110" width="40" height="32" fill={moss} fillOpacity="0.3" stroke={moss}/>
          <rect x="195" y="110" width="40" height="32" fill={moss} fillOpacity="0.3" stroke={moss}/>
          <text x="160" y="186" fontFamily="JetBrains Mono, monospace" fontSize="10" fill={blue} textAnchor="middle">DAMPREMMER · LUCHTDICHT</text>
        </svg>
      );
    case 'first-layer':
      return (
        <svg viewBox="0 0 320 200" width="100%" height="100%" fill="none">
          <path d="M20 170 L160 50 L300 170" stroke={stroke} strokeWidth="3"/>
          <g>
            <line x1="80" y1="130" x2="100" y2="80" stroke={stroke} strokeWidth="2.5"/>
            <line x1="130" y1="100" x2="148" y2="60" stroke={stroke} strokeWidth="2.5"/>
            <line x1="200" y1="100" x2="172" y2="60" stroke={stroke} strokeWidth="2.5"/>
            <line x1="240" y1="130" x2="220" y2="80" stroke={stroke} strokeWidth="2.5"/>
          </g>
          <rect x="102" y="92" width="24" height="34" fill={accent} fillOpacity="0.3" stroke={accent} strokeWidth="1.6" rx="2"/>
          <rect x="150" y="74" width="22" height="32" fill={accent} fillOpacity="0.3" stroke={accent} strokeWidth="1.6" rx="2"/>
          <rect x="174" y="74" width="22" height="32" fill={accent} fillOpacity="0.3" stroke={accent} strokeWidth="1.6" rx="2"/>
          <rect x="200" y="92" width="20" height="34" fill={accent} fillOpacity="0.3" stroke={accent} strokeWidth="1.6" rx="2"/>
          <text x="60" y="156" fontFamily="JetBrains Mono, monospace" fontSize="10" fill={accent}>LAAG 1</text>
        </svg>
      );
    case 'second-layer':
      return (
        <svg viewBox="0 0 320 200" width="100%" height="100%" fill="none">
          <path d="M20 170 L160 50 L300 170" stroke={stroke} strokeWidth="3"/>
          <g opacity="0.45">
            <line x1="80" y1="130" x2="100" y2="80" stroke={stroke} strokeWidth="2"/>
            <line x1="130" y1="100" x2="148" y2="60" stroke={stroke} strokeWidth="2"/>
            <line x1="200" y1="100" x2="172" y2="60" stroke={stroke} strokeWidth="2"/>
            <line x1="240" y1="130" x2="220" y2="80" stroke={stroke} strokeWidth="2"/>
          </g>
          <g>
            <rect x="60" y="124" width="200" height="14" fill={moss} fillOpacity="0.35" stroke={moss} strokeWidth="1.6" rx="2"/>
            <rect x="60" y="142" width="200" height="14" fill={moss} fillOpacity="0.35" stroke={moss} strokeWidth="1.6" rx="2"/>
          </g>
          <text x="60" y="174" fontFamily="JetBrains Mono, monospace" fontSize="10" fill={moss}>LAAG 2 · DWARS</text>
        </svg>
      );
    case 'seams':
      return (
        <svg viewBox="0 0 320 200" width="100%" height="100%" fill="none">
          <rect x="40" y="60" width="240" height="80" fill={accent} fillOpacity="0.18" stroke={accent} strokeWidth="2" rx="3"/>
          <line x1="120" y1="60" x2="120" y2="140" stroke="currentColor" strokeOpacity="0.5" strokeWidth="1.5"/>
          <line x1="200" y1="60" x2="200" y2="140" stroke="currentColor" strokeOpacity="0.5" strokeWidth="1.5"/>
          <g transform="translate(118 100)">
            <circle r="14" stroke={blue} strokeWidth="2" fill="none"/>
            <path d="M-5 0h10" stroke={blue} strokeWidth="2"/>
            <path d="M0 -5v10" stroke={blue} strokeWidth="2"/>
          </g>
        </svg>
      );
    case 'finishing':
      return (
        <svg viewBox="0 0 320 200" width="100%" height="100%" fill="none">
          <path d="M20 170 L160 50 L300 170" stroke={stroke} strokeWidth="3"/>
          <rect x="60" y="100" width="200" height="50" fill={stroke} fillOpacity="0.08" stroke={stroke} strokeWidth="2" rx="3"/>
          <g fill={accent}>
            <circle cx="80" cy="110" r="2.5"/><circle cx="110" cy="110" r="2.5"/><circle cx="140" cy="110" r="2.5"/>
            <circle cx="170" cy="110" r="2.5"/><circle cx="200" cy="110" r="2.5"/><circle cx="230" cy="110" r="2.5"/>
            <circle cx="80" cy="140" r="2.5"/><circle cx="110" cy="140" r="2.5"/><circle cx="140" cy="140" r="2.5"/>
            <circle cx="170" cy="140" r="2.5"/><circle cx="200" cy="140" r="2.5"/><circle cx="230" cy="140" r="2.5"/>
          </g>
        </svg>
      );
    case 'final':
      return (
        <svg viewBox="0 0 320 200" width="100%" height="100%" fill="none">
          <path d="M20 170 L160 50 L300 170" stroke={stroke} strokeWidth="3"/>
          <rect x="60" y="110" width="200" height="50" fill={moss} fillOpacity="0.3" stroke={moss} strokeWidth="2" rx="3"/>
          <g transform="translate(160 134)">
            <circle r="22" fill={moss}/>
            <path d="M-7 0l5 5l10-10" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
          </g>
        </svg>
      );
    case 'starter':
      return (
        <svg viewBox="0 0 320 200" width="100%" height="100%" fill="none">
          <path d="M20 170 L160 50 L300 170" stroke={stroke} strokeWidth="3"/>
          <rect x="40" y="158" width="240" height="10" fill={accent} fillOpacity="0.5" stroke={accent} strokeWidth="2" rx="2"/>
          <line x1="40" y1="172" x2="280" y2="172" stroke={stroke} strokeDasharray="4 4"/>
          <text x="160" y="190" fontFamily="JetBrains Mono, monospace" fontSize="10" fill={accent} textAnchor="middle">STARTPROFIEL · WATERPAS</text>
        </svg>
      );
    case 'first-panel':
      return (
        <svg viewBox="0 0 320 200" width="100%" height="100%" fill="none">
          <path d="M20 170 L160 50 L300 170" stroke={stroke} strokeWidth="3"/>
          <rect x="40" y="158" width="240" height="10" fill={accent} fillOpacity="0.5" stroke={accent} strokeWidth="2" rx="2"/>
          <rect x="50" y="120" width="60" height="40" fill={accent} fillOpacity="0.25" stroke={accent} strokeWidth="2" rx="2"/>
          <line x1="44" y1="100" x2="44" y2="170" stroke={blue} strokeDasharray="3 3"/>
          <text x="20" y="100" fontFamily="JetBrains Mono, monospace" fontSize="9" fill={blue}>8 MM</text>
        </svg>
      );
    case 'tg':
      return (
        <svg viewBox="0 0 320 200" width="100%" height="100%" fill="none">
          <path d="M20 170 L160 50 L300 170" stroke={stroke} strokeWidth="3"/>
          <g>
            <rect x="50" y="120" width="60" height="40" fill={accent} fillOpacity="0.25" stroke={accent} strokeWidth="2" rx="2"/>
            <rect x="112" y="120" width="60" height="40" fill={accent} fillOpacity="0.35" stroke={accent} strokeWidth="2" rx="2"/>
            <rect x="174" y="120" width="60" height="40" fill={accent} fillOpacity="0.45" stroke={accent} strokeWidth="2" rx="2"/>
          </g>
          <path d="M110 130 l4 -4 l0 8 l-4 -4" fill={accent}/>
          <path d="M172 130 l4 -4 l0 8 l-4 -4" fill={accent}/>
          <text x="160" y="110" fontFamily="JetBrains Mono, monospace" fontSize="10" fill={accent} textAnchor="middle">TONG &amp; GROEF</text>
        </svg>
      );
    case 'edges':
      return (
        <svg viewBox="0 0 320 200" width="100%" height="100%" fill="none">
          <rect x="40" y="60" width="240" height="80" fill={accent} fillOpacity="0.18" stroke={accent} strokeWidth="2" rx="3"/>
          <rect x="40" y="58" width="240" height="6" fill={moss} fillOpacity="0.6"/>
          <rect x="40" y="136" width="240" height="6" fill={moss} fillOpacity="0.6"/>
          <text x="160" y="100" fontFamily="JetBrains Mono, monospace" fontSize="10" fill={moss} textAnchor="middle">DAMPOPEN TAPE OP NADEN</text>
        </svg>
      );
    default: return null;
  }
};

const ToolIcon = ({ name, size = 32 }) => {
  const props = { width: size, height: size, viewBox: '0 0 32 32', fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round' };
  switch (name) {
    case 'tape':   return <svg {...props}><circle cx="11" cy="14" r="6"/><path d="M11 8h12v12H17"/><circle cx="11" cy="14" r="2"/></svg>;
    case 'knife':  return <svg {...props}><path d="M3 25l9-13l8 4l-13 11z"/><path d="M20 16l5-2v-3l3-3l-3-1l-5 5"/></svg>;
    case 'mask':   return <svg {...props}><path d="M3 12h26v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4z"/><circle cx="11" cy="18" r="2"/><circle cx="21" cy="18" r="2"/><path d="M3 12l3-4h20l3 4"/></svg>;
    case 'gloves': return <svg {...props}><path d="M9 26V12a3 3 0 0 1 6 0v6"/><path d="M15 18v-4a3 3 0 0 1 6 0v8"/><path d="M21 22v-4a3 3 0 0 1 6 0v8"/><path d="M27 26v-2a3 3 0 0 1 -6 0v4h-12v-2"/></svg>;
    case 'clamps': return <svg {...props}><rect x="5" y="6" width="22" height="4" rx="1"/><path d="M9 10v16"/><path d="M23 10v8a4 4 0 0 1-4 4h-2"/><circle cx="9" cy="26" r="2"/></svg>;
    case 'ladder': return <svg {...props}><line x1="9" y1="4" x2="9" y2="28"/><line x1="23" y1="4" x2="23" y2="28"/><line x1="9" y1="9" x2="23" y2="9"/><line x1="9" y1="14" x2="23" y2="14"/><line x1="9" y1="19" x2="23" y2="19"/><line x1="9" y1="24" x2="23" y2="24"/></svg>;
    case 'foil':   return <svg {...props}><rect x="4" y="6" width="24" height="20" rx="2"/><path d="M4 12c4 0 4 4 8 4s4-4 8-4 4 4 8 4"/><path d="M4 20c4 0 4-4 8-4s4 4 8 4 4-4 8-4"/></svg>;
    default: return null;
  }
};

Object.assign(window, { Icon, RoofIllustration, StepDiagram, ToolIcon });
