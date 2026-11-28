// praxys-diag-ui.jsx: icons + small shared UI atoms
const { useState, useEffect, useRef } = React;

/* ── Inline SVG icons (stroke-based, no external lib) ─────────── */
const Icon = {
  arrow: (c = 'currentColor', s = 18) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
  ),
  check: (c = 'currentColor', s = 18) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
  ),
  alert: (c = 'currentColor', s = 18) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
  ),
  adjust: (c = 'currentColor', s = 18) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/></svg>
  ),
  whatsapp: (c = '#fff', s = 22) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill={c}><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm5.8 14.16c-.24.68-1.4 1.3-1.94 1.38-.5.07-1.12.1-1.81-.11-.42-.13-.95-.31-1.64-.6-2.88-1.24-4.76-4.14-4.9-4.33-.14-.19-1.17-1.55-1.17-2.96s.74-2.1 1-2.39c.26-.29.57-.36.76-.36.19 0 .38 0 .55.01.18.01.42-.07.65.5.24.58.81 2 .88 2.15.07.14.12.31.02.5-.09.19-.14.31-.28.48-.14.17-.29.37-.42.5-.14.14-.28.29-.12.57.16.29.71 1.17 1.53 1.9 1.05.94 1.94 1.23 2.22 1.37.28.14.44.12.6-.07.16-.19.69-.81.87-1.08.18-.27.36-.23.61-.14.25.09 1.6.76 1.87.9.27.14.46.21.53.32.07.12.07.66-.17 1.34z"/></svg>
  ),
  mail: (c = '#fff', s = 30) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
  ),
};

/* ── Gold rule ───────────────────────────────────────────────── */
const GoldRule = ({ w = 40, h = 2, center = false, mt = 0, mb = 0 }) => (
  <div style={{ width: w, height: h, background: COLORS.gold, margin: `${mt}px ${center ? 'auto' : '0'} ${mb}px ${center ? 'auto' : '0'}`, borderRadius: 2 }}/>
);

/* ── Dotted grid backdrop for navy areas ─────────────────────── */
const DotGrid = ({ opacity = 0.5 }) => (
  <div aria-hidden="true" style={{
    position: 'absolute', inset: 0, pointerEvents: 'none', opacity,
    backgroundImage: 'radial-gradient(rgba(255,255,255,0.10) 1px, transparent 1px)',
    backgroundSize: '22px 22px',
    maskImage: 'radial-gradient(ellipse 90% 80% at 50% 30%, #000 30%, transparent 80%)',
    WebkitMaskImage: 'radial-gradient(ellipse 90% 80% at 50% 30%, #000 30%, transparent 80%)',
  }}/>
);

/* ── Screen transition wrapper (fade + translateY) ───────────── */
const ScreenFade = ({ children, keyId, style = {} }) => {
  const [shown, setShown] = useState(false);
  useEffect(() => {
    setShown(false);
    const t = setTimeout(() => setShown(true), 30);
    return () => clearTimeout(t);
  }, [keyId]);
  return (
    <div style={{
      opacity: shown ? 1 : 0,
      transform: shown ? 'translateY(0)' : 'translateY(8px)',
      transition: 'opacity 0.5s ease, transform 0.5s ease',
      ...style,
    }}>{children}</div>
  );
};

/* ── Chip ────────────────────────────────────────────────────── */
const Chip = ({ children }) => (
  <span style={{
    display: 'inline-flex', alignItems: 'center', gap: 7,
    padding: '8px 14px', borderRadius: 999,
    background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.14)',
    fontSize: 13, fontWeight: 500, color: 'rgba(255,255,255,0.85)',
    fontFamily: "'Inter', sans-serif", whiteSpace: 'nowrap',
  }}>{children}</span>
);

/* ── Primary teal button ─────────────────────────────────────── */
const TealButton = ({ children, onClick, full = false, disabled = false, style: extra = {} }) => {
  const [h, setH] = useState(false);
  return (
    <button onClick={disabled ? undefined : onClick} disabled={disabled}
      onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}
      style={{
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 10,
        background: disabled ? '#9CA3AF' : (h ? COLORS.tealDark : COLORS.teal), color: COLORS.white,
        border: 'none', borderRadius: 8, cursor: disabled ? 'not-allowed' : 'pointer',
        padding: '16px 28px', fontSize: 16, fontWeight: 600, opacity: disabled ? 0.75 : 1,
        fontFamily: "'Inter', sans-serif", letterSpacing: '0.01em',
        width: full ? '100%' : 'auto', transition: 'background 0.2s ease, transform 0.15s ease',
        transform: h && !disabled ? 'translateY(-1px)' : 'none',
        ...extra,
      }}>{children}</button>
  );
};

/* ── WhatsApp green button ───────────────────────────────────── */
const WaButton = ({ children, onClick, href, full = true, disabled = false }) => {
  const [h, setH] = useState(false);
  const Tag = href ? 'a' : 'button';
  return (
    <Tag onClick={disabled ? undefined : onClick} href={href} target={href ? '_blank' : undefined} rel={href ? 'noopener noreferrer' : undefined}
      disabled={href ? undefined : disabled}
      onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}
      style={{
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 11,
        background: disabled ? '#9CA3AF' : (h ? '#1fae57' : '#25D366'), color: COLORS.white,
        border: 'none', borderRadius: 8, cursor: disabled ? 'not-allowed' : 'pointer', textDecoration: 'none',
        padding: '16px 24px', fontSize: 16, fontWeight: 600,
        fontFamily: "'Inter', sans-serif", opacity: disabled ? 0.7 : 1,
        width: full ? '100%' : 'auto', transition: 'background 0.2s ease, transform 0.15s ease',
        transform: h && !disabled ? 'translateY(-1px)' : 'none', boxSizing: 'border-box',
      }}>{children}</Tag>
  );
};

Object.assign(window, { Icon, GoldRule, DotGrid, ScreenFade, Chip, TealButton, WaButton });
