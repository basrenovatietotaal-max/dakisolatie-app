// Main App for Renovatie Totaal DIY Dakisolatie

// Tweaks defaults — wrapped in EDITMODE markers
const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "palette": "warm",
  "typography": "newsreader",
  "radius": "organic"
}/*EDITMODE-END*/;

// Palette presets
const PALETTES = {
  warm: {
    '--bg-deep': '#1C1812',
    '--bg-surface': '#2A241B',
    '--bg-surface-2': '#36301F',
    '--bg-cream': '#F4EBD4',
    '--bg-cream-2': '#EADEC0',
    '--bg-paper': '#FBF6E9',
    '--ink': '#2A241B',
    '--ink-soft': '#5A4F3B',
    '--ink-mute': '#8A7E66',
    '--ink-cream': '#F4EBD4',
    '--ink-cream-mute': '#BFB39A',
    '--moss': '#7A8B5A',
    '--moss-light': '#B4C28E',
    '--moss-deep': '#4F5E3F',
  },
  cool: {
    '--bg-deep': '#171A1C',
    '--bg-surface': '#21262A',
    '--bg-surface-2': '#2D343A',
    '--bg-cream': '#ECEFE9',
    '--bg-cream-2': '#D9DFD7',
    '--bg-paper': '#F4F6F2',
    '--ink': '#212528',
    '--ink-soft': '#4A5258',
    '--ink-mute': '#7B848A',
    '--ink-cream': '#ECEFE9',
    '--ink-cream-mute': '#A8B0AB',
    '--moss': '#5E8A6E',
    '--moss-light': '#9DBAA8',
    '--moss-deep': '#3A5544',
  },
  neutral: {
    '--bg-deep': '#1A1817',
    '--bg-surface': '#26221F',
    '--bg-surface-2': '#332E2A',
    '--bg-cream': '#EEE7DC',
    '--bg-cream-2': '#DCD2C2',
    '--bg-paper': '#F7F2E9',
    '--ink': '#26221F',
    '--ink-soft': '#544B43',
    '--ink-mute': '#867D72',
    '--ink-cream': '#EEE7DC',
    '--ink-cream-mute': '#B3AAA0',
    '--moss': '#7E8268',
    '--moss-light': '#B7BBA1',
    '--moss-deep': '#525548',
  },
};

const TYPOGRAPHY = {
  newsreader: { display: "'Newsreader', Georgia, serif", body: "'Manrope', system-ui, sans-serif" },
  fraunces: { display: "'Instrument Serif', Georgia, serif", body: "'DM Sans', system-ui, sans-serif" },
  geometric: { display: "'Bricolage Grotesque', system-ui, sans-serif", body: "'Plus Jakarta Sans', system-ui, sans-serif" },
};

const RADII = {
  organic: { xs: '8px',  sm: '14px', md: '22px', lg: '32px', xl: '44px' },
  medium:  { xs: '6px',  sm: '10px', md: '14px', lg: '20px', xl: '28px' },
  strak:   { xs: '2px',  sm: '4px',  md: '6px',  lg: '10px', xl: '14px' },
};

function applyTweaks(tw) {
  const r = document.documentElement;
  const p = PALETTES[tw.palette] || PALETTES.warm;
  Object.entries(p).forEach(([k, v]) => r.style.setProperty(k, v));
  const ty = TYPOGRAPHY[tw.typography] || TYPOGRAPHY.newsreader;
  r.style.setProperty('--font-display', ty.display);
  r.style.setProperty('--font-body', ty.body);
  const ra = RADII[tw.radius] || RADII.organic;
  r.style.setProperty('--r-xs', ra.xs);
  r.style.setProperty('--r-sm', ra.sm);
  r.style.setProperty('--r-md', ra.md);
  r.style.setProperty('--r-lg', ra.lg);
  r.style.setProperty('--r-xl', ra.xl);
}

const TweaksUI = () => {
  const [tweaks, setTweak] = useTweaks(TWEAK_DEFAULTS);
  React.useEffect(() => { applyTweaks(tweaks); }, [tweaks]);
  return (
    <TweaksPanel title="Tweaks">
      <TweakSection label="Kleurpalet" />
      <TweakRadio
        label="Tint"
        value={tweaks.palette}
        onChange={v => setTweak('palette', v)}
        options={[
          { value: 'warm', label: 'Warm' },
          { value: 'cool', label: 'Koel' },
          { value: 'neutral', label: 'Neutraal' },
        ]}
      />
      <TweakSection label="Typografie" />
      <TweakRadio
        label="Stijl"
        value={tweaks.typography}
        onChange={v => setTweak('typography', v)}
        options={[
          { value: 'newsreader', label: 'Newsreader' },
          { value: 'fraunces', label: 'Instrument' },
          { value: 'geometric', label: 'Bricolage' },
        ]}
      />
      <TweakSection label="Hoekradius" />
      <TweakRadio
        label="Vorm"
        value={tweaks.radius}
        onChange={v => setTweak('radius', v)}
        options={[
          { value: 'organic', label: 'Organisch' },
          { value: 'medium', label: 'Medium' },
          { value: 'strak', label: 'Strak' },
        ]}
      />
    </TweaksPanel>
  );
};

// --- Main app ---
const App = () => {
  const [lang, setLang] = React.useState('nl');
  const [screen, setScreenInner] = React.useState('start');
  const [state, setState] = React.useState({
    roofType: 'hellend',
    materialId: 'isovlas',
    dim: { width: 6, length: 4, layers: 2, thickIdx: 2 },
    toolsChecked: { tape: true, knife: true, mask: false, gloves: true, clamps: false, ladder: true, foil: false },
    currentStep: 0,
    stepsCompleted: [],
  });

  const setScreen = (s) => {
    setScreenInner(s);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const t = useT(lang);

  const screens = {
    start:      <StartScreen state={state} setState={setState} setScreen={setScreen} t={t} lang={lang}/>,
    material:   <MaterialScreen state={state} setState={setState} setScreen={setScreen} t={t} lang={lang}/>,
    dimensions: <DimensionsScreen state={state} setState={setState} setScreen={setScreen} t={t} lang={lang}/>,
    tools:      <ToolsScreen state={state} setState={setState} setScreen={setScreen} t={t} lang={lang}/>,
    steps:      <StepsScreen state={state} setState={setState} setScreen={setScreen} t={t} lang={lang}/>,
    shop:       <ShopScreen state={state} setState={setState} setScreen={setScreen} t={t} lang={lang}/>,
    info:       <InfoScreen setScreen={setScreen} t={t} lang={lang}/>,
    contact:    <ContactScreen setScreen={setScreen} t={t} lang={lang}/>,
  };

  return (
    <>
      <TopNav screen={screen} setScreen={setScreen} lang={lang} setLang={setLang} t={t}/>
      <ProgressRail screen={screen}/>
      {screens[screen] || screens.start}
      {screen !== 'contact' && <HelpBar t={t} setScreen={setScreen}/>}
      <TweaksUI/>
    </>
  );
};

ReactDOM.createRoot(document.getElementById('root')).render(<App/>);
