// Screens 4 (Tools) and 5 (Steps)
// Uses globals: Icon, ToolIcon, StepDiagram, TRANSLATIONS, TOOLS_NL, TOOLS_EN, MATERIALS, STEPS_LOOSE_NL/EN, STEPS_INT_NL/EN

// ============================================================
// 4) Tools & preparation
// ============================================================
const ToolsScreen = ({ state, setState, setScreen, t, lang }) => {
  const mat = MATERIALS.find(m => m.id === state.materialId);
  const dict = lang === 'nl' ? TOOLS_NL : TOOLS_EN;
  const checked = state.toolsChecked || {};

  // Foil is only needed for non-integrated systems
  const includeFoil = mat.category === 'loose' && state.dim?.layers >= 2;
  const visibleTools = TOOLS.filter(t0 => t0.id !== 'foil' || includeFoil);

  const setChecked = (id, v) => setState({ ...state, toolsChecked: { ...checked, [id]: v } });
  const total = visibleTools.length;
  const doneCount = visibleTools.filter(t0 => checked[t0.id]).length;
  const missing = total - doneCount;

  return (
    <div className="page fade-in" data-screen-label="04 Gereedschap">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'end', marginBottom: 30, gap: 24 }}>
        <div>
          <Eyebrow color="var(--moss-light)">{lang === 'nl' ? 'Stap 4 van 6' : 'Step 4 of 6'}</Eyebrow>
          <h2 style={{ marginTop: 10 }}>{t('toolsTitle')}</h2>
          <p style={{ marginTop: 10, color: 'var(--ink-cream-mute)', fontSize: 16, maxWidth: 580 }}>
            {t('toolsSub')}
          </p>
        </div>
        <div className="chip chip-cream" style={{ padding: '12px 18px', fontSize: 14 }}>
          {missing === 0
            ? <><Icon name="check" size={14}/> {t('toolsReady')}</>
            : t('toolsMissing', { n: missing })}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 28, alignItems: 'start' }}>
        {/* Checklist */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {visibleTools.map(tool => {
            const meta = dict[tool.id];
            const isChecked = !!checked[tool.id];
            return (
              <div
                key={tool.id}
                className={`check ${isChecked ? 'checked' : ''}`}
                onClick={() => setChecked(tool.id, !isChecked)}
                style={{ padding: '18px 22px', alignItems: 'center' }}
              >
                <span className="check-box">
                  {isChecked && <Icon name="check" size={14} style={{ color: '#fff' }}/>}
                </span>
                <span style={{
                  width: 48, height: 48, borderRadius: 12,
                  background: 'rgba(244,235,212,0.06)',
                  display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                  color: isChecked ? 'var(--moss-light)' : 'var(--ink-cream-mute)',
                  flexShrink: 0,
                }}>
                  <ToolIcon name={tool.id} size={26}/>
                </span>
                <div style={{ flex: 1 }}>
                  <div className="check-label">{meta.name}</div>
                  <div className="check-sub">{meta.sub}</div>
                </div>
                {tool.id === 'mask' && (
                  <span className="chip chip-warn" style={{ flexShrink: 0 }}>
                    <Icon name="warning" size={12}/> {lang === 'nl' ? 'Verplicht' : 'Required'}
                  </span>
                )}
              </div>
            );
          })}
        </div>

        {/* Safety + summary */}
        <div className="card-dark" style={{ padding: 28, position: 'sticky', top: 100 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, color: 'var(--brand-orange)' }}>
            <span style={{
              width: 44, height: 44, borderRadius: '50%',
              background: 'rgba(246,134,25,0.16)',
              display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <Icon name="helmet" size={22}/>
            </span>
            <h4 style={{ color: 'var(--brand-orange)' }}>{t('toolsSafetyTitle')}</h4>
          </div>
          <p style={{ marginTop: 14, color: 'var(--ink-cream)', fontSize: 15, lineHeight: 1.55 }}>
            {t('toolsSafetyBody')}
          </p>

          <div className="divider"/>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <div>
              <div className="footnote">{lang === 'nl' ? 'Afgevinkt' : 'Checked'}</div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 34, lineHeight: 1 }}>
                {doneCount}<span style={{ fontSize: 18, color: 'var(--ink-cream-mute)', fontFamily: 'var(--font-body)' }}>/{total}</span>
              </div>
            </div>
            <div>
              <div className="footnote">{lang === 'nl' ? 'Geschat tijdsverloop' : 'Estimated duration'}</div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 22, lineHeight: 1.15, marginTop: 6 }}>
                {lang === 'nl' ? '1 weekend' : '1 weekend'}
              </div>
              <div className="caption">{lang === 'nl' ? 'voor ~24 m² dakvlak' : 'for ~24 m² of roof'}</div>
            </div>
          </div>

          <div className="warn-block" style={{ marginTop: 20 }}>
            <Icon name="warning" size={20}/>
            <div className="body">
              {lang === 'nl'
                ? <>Werken op het dak? Plaats <strong>twee personen</strong> en zorg voor een gekeurd steiger of ladder.</>
                : <>Working on the roof? Always with <strong>two people</strong>. Use certified scaffolding or ladder.</>
              }
            </div>
          </div>
        </div>
      </div>

      <FlowBar
        onBack={() => setScreen('dimensions')}
        onNext={() => setScreen('steps')}
        nextLabel={t('proceedSteps')}
        t={t}
      />
    </div>
  );
};

// ============================================================
// 5) Step-by-step installation
// ============================================================
// Map step indices to diagram keys (for both flow types)
const LOOSE_DIAGRAMS = ['inspect','ventilation','foil','first-layer','second-layer','seams','finishing','final'];
const INT_DIAGRAMS   = ['inspect','ventilation','starter','first-panel','tg','edges','final'];

const StepsScreen = ({ state, setState, setScreen, t, lang }) => {
  const mat = MATERIALS.find(m => m.id === state.materialId);
  const isInt = mat.category === 'integrated';
  const allSteps = isInt
    ? (lang === 'nl' ? STEPS_INT_NL : STEPS_INT_EN)
    : (lang === 'nl' ? STEPS_LOOSE_NL : STEPS_LOOSE_EN);
  const diagrams = isInt ? INT_DIAGRAMS : LOOSE_DIAGRAMS;

  const completed = state.stepsCompleted || [];
  const [current, setCurrent] = React.useState(state.currentStep ?? 0);

  React.useEffect(() => {
    setState({ ...state, currentStep: current });
  // eslint-disable-next-line
  }, [current]);

  const total = allSteps.length;
  const step = allSteps[current];

  const markDone = () => {
    if (!completed.includes(current)) {
      setState({ ...state, stepsCompleted: [...completed, current] });
    }
    if (current < total - 1) setCurrent(current + 1);
  };
  const undo = () => {
    setState({ ...state, stepsCompleted: completed.filter(i => i !== current) });
  };
  const isDone = completed.includes(current);
  const allDone = completed.length === total;

  return (
    <div className="page fade-in" data-screen-label="05 Stappen">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'end', marginBottom: 24, gap: 24 }}>
        <div>
          <Eyebrow color="var(--moss-light)">{lang === 'nl' ? 'Stap 5 van 6' : 'Step 5 of 6'}</Eyebrow>
          <h2 style={{ marginTop: 10 }}>{t('stepsTitle')}</h2>
        </div>
        <div className="chip chip-orange" style={{ padding: '10px 16px', fontSize: 13 }}>
          {isInt
            ? (lang === 'nl' ? 'Geïntegreerd systeem' : 'Integrated system')
            : (lang === 'nl' ? 'Losse platen' : 'Loose panels')}
          {' · '}{lang === 'nl' ? mat.name : mat.nameEn}
        </div>
      </div>

      {/* Step index strip */}
      <div className="scroll-x" style={{ marginBottom: 24, gap: 8 }}>
        {allSteps.map((s, i) => {
          const done = completed.includes(i);
          const active = i === current;
          return (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              style={{
                flexShrink: 0,
                padding: '10px 16px',
                borderRadius: 'var(--r-pill)',
                background: active ? 'var(--brand-orange)' : done ? 'rgba(122,139,90,0.18)' : 'rgba(244,235,212,0.04)',
                color: active ? '#fff' : done ? 'var(--moss-light)' : 'var(--ink-cream-mute)',
                border: '1px solid ' + (active ? 'var(--brand-orange)' : done ? 'rgba(122,139,90,0.3)' : 'rgba(244,235,212,0.08)'),
                fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: 13,
                cursor: 'pointer',
                display: 'flex', alignItems: 'center', gap: 8,
              }}
            >
              <span style={{
                width: 20, height: 20, borderRadius: '50%',
                background: active ? 'rgba(255,255,255,0.25)' : done ? 'var(--moss)' : 'rgba(244,235,212,0.08)',
                display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 11,
                color: '#fff',
              }}>
                {done ? <Icon name="check" size={11}/> : (i + 1)}
              </span>
              {s.title.length > 28 ? s.title.slice(0, 28) + '…' : s.title}
            </button>
          );
        })}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: 28, alignItems: 'start' }}>
        {/* Video + diagram */}
        <div>
          <div className="card-dark" style={{ padding: 0, overflow: 'hidden' }}>
            <div style={{
              position: 'relative', aspectRatio: '16 / 10',
              background:
                'repeating-linear-gradient(45deg, rgba(244,235,212,0.04) 0 14px, rgba(244,235,212,0.07) 14px 28px), var(--bg-surface-2)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <div style={{
                width: 88, height: 88, borderRadius: '50%',
                background: 'var(--brand-orange)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: '#fff',
                boxShadow: '0 20px 40px -10px rgba(246,134,25,0.5)',
              }} className="pulse">
                <Icon name="play" size={32}/>
              </div>
              <div style={{ position: 'absolute', bottom: 18, left: 18, right: 18, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="chip" style={{ background: 'rgba(28,24,18,0.7)', color: 'var(--ink-cream)' }}>
                  {t('stepsOf', { n: current + 1, t: total })}
                </span>
                <span className="chip chip-warn">
                  {t('stepsVideo')}
                </span>
              </div>
            </div>

            {/* Diagram */}
            <div style={{
              padding: 28, color: 'var(--ink-cream-mute)',
              borderTop: '1px solid rgba(244,235,212,0.06)',
            }}>
              <div className="footnote" style={{ marginBottom: 12 }}>
                {lang === 'nl' ? 'Schematisch' : 'Diagram'}
              </div>
              <div style={{ height: 200 }}>
                <StepDiagram stepKey={diagrams[current]}/>
              </div>
            </div>
          </div>
        </div>

        {/* Instruction + mistake */}
        <div className="card-cream">
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
            <span className="chip chip-ink">{t('stepsOf', { n: current + 1, t: total })}</span>
            {isDone && <span className="chip" style={{ background: 'rgba(122,139,90,0.2)', color: 'var(--moss-deep)' }}><Icon name="check" size={12}/> {t('stepsCompleted')}</span>}
          </div>

          <h3 style={{ marginTop: 14, fontFamily: 'var(--font-display)', color: 'var(--ink)', letterSpacing: '-0.01em' }}>
            {step.title}
          </h3>
          <p style={{ marginTop: 14, color: 'var(--ink-soft)', fontSize: 16, lineHeight: 1.6 }}>
            {step.body}
          </p>

          <div className="warn-block on-cream" style={{ marginTop: 22 }}>
            <Icon name="warning" size={20}/>
            <div>
              <div style={{ fontWeight: 600, fontSize: 13, letterSpacing: '0.02em', color: '#8B5A0A', textTransform: 'uppercase' }}>
                {t('stepsCommonMistake')}
              </div>
              <div className="body" style={{ marginTop: 4 }}>{step.mistake}</div>
            </div>
          </div>

          <div className="divider on-cream"/>

          <div style={{ display: 'flex', gap: 10 }}>
            <button className="btn btn-ghost-light" onClick={() => setCurrent(Math.max(0, current - 1))} disabled={current === 0}
              style={current === 0 ? { opacity: 0.4, cursor: 'not-allowed' } : undefined}>
              <Icon name="arrow_left" size={16}/> {lang === 'nl' ? 'Vorige' : 'Previous'}
            </button>
            {isDone
              ? <button className="btn btn-ghost-light" style={{ flex: 1 }} onClick={undo}>
                  {lang === 'nl' ? 'Toch nog werk' : 'Mark as not done'}
                </button>
              : <button className="btn btn-primary" style={{ flex: 1 }} onClick={markDone}>
                  <Icon name="check" size={18}/> {t('stepsDone')}
                </button>
            }
          </div>
        </div>
      </div>

      {/* Completion banner */}
      {allDone && (
        <div className="card-cream" style={{
          marginTop: 32, padding: 32,
          background: 'linear-gradient(135deg, var(--bg-cream), var(--bg-cream-2))',
          display: 'flex', alignItems: 'center', gap: 24,
        }}>
          <div style={{
            width: 84, height: 84, borderRadius: '50%',
            background: 'var(--moss)', display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#fff', flexShrink: 0,
          }}>
            <Icon name="sparkle" size={40}/>
          </div>
          <div style={{ flex: 1 }}>
            <h3 className="text-ink" style={{ fontFamily: 'var(--font-display)' }}>{t('stepsAllDone')}</h3>
            <p className="text-ink-soft" style={{ marginTop: 8, fontSize: 15 }}>
              {t('stepsAllDoneSub')}
            </p>
          </div>
          <button className="btn btn-primary btn-lg" onClick={() => setScreen('shop')}>
            {t('proceedShop')} <Icon name="arrow_right" size={18}/>
          </button>
        </div>
      )}

      <FlowBar
        onBack={() => setScreen('tools')}
        onNext={() => setScreen('shop')}
        nextLabel={t('proceedShop')}
        t={t}
      />
    </div>
  );
};

Object.assign(window, { ToolsScreen, StepsScreen });
