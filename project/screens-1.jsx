// Screens 1-3: Start, Material, Dimensions
// Uses globals: Icon, RoofIllustration, TRANSLATIONS, ROOF_TYPES, MATERIALS, useT, etc.

// ============================================================
// 1) Start screen
// ============================================================
const StartScreen = ({ state, setState, setScreen, t, lang }) => {
  const choose = (id) => {
    setState({ ...state, roofType: id });
    setTimeout(() => setScreen('material'), 220);
  };
  return (
    <div className="page fade-in" data-screen-label="01 Start">
      <Blob color="var(--moss-deep)" size={520} style={{ top: -200, right: -120 }}/>
      <Blob color="var(--brand-orange)" size={400} style={{ bottom: 60, left: -160, opacity: 0.18 }}/>

      <div style={{ display: 'grid', gridTemplateColumns: '1.15fr 0.85fr', gap: 64, alignItems: 'center', position: 'relative', zIndex: 1 }}>
        <div>
          <Eyebrow>{t('startHeroEyebrow')}</Eyebrow>
          <h1 style={{ marginTop: 18, whiteSpace: 'pre-line' }}>{t('startHeroTitle')}</h1>
          <p style={{ marginTop: 22, maxWidth: 560, fontSize: 18, color: 'var(--ink-cream-mute)', lineHeight: 1.55 }}>
            {t('startHeroBody')}
          </p>

          <div style={{ display: 'flex', gap: 14, marginTop: 30 }}>
            <button className="btn btn-primary btn-lg" onClick={() => document.getElementById('roof-choices').scrollIntoView({ behavior: 'smooth', block: 'start' })}>
              {lang === 'nl' ? 'Begin met je dak' : 'Start with your roof'} <Icon name="arrow_right" size={18}/>
            </button>
            <button className="btn btn-ghost btn-lg" onClick={() => setScreen('info')}>
              {lang === 'nl' ? 'Hoe werkt Rc?' : 'How does Rc work?'}
            </button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14, marginTop: 48 }}>
            {[1,2,3].map(i => (
              <div key={i} style={{ borderTop: '1px solid rgba(244,235,212,0.12)', paddingTop: 16 }}>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 22, color: 'var(--ink-cream)', letterSpacing: '-0.01em' }}>
                  {t(`startMetric${i}`)}
                </div>
                <div className="caption" style={{ marginTop: 4 }}>{t(`startMetric${i}Sub`)}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right column — illustration card */}
        <div style={{ position: 'relative' }}>
          <div className="card-cream" style={{ padding: 0, overflow: 'hidden', position: 'relative', aspectRatio: '4 / 5' }}>
            <div className="img-placeholder" style={{ position: 'absolute', inset: 0, borderRadius: 'var(--r-lg)' }}>
              <span className="pill">
                {lang === 'nl' ? 'Foto: vakman bij dakkapel · te plaatsen' : 'Photo: craftsman at dormer · to place'}
              </span>
            </div>

            {/* Floating tag */}
            <div style={{
              position: 'absolute', top: 22, left: 22, right: 22,
              display: 'flex', justifyContent: 'space-between', gap: 12,
            }}>
              <span className="chip chip-cream" style={{ background: 'rgba(251,246,233,0.92)' }}>
                <Icon name="leaf" size={14}/> Bio-based
              </span>
              <span className="chip" style={{ background: 'rgba(251,246,233,0.92)', color: 'var(--ink)' }}>
                {lang === 'nl' ? 'Rc tot 6,3 m²K/W' : 'Rc up to 6.3 m²K/W'}
              </span>
            </div>

            {/* Quote */}
            <div style={{
              position: 'absolute', left: 22, right: 22, bottom: 22,
              background: 'rgba(28,24,18,0.86)', color: 'var(--ink-cream)',
              padding: '20px 22px', borderRadius: 'var(--r-md)',
              backdropFilter: 'blur(8px)',
            }}>
              <p style={{ fontFamily: 'var(--font-display)', fontSize: 19, lineHeight: 1.35, letterSpacing: '-0.01em' }}>
                "{lang === 'nl' ? 'Twee zaterdagen werk, een stiller en warmer huis.' : 'Two Saturdays of work, a quieter and warmer home.'}"
              </p>
              <div style={{ marginTop: 10, fontSize: 13, color: 'var(--ink-cream-mute)' }}>
                — {lang === 'nl' ? 'Marieke, 1932-woning in Utrecht' : 'Marieke, 1932 home in Utrecht'}
              </div>
            </div>
          </div>

          {/* Decorative metric float */}
          <div style={{
            position: 'absolute', bottom: -22, left: -22,
            background: 'var(--bg-surface)', border: '1px solid rgba(244,235,212,0.12)',
            padding: '14px 18px', borderRadius: 'var(--r-md)',
            display: 'flex', alignItems: 'center', gap: 12,
          }}>
            <div style={{
              width: 38, height: 38, borderRadius: '50%',
              background: 'var(--brand-blue)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff'
            }}>
              <Icon name="droplet" size={20}/>
            </div>
            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 18, color: 'var(--ink-cream)' }}>−38% stookkosten</div>
              <div className="caption">{lang === 'nl' ? 'Gemiddeld bij Rc ≥ 4,5' : 'On average at Rc ≥ 4.5'}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Roof type choices */}
      <div id="roof-choices" style={{ marginTop: 96 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'end', marginBottom: 30 }}>
          <div>
            <Eyebrow color="var(--moss-light)">{lang === 'nl' ? 'Stap 1 van 6' : 'Step 1 of 6'}</Eyebrow>
            <h2 style={{ marginTop: 10 }}>{t('startChooseRoof')}</h2>
            <p style={{ marginTop: 10, color: 'var(--ink-cream-mute)', fontSize: 16, maxWidth: 540 }}>
              {t('startChooseRoofSub')}
            </p>
          </div>
        </div>
        <div className="grid-4">
          {ROOF_TYPES.map(r => {
            const meta = t(`roof_${r.id}`);
            const selected = state.roofType === r.id;
            return (
              <button key={r.id} className={`choice ${selected ? 'selected' : ''}`} onClick={() => choose(r.id)} style={{ minHeight: 260 }}>
                <span className="check-dot">
                  {selected && <Icon name="check" size={14} style={{ color: '#fff' }}/>}
                </span>
                <div style={{ height: 110, color: 'var(--moss-light)' }}>
                  <RoofIllustration type={r.id}/>
                </div>
                <div>
                  <h4 style={{ fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: 22, letterSpacing: '-0.01em' }}>{meta.name}</h4>
                  <p className="caption" style={{ marginTop: 6 }}>{meta.sub}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

// ============================================================
// 2) Material screen
// ============================================================
const TagBadge = ({ tag, lang }) => {
  const map = {
    bio:        { nl: 'Bio-based',       en: 'Bio-based',     cls: 'chip' },
    vapor:      { nl: 'Dampopen',        en: 'Vapour-open',   cls: 'chip-blue' },
    fire:       { nl: 'Brandkl. B',      en: 'Fire class B',  cls: 'chip-warn' },
    recycled:   { nl: 'Hergebruikt',     en: 'Recycled',      cls: 'chip-ink' },
    local:      { nl: 'Lokaal NL',       en: 'Local NL',      cls: 'chip-ink' },
    renewable:  { nl: 'Hernieuwbaar',    en: 'Renewable',     cls: 'chip-ink' },
    integrated: { nl: 'Met afwerking',   en: 'With finish',   cls: 'chip-orange' },
  };
  const m = map[tag]; if (!m) return null;
  return <span className={`chip ${m.cls}`}>{lang === 'nl' ? m.nl : m.en}</span>;
};

const MaterialCard = ({ mat, selected, onPick, lang, t }) => {
  // Calculate Rc range for thicknesses
  const rcs = mat.thicknesses.map(mm => +(mm / 1000 / mat.lambda).toFixed(1));
  return (
    <button
      className={`choice ${selected ? 'selected' : ''}`}
      onClick={() => onPick(mat.id)}
      style={{ padding: 0, overflow: 'hidden' }}
    >
      <span className="check-dot" style={{ top: 16, right: 16, zIndex: 2 }}>
        {selected && <Icon name="check" size={14} style={{ color: '#fff' }}/>}
      </span>

      {/* Material visual swatch */}
      <div style={{
        height: 140, position: 'relative', overflow: 'hidden',
        background: `linear-gradient(135deg, ${mat.color}33, ${mat.color}08)`,
      }}>
        {/* Diagonal stripe pattern */}
        <div style={{
          position: 'absolute', inset: 0,
          background: `repeating-linear-gradient(45deg, ${mat.color}22 0 8px, transparent 8px 16px)`,
        }}/>
        {/* Color block representing material */}
        <div style={{
          position: 'absolute', left: 24, bottom: -16, width: 80, height: 80,
          background: mat.color, borderRadius: 8,
          boxShadow: '0 12px 24px rgba(0,0,0,0.3)',
          transform: 'rotate(-6deg)',
        }}/>
        <div style={{
          position: 'absolute', left: 56, bottom: -8, width: 80, height: 80,
          background: mat.color, opacity: 0.6, borderRadius: 8,
          transform: 'rotate(4deg)',
        }}/>
        <div className="pill" style={{
          position: 'absolute', right: 16, top: 16,
          fontSize: 10, fontFamily: 'JetBrains Mono, monospace',
          background: 'rgba(28,24,18,0.7)', color: 'var(--ink-cream)',
        }}>
          λ {mat.lambda.toFixed(3)}
        </div>
      </div>

      <div style={{ padding: 22 }}>
        <h4 style={{ fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: 22, letterSpacing: '-0.01em' }}>
          {lang === 'nl' ? mat.name : mat.nameEn}
        </h4>
        <p className="caption" style={{ marginTop: 8, lineHeight: 1.45 }}>
          {lang === 'nl' ? mat.blurb : mat.blurbEn}
        </p>

        <div className="divider" style={{ margin: '16px 0' }}/>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          <div>
            <div className="footnote">{t('matRcLabel')}</div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 18, color: 'var(--ink-cream)' }}>
              {rcs[0]}–{rcs[rcs.length - 1]}
            </div>
          </div>
          <div>
            <div className="footnote">{t('matThickLabel')}</div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 18, color: 'var(--ink-cream)' }}>
              {mat.thicknesses[0]}–{mat.thicknesses[mat.thicknesses.length - 1]} mm
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 16 }}>
          {mat.tags.slice(0, 3).map(tag => <TagBadge key={tag} tag={tag} lang={lang}/>)}
        </div>

        <div style={{ marginTop: 16, display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
          <div>
            <span style={{ fontFamily: 'var(--font-display)', fontSize: 22, color: 'var(--ink-cream)' }}>
              €{mat.pricePerM2.toFixed(2).replace('.', ',')}
            </span>
            <span className="caption" style={{ marginLeft: 4 }}>/ m²</span>
          </div>
          <span className="caption">{mat.sheetsPerPack} {t('sheets')} / pak</span>
        </div>
      </div>
    </button>
  );
};

const MaterialScreen = ({ state, setState, setScreen, t, lang }) => {
  const onPick = (id) => setState({ ...state, materialId: id });
  const sel = state.materialId;
  const loose = MATERIALS.filter(m => m.category === 'loose');
  const integrated = MATERIALS.filter(m => m.category === 'integrated');
  const meta = t(`roof_${state.roofType}`);

  return (
    <div className="page fade-in" data-screen-label="02 Materiaal">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'end', marginBottom: 30, gap: 24 }}>
        <div>
          <Eyebrow color="var(--moss-light)">{lang === 'nl' ? 'Stap 2 van 6' : 'Step 2 of 6'}</Eyebrow>
          <h2 style={{ marginTop: 10 }}>{t('matTitle')}</h2>
          <p style={{ marginTop: 10, color: 'var(--ink-cream-mute)', fontSize: 16, maxWidth: 640 }}>
            {t('matSub')}
          </p>
        </div>
        <div className="chip chip-cream" style={{ padding: '10px 16px', fontSize: 13 }}>
          {t('yourChoice')}: <strong style={{ marginLeft: 6 }}>{meta?.name}</strong>
        </div>
      </div>

      {/* Loose */}
      <div style={{ marginTop: 24 }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 16, marginBottom: 18 }}>
          <h3>{t('matCatLoose')}</h3>
          <span className="caption">{t('matCatLooseSub')}</span>
        </div>
        <div className="grid-4">
          {loose.map(m => <MaterialCard key={m.id} mat={m} selected={sel === m.id} onPick={onPick} lang={lang} t={t}/>)}
        </div>
      </div>

      {/* Integrated */}
      <div style={{ marginTop: 56 }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 16, marginBottom: 18 }}>
          <h3>{t('matCatIntegrated')}</h3>
          <span className="caption">{t('matCatIntegratedSub')}</span>
        </div>
        <div className="grid-2">
          {integrated.map(m => <MaterialCard key={m.id} mat={m} selected={sel === m.id} onPick={onPick} lang={lang} t={t}/>)}
        </div>
      </div>

      <FlowBar
        onBack={() => setScreen('start')}
        onNext={() => setScreen('dimensions')}
        nextDisabled={!sel}
        t={t}
      />
    </div>
  );
};

// ============================================================
// 3) Dimensions screen
// ============================================================
const DimensionsScreen = ({ state, setState, setScreen, t, lang }) => {
  const mat = MATERIALS.find(m => m.id === state.materialId);
  const [width, setWidth]   = React.useState(state.dim?.width   ?? 6);
  const [length, setLength] = React.useState(state.dim?.length  ?? 4);
  const [layers, setLayers] = React.useState(state.dim?.layers  ?? 2);
  const [thickIdx, setThickIdx] = React.useState(state.dim?.thickIdx ?? Math.floor(mat.thicknesses.length / 2));

  React.useEffect(() => {
    setState({ ...state, dim: { width, length, layers, thickIdx } });
  // eslint-disable-next-line
  }, [width, length, layers, thickIdx]);

  const area = width * length;
  const areaWithWaste = area * 1.10;
  const sheetArea = mat.sheet.w * mat.sheet.h;
  const sheetsNeeded = Math.ceil(areaWithWaste * layers / sheetArea);
  const packs = Math.ceil(sheetsNeeded / mat.sheetsPerPack);
  const thickMm = mat.thicknesses[thickIdx];
  const rcPerLayer = thickMm / 1000 / mat.lambda;
  const rcTotal = +(rcPerLayer * layers).toFixed(2);
  const compliant = rcTotal >= 4.5;
  const totalPrice = mat.pricePerM2 * areaWithWaste * layers;
  const isdeSubsidy = rcPerLayer >= 3.5 ? Math.round(area * 4) * layers : 0;

  return (
    <div className="page fade-in" data-screen-label="03 Afmetingen">
      <div style={{ marginBottom: 30 }}>
        <Eyebrow color="var(--moss-light)">{lang === 'nl' ? 'Stap 3 van 6' : 'Step 3 of 6'}</Eyebrow>
        <h2 style={{ marginTop: 10 }}>{t('dimTitle')}</h2>
        <p style={{ marginTop: 10, color: 'var(--ink-cream-mute)', fontSize: 16, maxWidth: 640 }}>
          {t('dimSub')}
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28, alignItems: 'start' }}>
        {/* Inputs side */}
        <div className="card-dark" style={{ padding: 32 }}>
          {/* Material chip */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, paddingBottom: 22, borderBottom: '1px solid rgba(244,235,212,0.08)' }}>
            <div style={{ width: 44, height: 44, borderRadius: 10, background: mat.color }}/>
            <div>
              <div className="footnote">{t('yourChoice')}</div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 20 }}>
                {lang === 'nl' ? mat.name : mat.nameEn}
              </div>
            </div>
            <button className="btn btn-ghost btn-sm" style={{ marginLeft: 'auto' }} onClick={() => setScreen('material')}>
              {lang === 'nl' ? 'Wijzig' : 'Change'}
            </button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18, marginTop: 26 }}>
            <div className="input-wrap">
              <label className="input-label">{t('dimWidth')} (m)</label>
              <input className="input" type="number" min={0.5} max={30} step={0.1}
                value={width} onChange={e => setWidth(+e.target.value)}/>
            </div>
            <div className="input-wrap">
              <label className="input-label">{t('dimLength')} (m)</label>
              <input className="input" type="number" min={0.5} max={30} step={0.1}
                value={length} onChange={e => setLength(+e.target.value)}/>
            </div>
          </div>

          <div className="input-wrap" style={{ marginTop: 22 }}>
            <label className="input-label">{t('matThickLabel')} (mm)</label>
            <div className="scroll-x" style={{ paddingBottom: 0, marginTop: 4 }}>
              {mat.thicknesses.map((mm, i) => (
                <button
                  key={mm}
                  onClick={() => setThickIdx(i)}
                  className="btn btn-sm"
                  style={{
                    background: thickIdx === i ? 'var(--brand-orange)' : 'rgba(244,235,212,0.06)',
                    color: thickIdx === i ? '#fff' : 'var(--ink-cream)',
                    border: '1.5px solid ' + (thickIdx === i ? 'var(--brand-orange)' : 'rgba(244,235,212,0.12)'),
                    padding: '10px 18px',
                  }}
                >
                  {mm} mm
                  <span style={{
                    marginLeft: 6, fontSize: 11, opacity: 0.7,
                    fontFamily: 'JetBrains Mono, monospace',
                  }}>Rc {(mm/1000/mat.lambda).toFixed(1)}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="input-wrap" style={{ marginTop: 22 }}>
            <label className="input-label">{t('dimLayers')}</label>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <button className="btn btn-ghost btn-icon" onClick={() => setLayers(Math.max(1, layers - 1))}>
                <Icon name="minus" size={16}/>
              </button>
              <div style={{ flex: 1, textAlign: 'center', fontFamily: 'var(--font-display)', fontSize: 32 }}>
                {layers} <span style={{ fontSize: 16, color: 'var(--ink-cream-mute)', fontFamily: 'var(--font-body)' }}>
                  {layers === 1 ? t('layer') : t('layers')}
                </span>
              </div>
              <button className="btn btn-ghost btn-icon" onClick={() => setLayers(Math.min(3, layers + 1))}>
                <Icon name="plus" size={16}/>
              </button>
            </div>
            <span className="caption">{t('dimLayersSub')}</span>
          </div>

          {/* Visual stack preview */}
          <div style={{
            marginTop: 26, padding: 18,
            background: 'rgba(244,235,212,0.04)',
            borderRadius: 'var(--r-md)',
            border: '1px solid rgba(244,235,212,0.06)',
          }}>
            <div className="footnote" style={{ marginBottom: 10 }}>
              {lang === 'nl' ? 'Opbouw' : 'Build-up'} · {layers} × {thickMm} mm
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              {Array.from({ length: layers }).map((_, i) => (
                <div key={i} style={{
                  height: Math.max(20, thickMm / 4),
                  background: mat.color,
                  borderRadius: 4,
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  padding: '0 14px',
                  color: '#fff', fontSize: 12, fontWeight: 600,
                  letterSpacing: '0.04em',
                }}>
                  <span>{lang === 'nl' ? 'Laag' : 'Layer'} {i + 1}</span>
                  <span style={{ fontFamily: 'JetBrains Mono, monospace' }}>Rc {rcPerLayer.toFixed(1)}</span>
                </div>
              ))}
              <div style={{ height: 6, background: 'var(--ink-soft)', borderRadius: 4, opacity: 0.5 }}/>
              <div className="caption" style={{ textAlign: 'center', marginTop: 4 }}>
                {lang === 'nl' ? 'Spanten / dakvlak' : 'Rafters / roof surface'}
              </div>
            </div>
          </div>
        </div>

        {/* Results side */}
        <div className="card-cream">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <h3 className="text-ink" style={{ fontFamily: 'var(--font-display)' }}>{t('dimResultsTitle')}</h3>
            <span className="chip chip-ink">
              <Icon name="ruler" size={12}/> {area.toFixed(1)} m² × {layers}
            </span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginTop: 22 }}>
            <div className="stat-tile">
              <span className="label">{t('dimM2Needed')}</span>
              <span className="value">
                {(areaWithWaste * layers).toFixed(1)}<span className="unit">m²</span>
              </span>
              <span className="sub">{t('dimWaste')}</span>
            </div>
            <div className="stat-tile">
              <span className="label">{t('dimSheets')}</span>
              <span className="value">{sheetsNeeded}<span className="unit">{t('sheets')}</span></span>
              <span className="sub">{packs} {t('packs')} · {mat.sheetsPerPack} {lang === 'nl' ? 'per pak' : 'per pack'}</span>
            </div>
            <div className="stat-tile" style={{
              background: compliant ? 'rgba(122,139,90,0.18)' : 'rgba(232,163,60,0.16)',
            }}>
              <span className="label">{t('dimRcTotal')}</span>
              <span className="value" style={{ color: compliant ? 'var(--moss-deep)' : '#8B5A0A' }}>
                {rcTotal}<span className="unit">m²K/W</span>
              </span>
              <span className="sub">{compliant ? '✓ ' + t('dimBouwbesluitOk') : t('dimBouwbesluitNo')}</span>
            </div>
            <div className="stat-tile" style={{ background: 'rgba(0,150,194,0.12)' }}>
              <span className="label">{t('dimSubsidy')}</span>
              <span className="value" style={{ color: 'var(--brand-blue-deep)' }}>
                €{isdeSubsidy.toLocaleString('nl-NL')}
              </span>
              <span className="sub">ISDE — {isdeSubsidy > 0 ? (lang === 'nl' ? 'mogelijk via rvo.nl' : 'via rvo.nl') : (lang === 'nl' ? 'Rd onvoldoende voor ISDE' : 'Rd insufficient')}</span>
            </div>
          </div>

          <div className="divider on-cream"/>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div className="footnote on-cream">{lang === 'nl' ? 'Geschatte materiaalkosten' : 'Estimated material cost'}</div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 32, color: 'var(--ink)', letterSpacing: '-0.01em' }}>
                € {totalPrice.toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, '.')},–
              </div>
              <div className="footnote on-cream">{t('shopBtw')}</div>
            </div>
            <button className="btn btn-blue" onClick={() => setScreen('shop')}>
              <Icon name="cart" size={18}/> {lang === 'nl' ? 'Bestellen' : 'Order'}
            </button>
          </div>

          <div className="warn-block on-cream" style={{ marginTop: 22 }}>
            <Icon name="info" size={20}/>
            <div className="body">
              {lang === 'nl'
                ? <>Tip: voor optimale isolatie wil je meestal <strong>2 lagen kruislings</strong>. Daarmee dek je de koudebrug van de spanten af.</>
                : <>Tip: for best results you usually want <strong>2 crosswise layers</strong>. This eliminates the cold bridge of the rafters.</>
              }
            </div>
          </div>
        </div>
      </div>

      <FlowBar
        onBack={() => setScreen('material')}
        onNext={() => setScreen('tools')}
        nextLabel={t('proceedTools')}
        t={t}
      />
    </div>
  );
};

Object.assign(window, { StartScreen, MaterialScreen, DimensionsScreen });
