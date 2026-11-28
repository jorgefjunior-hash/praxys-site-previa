// praxys-components.jsx: shared utilities, logo, reveal hook
const { useState, useEffect, useRef } = React;

/* ── Scroll reveal hook ──────────────────────────────────────── */
const useScrollReveal = (threshold = 0.12) => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.unobserve(el); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
};

/* ── Reveal wrapper ──────────────────────────────────────────── */
const Reveal = ({ children, delay = 0, from = 'bottom', className = '', style = {} }) => {
  const [ref, visible] = useScrollReveal();
  const t = { bottom: 'translateY(40px)', left: 'translateX(-40px)', right: 'translateX(40px)', scale: 'scale(0.93)', none: 'none' };
  return (
    <div ref={ref} className={className} style={{
      opacity: visible ? 1 : 0,
      transform: visible ? 'none' : t[from],
      transition: `opacity 0.75s ease ${delay}ms, transform 0.75s ease ${delay}ms`,
      ...style,
    }}>
      {children}
    </div>
  );
};

/* ── Praxys Arrow mark (SVG) ─────────────────────────────────── */
const ArrowMark = ({ color = '#0C1B38', size = 48 }) => (
  <svg viewBox="0 0 56 56" width={size} height={size} fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M6 46 L6 40 L20 40 L44 12" stroke={color} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/>
    <polygon points="44,12 33,8 39,22" fill={color}/>
  </svg>
);

/* ── Full Praxys Logo (arrow + wordmark) ─────────────────────── */
const PraxysLogo = ({ variant = 'dark', height = 38 }) => {
  const c  = variant === 'dark' ? '#0C1B38' : '#FFFFFF';
  const cs = variant === 'dark' ? '#6B7280' : 'rgba(255,255,255,0.55)';
  const iconH = height;
  const iconW = iconH * 1.21; // viewBox 34x28 ratio
  const gap   = 12;
  const textX = iconW + gap;
  const totalW = textX + 120;
  return (
    <svg viewBox={`0 0 ${totalW} ${iconH}`} height={iconH} fill="none" xmlns="http://www.w3.org/2000/svg" style={{overflow:'visible'}}>
      {/* Arrow icon: scaled to fit height */}
      <g transform={`scale(${iconH/40})`}>
        <polyline points="4,34 20,34 38,8" stroke={c} strokeWidth="6" strokeLinecap="butt" strokeLinejoin="miter" fill="none"/>
        <polygon points="38,8 25.6,13.5 35.2,21.4" fill={c}/>
      </g>
      {/* Vertical rule */}
      <line x1={textX - 2} y1={iconH * 0.1} x2={textX - 2} y2={iconH * 0.9} stroke={c} strokeWidth="1" opacity="0.2"/>
      {/* PRAXYS wordmark */}
      <text x={textX + 4} y={iconH * 0.72}
        fontFamily="'Inter','Instrument Sans',system-ui,sans-serif"
        fontSize={iconH * 0.58} fontWeight="700" letterSpacing="5" fill={c}>PRAXYS</text>
      {/* Tagline */}
      <text x={textX + 4} y={iconH * 0.96}
        fontFamily="'Inter','Instrument Sans',system-ui,sans-serif"
        fontSize={iconH * 0.22} fontWeight="500" letterSpacing="2.5" fill={cs}>ENSINO · PRÁTICA · CUIDADO</text>
    </svg>
  );
};

/* ── Label / eyebrow ─────────────────────────────────────────── */
const Label = ({ children, color = '#1A7A8C' }) => (
  <div style={{
    display: 'flex', alignItems: 'center', gap: '10px',
    fontFamily: "'Instrument Sans','Inter',system-ui,sans-serif",
    fontSize: '11px', fontWeight: '600', letterSpacing: '0.22em',
    textTransform: 'uppercase', color,
  }}>
    <span style={{ width: '22px', height: '1.5px', background: color, flexShrink: 0 }}/>
    {children}
  </div>
);

/* ── Photo placeholder ───────────────────────────────────────── */
const PhotoPlaceholder = ({ label, ratio = '16/9', radius = '6px', bg = '#B8CDD3' }) => (
  <div style={{
    aspectRatio: ratio, borderRadius: radius, background: bg,
    display: 'flex', flexDirection: 'column', alignItems: 'center',
    justifyContent: 'center', gap: '10px', padding: '20px', textAlign: 'center',
  }}>
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
      <rect width="36" height="36" rx="18" fill="rgba(255,255,255,0.25)"/>
      <path d="M18 20c-3 0-5.4-2.4-5.4-5.4S15 9.2 18 9.2s5.4 2.4 5.4 5.4S21 20 18 20zm0 1.8c3.6 0 10.8 1.8 10.8 5.4v1.8H7.2v-1.8c0-3.6 7.2-5.4 10.8-5.4z" fill="rgba(255,255,255,0.7)"/>
    </svg>
    <span style={{
      fontFamily: "'Instrument Sans',system-ui,sans-serif",
      fontSize: '11px', fontWeight: '500',
      color: 'rgba(255,255,255,0.75)', letterSpacing: '0.04em',
      lineHeight: '1.5',
    }}>{label}</span>
  </div>
);

/* ── CTA Button ──────────────────────────────────────────────── */
const Btn = ({ children, href = '#', variant = 'primary', fullWidth = false, style: extra = {} }) => {
  const [hov, setHov] = useState(false);
  const base = {
    display: fullWidth ? 'block' : 'inline-block',
    textAlign: 'center',
    fontFamily: "'Instrument Sans','Inter',system-ui,sans-serif",
    fontSize: '14px', fontWeight: '600', letterSpacing: '0.07em',
    textTransform: 'uppercase', textDecoration: 'none',
    padding: '17px 28px', borderRadius: '4px', cursor: 'pointer',
    border: 'none', transition: 'all 0.22s ease',
    width: fullWidth ? '100%' : 'auto',
  };
  const variants = {
    primary:      { background: hov ? '#071424' : '#0C1B38', color: '#FFFFFF' },
    teal:         { background: hov ? '#0E5A6F' : '#1A7A8C', color: '#FFFFFF' },
    outlineWhite: { background: hov ? 'rgba(255,255,255,0.12)' : 'transparent', color: '#FFFFFF', border: '1.5px solid rgba(255,255,255,0.5)' },
    ghost:        { background: 'transparent', color: hov ? '#0E5A6F' : '#1A7A8C', padding: '0', letterSpacing: '0.07em' },
  };
  return (
    <a href={href} target="_blank" rel="noopener noreferrer"
       style={{ ...base, ...variants[variant], ...extra }}
       onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}>
      {children}
    </a>
  );
};

/* ── Section container ───────────────────────────────────────── */
const Section = ({ children, bg = '#FFFFFF', id, style: extra = {} }) => (
  <section id={id} style={{ background: bg, padding: '80px 24px', ...extra }}>
    <div style={{ maxWidth: '700px', margin: '0 auto' }}>
      {children}
    </div>
  </section>
);

Object.assign(window, {
  useScrollReveal, Reveal, ArrowMark, PraxysLogo,
  Label, PhotoPlaceholder, Btn, Section,
});
