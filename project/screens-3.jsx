// Screens 6 (Shop/Materiaallijst with order), 7 (Info — Rc & subsidie), 8 (Contact)

// ============================================================
// 6) Shopping list / order
// ============================================================
const ShopScreen = ({ state, setState, setScreen, t, lang }) => {
  const mat = MATERIALS.find(m => m.id === state.materialId);
  const { width = 6, length = 4, layers = 2, thickIdx = 1 } = state.dim || {};
  const area = width * length;
  const areaWithWaste = area * 1.10;
  const sheetArea = mat.sheet.w * mat.sheet.h;
  const sheetsNeeded = Math.ceil(areaWithWaste * layers / sheetArea);
  const packs = Math.ceil(sheetsNeeded / mat.sheetsPerPack);
  const thickMm = mat.thicknesses[thickIdx];

  const includeFoil = mat.category === 'loose' && layers >= 2;
  const matCost = mat.pricePerM2 * areaWithWaste * layers;
  const foilCost = includeFoil ? Math.ceil(area * 1.10) * 2.40 : 0;
  const fixingsCost = mat.category === 'integrated' ? Math.ceil(area / 8) * 14.90 : Math.ceil(area / 6) * 8.50;
  const finishCost = mat.category === 'integrated' ? 0 : Math.ceil(area * 1.10) * 7.80;

  const subtotal = matCost + foilCost + fixingsCost + finishCost;
  const delivery = subtotal >= 250 ? 0 : 24.95;
  const total = subtotal + delivery;

  const items = [
    {
      id: 'mat',
      name: lang === 'nl' ? mat.name : mat.nameEn,
      sub: `${thickMm} mm · ${mat.sheet.w}×${mat.sheet.h} m · ${packs} ${t('packs')} (${sheetsNeeded} ${t('sheets')})`,
      qty: packs,
      unit: t('packs'),
      price: matCost,
      color: mat.color,
    },
    includeFoil && {
      id: 'foil',
      name: lang === 'nl' ? 'Dampremmende folie · Pro Clima Intello' : 'Vapour-retarder · Pro Clima Intello',
      sub: `${Math.ceil(area * 1.10)} m² · ${lang === 'nl' ? 'inclusief folietape' : 'incl. foil tape'}`,
      qty: Math.ceil(area / 30),
      unit: t('rolls'),
      price: foilCost,
      color: 'var(--brand-blue)',
    },
    {
      id: 'fix',
      name: mat.category === 'integrated'
        ? (lang === 'nl' ? 'Bevestigingsset paneelsysteem' : 'Panel fixing kit')
        : (lang === 'nl' ? 'Klemmen & spouwankers' : 'Clamps & wall ties'),
      sub: mat.category === 'integrated'
        ? (lang === 'nl' ? 'Schroeven, startprofiel, dilatatieprofielen' : 'Screws, starter profile, expansion strips')
        : (lang === 'nl' ? 'Voor 1 dakvlak inclusief reserve' : 'For 1 roof surface, incl. spares'),
      qty: 1,
      unit: 'set',
      price: fixingsCost,
      color: 'var(--ink-soft)',
    },
    !mat.category.includes('integrated') && mat.category === 'loose' && {
      id: 'finish',
      name: lang === 'nl' ? 'Afwerkmateriaal · gipsplaat 12,5 mm' : 'Finishing · plasterboard 12.5 mm',
      sub: `${Math.ceil(area * 1.10)} m² · ${lang === 'nl' ? 'voorgespoten' : 'pre-primed'}`,
      qty: Math.ceil(area / 3),
      unit: t('sheets'),
      price: finishCost,
      color: 'var(--bg-cream-2)',
    },
  ].filter(Boolean);

  const [added, setAdded] = React.useState(false);

  return (
    <div className="page fade-in" data-screen-label="06 Materiaallijst">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'end', marginBottom: 30, gap: 24 }}>
        <div>
          <Eyebrow color="var(--moss-light)">{lang === 'nl' ? 'Stap 6 van 6' : 'Step 6 of 6'}</Eyebrow>
          <h2 style={{ marginTop: 10 }}>{t('shopTitle')}</h2>
          <p style={{ marginTop: 10, color: 'var(--ink-cream-mute)', fontSize: 16, maxWidth: 580 }}>
            {t('shopSub')}
          </p>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <button className="btn btn-ghost">
            <Icon name="pdf" size={16}/> {t('shopExportPdf')}
          </button>
          <button className="btn btn-ghost">
            <Icon name="whatsapp" size={16}/> {t('shopShareWa')}
          </button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 0.7fr', gap: 28, alignItems: 'start' }}>
        {/* Items */}
        <div className="card-cream" style={{ padding: 0 }}>
          <div style={{ padding: '20px 28px', borderBottom: '1px solid rgba(42,36,27,0.08)' }}>
            <div className="footnote on-cream">{lang === 'nl' ? 'Voor jouw klus' : 'For your job'}</div>
            <div style={{ marginTop: 4, fontFamily: 'var(--font-display)', fontSize: 22, color: 'var(--ink)' }}>
              {t(`roof_${state.roofType}`)?.name} · {area.toFixed(1)} m² · {layers} {layers === 1 ? t('layer') : t('layers')} × {thickMm} mm
            </div>
          </div>

          {items.map(item => (
            <div key={item.id} style={{
              padding: '22px 28px', display: 'flex', gap: 18, alignItems: 'center',
              borderBottom: '1px solid rgba(42,36,27,0.06)',
            }}>
              <div style={{
                width: 64, height: 64, borderRadius: 12, flexShrink: 0,
                background: `linear-gradient(135deg, ${item.color}, ${item.color}88)`,
                boxShadow: '0 8px 18px -8px rgba(0,0,0,0.2)',
              }}/>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 19, color: 'var(--ink)', letterSpacing: '-0.01em' }}>
                  {item.name}
                </div>
                <div className="footnote on-cream" style={{ marginTop: 4 }}>{item.sub}</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 13, color: 'var(--ink-soft)' }}>
                  {item.qty} × {item.unit}
                </div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 22, color: 'var(--ink)' }}>
                  € {item.price.toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, '.')}
                </div>
              </div>
            </div>
          ))}

          <div style={{ padding: '22px 28px', display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--ink-soft)' }}>
              <span>{t('shopSubtotal')}</span>
              <span style={{ fontFamily: 'JetBrains Mono, monospace' }}>€ {subtotal.toFixed(2).replace('.', ',')}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--ink-soft)' }}>
              <span>{t('shopDelivery')}</span>
              <span style={{ fontFamily: 'JetBrains Mono, monospace' }}>
                {delivery === 0
                  ? <span className="text-moss" style={{ color: 'var(--moss-deep)' }}>{t('free')}</span>
                  : `€ ${delivery.toFixed(2).replace('.', ',')}`}
              </span>
            </div>
            <div style={{ height: 1, background: 'rgba(42,36,27,0.1)', margin: '6px 0' }}/>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: 20, color: 'var(--ink)' }}>{lang === 'nl' ? 'Totaal' : 'Total'}</span>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: 32, color: 'var(--ink)' }}>
                € {total.toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, '.')},–
              </span>
            </div>
            <span className="footnote on-cream" style={{ textAlign: 'right' }}>{t('shopBtw')}</span>
          </div>
        </div>

        {/* Order CTA card */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, position: 'sticky', top: 100 }}>
          <div className="card-dark" style={{
            background: 'linear-gradient(135deg, rgba(246,134,25,0.16), rgba(122,139,90,0.08))',
            border: '1px solid rgba(246,134,25,0.25)',
            position: 'relative', overflow: 'hidden',
          }}>
            <Blob color="var(--brand-orange)" size={200} style={{ top: -80, right: -80, opacity: 0.4 }}/>

            <div style={{ position: 'relative', zIndex: 1 }}>
              <Eyebrow>{lang === 'nl' ? 'Verkoop & bezorging' : 'Sales & delivery'}</Eyebrow>
              <h3 style={{ marginTop: 12, fontFamily: 'var(--font-display)' }}>{t('shopOrder')}</h3>
              <p className="caption" style={{ marginTop: 8, color: 'var(--ink-cream)' }}>{t('shopOrderSub')}</p>

              <ul style={{ marginTop: 18, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
                {[
                  { icon: 'truck', text: lang === 'nl' ? 'Gratis bezorging vanaf €250' : 'Free delivery over €250' },
                  { icon: 'leaf', text: lang === 'nl' ? 'Direct van producent — minder transport' : 'Direct from maker — less transport' },
                  { icon: 'phone', text: lang === 'nl' ? 'Bel ons bij twijfel over de hoeveelheid' : 'Call us if you’re unsure about quantities' },
                ].map((row, i) => (
                  <li key={i} style={{ display: 'flex', gap: 10, alignItems: 'center', fontSize: 14, color: 'var(--ink-cream)' }}>
                    <span style={{ color: 'var(--moss-light)' }}><Icon name={row.icon} size={18}/></span>
                    {row.text}
                  </li>
                ))}
              </ul>

              <button
                className="btn btn-primary btn-lg"
                style={{ width: '100%', marginTop: 22 }}
                onClick={() => setAdded(true)}
              >
                {added ? <><Icon name="check" size={18}/> {lang === 'nl' ? 'Toegevoegd' : 'Added'}</>
                       : <><Icon name="cart" size={18}/> {t('shopOrderCta')} · € {total.toFixed(0)}</>}
              </button>
              {added && (
                <p className="caption" style={{ textAlign: 'center', marginTop: 10, color: 'var(--ink-cream)' }}>
                  {lang === 'nl'
                    ? 'In je winkelmand. Verder winkelen of direct afrekenen?'
                    : 'In your basket. Continue shopping or check out?'}
                </p>
              )}
            </div>
          </div>

          <div className="card-dark" style={{ padding: 24 }}>
            <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
              <div style={{
                width: 48, height: 48, borderRadius: '50%',
                background: 'rgba(0,150,194,0.18)', color: 'var(--brand-blue)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Icon name="phone" size={22}/>
              </div>
              <div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 17 }}>
                  {lang === 'nl' ? 'Niet zeker?' : 'Not sure?'}
                </div>
                <div className="caption">
                  {lang === 'nl' ? 'Bel ons even, we lopen ’t door.' : 'Give us a call, we’ll go through it.'}
                </div>
              </div>
            </div>
            <button className="btn btn-ghost btn-sm" style={{ width: '100%', marginTop: 14 }} onClick={() => setScreen('contact')}>
              030 — 123 45 67
            </button>
          </div>
        </div>
      </div>

      <FlowBar
        onBack={() => setScreen('steps')}
        onNext={() => setScreen('start')}
        nextLabel={lang === 'nl' ? 'Nieuw project' : 'New project'}
        backLabel={lang === 'nl' ? 'Terug naar stappen' : 'Back to steps'}
        t={t}
      />
    </div>
  );
};

// ============================================================
// 7) Info — Rc & Subsidie
// ============================================================
const InfoScreen = ({ setScreen, t, lang }) => {
  return (
    <div className="page-narrow fade-in" data-screen-label="07 Rc & subsidie">
      <Eyebrow>{lang === 'nl' ? 'Achtergrond' : 'Background'}</Eyebrow>
      <h2 style={{ marginTop: 12 }}>{t('infoTitle')}</h2>

      {/* What is Rc */}
      <div className="card-cream" style={{ marginTop: 24, padding: 36, position: 'relative', overflow: 'hidden' }}>
        <h3 className="text-ink">{t('infoRcWhatTitle')}</h3>
        <p className="text-ink-soft" style={{ marginTop: 14, fontSize: 17, lineHeight: 1.6, maxWidth: 600 }}>
          {t('infoRcWhatBody')}
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14, marginTop: 26 }}>
          {[
            { v: '3.5',  l: lang === 'nl' ? 'Oude woning' : 'Old home', s: lang === 'nl' ? '< 1992' : '< 1992' },
            { v: '4.5',  l: lang === 'nl' ? 'Renovatienorm' : 'Renovation norm', s: lang === 'nl' ? 'Bouwbesluit 2021' : 'Building Decree 2021' },
            { v: '6.3+', l: lang === 'nl' ? 'Nieuwbouw' : 'New build', s: lang === 'nl' ? 'BENG' : 'BENG' },
          ].map((row, i) => (
            <div key={i} className="stat-tile" style={{
              background: i === 1 ? 'rgba(122,139,90,0.18)' : 'rgba(42,36,27,0.05)',
              border: i === 1 ? '1.5px solid var(--moss)' : '1px solid rgba(42,36,27,0.08)',
            }}>
              <span className="label">{row.l}</span>
              <span className="value">Rc {row.v}</span>
              <span className="sub">{row.s}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Rc table */}
      <div className="card-dark" style={{ marginTop: 24, padding: 28 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 18 }}>
          <h3>{lang === 'nl' ? 'Materiaal · dikte · Rc' : 'Material · thickness · Rc'}</h3>
          <span className="caption">{lang === 'nl' ? 'Per laag, schatting' : 'Per layer, indicative'}</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr 1fr', padding: '8px 14px', fontFamily: 'JetBrains Mono, monospace', fontSize: 11, color: 'var(--ink-cream-mute)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
            <span>{t('infoTableHead').material}</span>
            <span>{t('infoTableHead').thickness}</span>
            <span>{t('infoTableHead').rc}</span>
          </div>
          {RC_TABLE.map((row, i) => (
            <div key={row.material} style={{
              padding: '14px 14px',
              borderRadius: 12,
              background: i % 2 === 0 ? 'rgba(244,235,212,0.02)' : 'transparent',
              display: 'grid', gridTemplateColumns: '1.5fr 1fr 1fr',
              gap: 8, alignItems: 'center', fontSize: 15,
            }}>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: 17 }}>{row.material}</span>
              <span style={{ fontFamily: 'JetBrains Mono, monospace', color: 'var(--ink-cream-mute)', fontSize: 13 }}>
                {row.thicknesses.map(x => x.t + ' mm').join(' / ')}
              </span>
              <span style={{ display: 'flex', gap: 6 }}>
                {row.thicknesses.map((x, k) => {
                  const compliant = x.rc >= 4.5;
                  return (
                    <span key={k} style={{
                      fontFamily: 'JetBrains Mono, monospace', fontSize: 12,
                      padding: '3px 8px', borderRadius: 'var(--r-pill)',
                      background: compliant ? 'rgba(122,139,90,0.22)' : 'rgba(244,235,212,0.06)',
                      color: compliant ? 'var(--moss-light)' : 'var(--ink-cream-mute)',
                    }}>
                      {x.rc.toFixed(1)}
                    </span>
                  );
                })}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Subsidies */}
      <h3 style={{ marginTop: 56 }}>{t('infoSubsidyTitle')}</h3>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16, marginTop: 18 }}>
        {[
          { title: t('infoSubsidyIsde'), body: t('infoSubsidyIsdeBody'), accent: 'var(--brand-orange)', icon: 'spark' },
          { title: t('infoSubsidyMun'), body: t('infoSubsidyMunBody'), accent: 'var(--brand-blue)', icon: 'home' },
          { title: t('infoSubsidyMon'), body: t('infoSubsidyMonBody'), accent: 'var(--wood-light)', icon: 'leaf' },
        ].map((card, i) => (
          <div key={i} className="card-dark" style={{ padding: 24 }}>
            <div style={{
              width: 44, height: 44, borderRadius: '50%',
              background: `${card.accent}28`, color: card.accent,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              marginBottom: 14,
            }}>
              <Icon name={card.icon} size={20}/>
            </div>
            <h4 style={{ fontFamily: 'var(--font-display)', fontSize: 19 }}>{card.title}</h4>
            <p className="caption" style={{ marginTop: 8, lineHeight: 1.55 }}>{card.body}</p>
          </div>
        ))}
      </div>

      <div className="warn-block" style={{ marginTop: 24 }}>
        <Icon name="info" size={20}/>
        <div className="body">{t('infoDisclaimer')}</div>
      </div>

      <div style={{ marginTop: 36, textAlign: 'center' }}>
        <button className="btn btn-secondary btn-lg" onClick={() => setScreen('start')}>
          <Icon name="arrow_left" size={16}/> {lang === 'nl' ? 'Terug naar de app' : 'Back to the app'}
        </button>
      </div>
    </div>
  );
};

// ============================================================
// 8) Contact
// ============================================================
const ContactScreen = ({ setScreen, t, lang }) => {
  const [form, setForm] = React.useState({ name: '', phone: '', message: '' });
  const [sent, setSent] = React.useState(false);

  return (
    <div className="page-narrow fade-in" data-screen-label="08 Contact">
      <Eyebrow>{lang === 'nl' ? 'Hulp & advies' : 'Help & advice'}</Eyebrow>
      <h2 style={{ marginTop: 12, maxWidth: 720 }}>{t('contactTitle')}</h2>
      <p style={{ marginTop: 16, color: 'var(--ink-cream-mute)', fontSize: 17, maxWidth: 620, lineHeight: 1.55 }}>
        {t('contactSub')}
      </p>

      {/* Direct channels */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 14, marginTop: 36 }}>
        {[
          { icon: 'phone',    title: t('contactCall'),     val: '030 — 123 45 67',     sub: t('contactCallHours'),     accent: 'var(--brand-orange)' },
          { icon: 'whatsapp', title: t('contactWhatsapp'), val: '+31 6 12 34 56 78',   sub: t('contactWhatsappSub'),  accent: 'var(--moss-light)' },
          { icon: 'mail',     title: t('contactEmail'),    val: 'hallo@renovatie-totaal.nl', sub: t('contactEmailSub'), accent: 'var(--brand-blue)' },
        ].map((card, i) => (
          <a key={i} href="#" className="card-dark" style={{
            padding: 26, textDecoration: 'none', color: 'inherit',
            display: 'flex', flexDirection: 'column', gap: 14,
            transition: 'border-color .15s, transform .15s',
            borderColor: 'rgba(244,235,212,0.08)',
          }}
          onMouseOver={e => { e.currentTarget.style.borderColor = card.accent; e.currentTarget.style.transform = 'translateY(-2px)'; }}
          onMouseOut={e => { e.currentTarget.style.borderColor = 'rgba(244,235,212,0.08)'; e.currentTarget.style.transform = ''; }}
          >
            <div style={{
              width: 44, height: 44, borderRadius: '50%',
              background: `${card.accent}24`, color: card.accent,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <Icon name={card.icon} size={22}/>
            </div>
            <div>
              <div className="footnote">{card.title}</div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 19, marginTop: 4, color: 'var(--ink-cream)' }}>
                {card.val}
              </div>
              <div className="caption" style={{ marginTop: 6 }}>{card.sub}</div>
            </div>
          </a>
        ))}
      </div>

      {/* Pro service */}
      <div className="card-cream" style={{
        marginTop: 36, padding: 36,
        display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 28, alignItems: 'center',
      }}>
        <div>
          <Eyebrow color="var(--brand-orange-deep)">{lang === 'nl' ? 'Onze monteursdienst' : 'Our installer service'}</Eyebrow>
          <h3 className="text-ink" style={{ marginTop: 12, fontFamily: 'var(--font-display)' }}>{t('contactProTitle')}</h3>
          <p className="text-ink-soft" style={{ marginTop: 14, fontSize: 16, lineHeight: 1.55, maxWidth: 460 }}>
            {t('contactProBody')}
          </p>
          <div style={{ display: 'flex', gap: 12, marginTop: 22 }}>
            <button className="btn btn-primary btn-lg">{t('contactProCta')}</button>
            <button className="btn btn-ghost-light btn-lg" onClick={() => setScreen('info')}>
              {lang === 'nl' ? 'Werkwijze' : 'How we work'}
            </button>
          </div>
        </div>

        {/* Stats */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {[
            { v: '1.200+', l: lang === 'nl' ? 'Daken sinds 2012' : 'Roofs since 2012' },
            { v: '9,2',    l: lang === 'nl' ? 'Klantbeoordeling (Klantenvertellen)' : 'Customer rating' },
            { v: 'CO₂-vrij', l: lang === 'nl' ? 'Eigen vloot elektrische bestelbussen' : 'All-electric vans' },
          ].map((row, i) => (
            <div key={i} style={{
              padding: '14px 18px', background: 'rgba(42,36,27,0.04)',
              borderRadius: 'var(--r-md)',
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            }}>
              <span className="text-ink-soft" style={{ fontSize: 14 }}>{row.l}</span>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: 22, color: 'var(--ink)' }}>{row.v}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Quick form */}
      <div className="card-dark" style={{ marginTop: 24, padding: 32 }}>
        <h3>{lang === 'nl' ? 'Of stuur ons direct een bericht' : 'Or send us a message right now'}</h3>
        <p className="caption" style={{ marginTop: 8 }}>
          {lang === 'nl' ? 'We reageren binnen 1 werkdag.' : 'We reply within 1 working day.'}
        </p>

        {sent ? (
          <div style={{
            marginTop: 22, padding: 22, borderRadius: 'var(--r-md)',
            background: 'rgba(122,139,90,0.18)', border: '1px solid rgba(122,139,90,0.35)',
            display: 'flex', gap: 14, alignItems: 'center',
          }}>
            <div style={{
              width: 44, height: 44, borderRadius: '50%', background: 'var(--moss)',
              color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <Icon name="check" size={22}/>
            </div>
            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 19, color: 'var(--moss-light)' }}>
                {lang === 'nl' ? 'Bedankt, je bericht is verstuurd.' : 'Thanks, your message has been sent.'}
              </div>
              <div className="caption" style={{ marginTop: 4 }}>
                {lang === 'nl' ? 'We bellen je terug op het opgegeven nummer.' : 'We will call you back at the number provided.'}
              </div>
            </div>
          </div>
        ) : (
          <form
            style={{ marginTop: 22, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}
            onSubmit={(e) => { e.preventDefault(); setSent(true); }}
          >
            <div className="input-wrap">
              <label className="input-label">{t('contactFormName')}</label>
              <input className="input" value={form.name} onChange={e => setForm({...form, name: e.target.value })} required/>
            </div>
            <div className="input-wrap">
              <label className="input-label">{t('contactFormPhone')}</label>
              <input className="input" type="tel" value={form.phone} onChange={e => setForm({...form, phone: e.target.value })} required/>
            </div>
            <div className="input-wrap" style={{ gridColumn: 'span 2' }}>
              <label className="input-label">{t('contactFormMessage')}</label>
              <textarea
                className="input"
                rows={4}
                style={{ resize: 'vertical', fontFamily: 'var(--font-body)' }}
                value={form.message}
                onChange={e => setForm({...form, message: e.target.value })}
                required
              />
            </div>
            <button className="btn btn-primary btn-lg" type="submit" style={{ gridColumn: 'span 2' }}>
              {t('contactFormSend')} <Icon name="arrow_right" size={18}/>
            </button>
          </form>
        )}
      </div>

      <div className="footnote" style={{ marginTop: 36, textAlign: 'center' }}>
        Renovatie Totaal B.V. · {lang === 'nl' ? 'Utrecht' : 'Utrecht, NL'} · KvK 12345678 · BTW NL123456789B01
      </div>
    </div>
  );
};

Object.assign(window, { ShopScreen, InfoScreen, ContactScreen });
