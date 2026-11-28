// praxys-diag-app.jsx: screen flow for the Diagnóstico
const { useState, useEffect, useRef } = React;

const isMobile = () => window.matchMedia('(max-width: 599px)').matches;

/* ═══════════════ TELA 0 · INTRO ═══════════════ */
const IntroScreen = ({ onStart }) => (
  <div style={{ minHeight: '100svh', background: COLORS.navy, position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 20px', overflow: 'hidden' }}>
    <DotGrid/>
    <ScreenFade keyId="intro" style={{ position: 'relative', width: '100%', maxWidth: 560 }}>
      <div style={{ textAlign: 'center' }}>
        <GoldRule w={40} h={2} center mb={28}/>
        <h1 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, color: COLORS.white, fontSize: 'clamp(34px, 8vw, 52px)', lineHeight: 1.1, letterSpacing: '-0.01em', margin: '0 0 22px' }}>
          Você domina o<br/>seu consultório?
        </h1>
        <p style={{ fontFamily: "'Inter', sans-serif", color: 'rgba(255,255,255,0.72)', fontSize: 17, lineHeight: 1.65, maxWidth: 460, margin: '0 auto 30px', textWrap: 'pretty' }}>
          10 perguntas rápidas. Sem enrolação. No final você recebe o seu Score de Maturidade Gestora, um número honesto que mostra onde você está.
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'center', marginBottom: 34 }}>
          <Chip>⏱ 10 minutos</Chip>
          <Chip>✓ 100% gratuito</Chip>
          <Chip>🔒 Sem cartão</Chip>
        </div>
        <TealButton onClick={onStart} style={{ padding: '18px 36px', fontSize: 17 }}>
          Iniciar diagnóstico {Icon.arrow('#fff', 18)}
        </TealButton>
        <p style={{ fontFamily: "'Inter', sans-serif", color: 'rgba(255,255,255,0.45)', fontSize: 13, margin: '20px auto 0', maxWidth: 380, lineHeight: 1.55 }}>
          Sem resposta certa ou errada. Quanto mais honesto, mais útil o resultado.
        </p>
      </div>

      <div style={{ marginTop: 40, paddingTop: 24, borderTop: '1px solid rgba(255,255,255,0.10)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14 }}>
        <div style={{ width: 44, height: 44, borderRadius: '50%', flexShrink: 0, border: `1.5px solid ${COLORS.gold}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: 16, color: COLORS.gold }}>JF</div>
        <div style={{ textAlign: 'left' }}>
          <div style={{ fontFamily: "'Inter', sans-serif", color: COLORS.white, fontSize: 14, fontWeight: 600 }}>Jorge Ferreira · fundador da Praxys</div>
          <div style={{ fontFamily: "'Inter', sans-serif", color: 'rgba(255,255,255,0.5)', fontSize: 12.5 }}>médico, usa o sistema no próprio consultório</div>
        </div>
      </div>
    </ScreenFade>
  </div>
);

/* ═══════════════ TELA 1 · PERGUNTAS ═══════════════ */
const QuestionScreen = ({ index, total, answers, onAnswer, onNext, onBack }) => {
  const Q = QUESTIONS[index];
  const selected = answers[index];
  const pct = Math.round(((index) / total) * 100);
  const [optsIn, setOptsIn] = useState(false);

  useEffect(() => {
    setOptsIn(false);
    const t = setTimeout(() => setOptsIn(true), 30);
    return () => clearTimeout(t);
  }, [index]);

  const handleSelect = (val) => {
    onAnswer(index, val);
    if (isMobile()) {
      setTimeout(() => onNext(), 500);
    }
  };

  return (
    <div style={{ minHeight: '100svh', background: COLORS.ivory, display: 'flex', flexDirection: 'column' }}>
      {/* Progress bar */}
      <div style={{ position: 'sticky', top: 0, zIndex: 50, background: COLORS.navy, padding: '16px 20px' }}>
        <div style={{ maxWidth: 620, margin: '0 auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
            <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, fontWeight: 500, color: 'rgba(255,255,255,0.7)' }}>Pergunta {index + 1} de {total}</span>
            <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, fontWeight: 700, color: COLORS.teal }}>{Math.round(((index + 1) / total) * 100)}%</span>
          </div>
          <div style={{ height: 4, background: 'rgba(255,255,255,0.14)', borderRadius: 999, overflow: 'hidden' }}>
            <div style={{ height: '100%', width: `${((index + 1) / total) * 100}%`, background: COLORS.teal, borderRadius: 999, transition: 'width 0.5s cubic-bezier(0.4,0,0.2,1)' }}/>
          </div>
        </div>
      </div>

      {/* Question body */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '36px 20px 28px', maxWidth: 620, margin: '0 auto', width: '100%' }}>
        <ScreenFade keyId={index}>
          {/* Block badge */}
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, marginBottom: 18 }}>
            <span style={{ width: 7, height: 7, borderRadius: '50%', background: COLORS.teal }}/>
            <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: COLORS.muted }}>{Q.block}</span>
          </div>

          <h2 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, color: COLORS.navy, fontSize: 'clamp(24px, 5.5vw, 34px)', lineHeight: 1.2, letterSpacing: '-0.01em', margin: '0 0 10px', textWrap: 'pretty' }}>{Q.q}</h2>
          <p style={{ fontFamily: "'Inter', sans-serif", color: COLORS.muted, fontSize: 15, lineHeight: 1.55, margin: '0 0 28px', textWrap: 'pretty' }}>{Q.detail}</p>

          {/* Options */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {Q.options.map((opt, i) => {
              const sel = selected === i;
              const letter = ['A', 'B', 'C'][i];
              return (
                <button key={i} onClick={() => handleSelect(i)}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 14, textAlign: 'left',
                    width: '100%', padding: '16px 18px', cursor: 'pointer',
                    background: sel ? 'rgba(0,184,150,0.06)' : COLORS.white,
                    border: `1.5px solid ${sel ? COLORS.teal : COLORS.border}`,
                    borderRadius: 10, fontFamily: "'Inter', sans-serif",
                    opacity: optsIn ? 1 : 0,
                    transform: optsIn ? 'translateX(0)' : 'translateX(-16px)',
                    transition: `opacity 0.45s ease ${i * 60}ms, transform 0.45s ease ${i * 60}ms, border-color 0.2s ease, background 0.2s ease`,
                  }}>
                  <span style={{
                    width: 32, height: 32, borderRadius: '50%', flexShrink: 0,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 14, fontWeight: 700,
                    background: sel ? COLORS.teal : 'transparent',
                    color: sel ? COLORS.white : COLORS.muted,
                    border: sel ? 'none' : `1.5px solid ${COLORS.border}`,
                    transition: 'all 0.2s ease',
                  }}>{letter}</span>
                  <span style={{ fontSize: 15.5, fontWeight: 500, color: COLORS.charcoal, lineHeight: 1.4 }}>{opt}</span>
                </button>
              );
            })}
          </div>

          {/* Nav row */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 26, minHeight: 52 }}>
            <button onClick={onBack} disabled={index === 0}
              style={{ background: 'none', border: 'none', cursor: index === 0 ? 'default' : 'pointer', fontFamily: "'Inter', sans-serif", fontSize: 14, fontWeight: 500, color: index === 0 ? 'transparent' : COLORS.muted, padding: '8px 4px' }}>
              ← Voltar
            </button>
            {selected != null && (
              <div style={{ opacity: 0, animation: 'diagFadeIn 0.4s ease forwards' }}>
                <TealButton onClick={onNext}>
                  {index === total - 1 ? 'Ver resultado' : 'Próxima'} {Icon.arrow('#fff', 16)}
                </TealButton>
              </div>
            )}
          </div>
        </ScreenFade>
      </div>
    </div>
  );
};

Object.assign(window, { IntroScreen, QuestionScreen, isMobile });
