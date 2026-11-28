// praxys-diag-result.jsx: Result, Lead Capture, Thank You + root App
const { useState, useEffect } = React;

/* ── Result list block ───────────────────────────────────────── */
const ResultGroup = ({ title, items, icon, iconColor, iconBg }) => {
  if (!items.length) return null;
  return (
    <div style={{ marginBottom: 28 }}>
      <h3 style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: COLORS.muted, margin: '0 0 14px' }}>{title}</h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {items.map((it, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 13, background: COLORS.white, border: `1.5px solid ${COLORS.border}`, borderRadius: 10, padding: '14px 16px' }}>
            <span style={{ width: 30, height: 30, borderRadius: 8, flexShrink: 0, background: iconBg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{icon(iconColor, 16)}</span>
            <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 15, fontWeight: 500, color: COLORS.charcoal }}>{it.dim}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

/* ═══════════════ TELA 2 · RESULTADO ═══════════════ */
const ResultScreen = ({ answers, onCTA, onRestart }) => {
  const score = answers.reduce((s, a) => s + (a ?? 0), 0);
  const lvl = levelFor(score);
  const lc = colorFor(lvl.key);

  const strong  = QUESTIONS.filter((q, i) => answers[i] === 2);
  const blind   = QUESTIONS.filter((q, i) => answers[i] === 0);
  const partial = QUESTIONS.filter((q, i) => answers[i] === 1);

  return (
    <div style={{ minHeight: '100svh', background: COLORS.ivory }}>
      {/* Hero navy */}
      <div style={{ background: COLORS.navy, position: 'relative', overflow: 'hidden', padding: '52px 20px 56px' }}>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: COLORS.gold }}/>
        <DotGrid opacity={0.4}/>
        <ScreenFade keyId="result-hero" style={{ position: 'relative', maxWidth: 620, margin: '0 auto', textAlign: 'center' }}>
          <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 12.5, fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.5)', marginBottom: 18 }}>Score de Maturidade Gestora</div>
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'center', gap: 6, marginBottom: 20 }}>
            <span style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: 'clamp(72px, 20vw, 110px)', lineHeight: 0.9, color: COLORS.white }}>{score}</span>
            <span style={{ fontFamily: "'Playfair Display', serif", fontWeight: 400, fontSize: 34, color: 'rgba(255,255,255,0.4)' }}>/20</span>
          </div>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '7px 16px', borderRadius: 999, background: lvl.badgeBg, marginBottom: 20 }}>
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: lvl.badgeText }}/>
            <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', color: lvl.badgeText }}>{lvl.title}</span>
          </div>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, color: COLORS.white, fontSize: 'clamp(26px, 6vw, 38px)', lineHeight: 1.18, margin: '0 0 16px', textWrap: 'pretty' }}>{lvl.title}</h1>
          <p style={{ fontFamily: "'Inter', sans-serif", color: 'rgba(255,255,255,0.7)', fontSize: 16, lineHeight: 1.65, maxWidth: 520, margin: '0 auto', textWrap: 'pretty' }}>{lvl.desc}</p>
        </ScreenFade>
      </div>

      {/* Body ivory */}
      <div style={{ maxWidth: 620, margin: '0 auto', padding: '44px 20px 56px' }}>
        <ScreenFade keyId="result-body">
          <ResultGroup title="Você já tem controle sobre" items={strong}  icon={Icon.check}  iconColor={COLORS.green} iconBg="rgba(5,150,105,0.10)"/>
          <ResultGroup title="Seus pontos cegos"          items={blind}   icon={Icon.alert}  iconColor={COLORS.red}   iconBg="rgba(220,38,38,0.10)"/>
          <ResultGroup title="Conhecimento parcial"       items={partial} icon={Icon.adjust} iconColor={COLORS.amber} iconBg="rgba(217,119,6,0.10)"/>

          {/* Insight card navy */}
          <div style={{ background: COLORS.navy, borderRadius: 14, padding: '28px 26px', position: 'relative', overflow: 'hidden', margin: '14px 0 16px' }}>
            <DotGrid opacity={0.3}/>
            <div style={{ position: 'relative' }}>
              <GoldRule w={32} h={2} mb={16}/>
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontStyle: 'italic', fontWeight: 400, color: COLORS.white, fontSize: 22, margin: '0 0 12px' }}>O que isso significa na prática</h3>
              <p style={{ fontFamily: "'Inter', sans-serif", color: 'rgba(255,255,255,0.72)', fontSize: 15.5, lineHeight: 1.7, margin: 0, textWrap: 'pretty' }}>{lvl.insight}</p>
            </div>
          </div>

          {/* Next step card teal tint */}
          <div style={{ background: 'rgba(0,184,150,0.06)', border: `1.5px solid rgba(0,184,150,0.25)`, borderRadius: 14, padding: '24px 24px', marginBottom: 30 }}>
            <h3 style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: COLORS.tealDark, margin: '0 0 10px' }}>Próximo passo</h3>
            <p style={{ fontFamily: "'Inter', sans-serif", color: COLORS.charcoal, fontSize: 15.5, lineHeight: 1.7, margin: 0, textWrap: 'pretty' }}>{lvl.next}</p>
          </div>

          <TealButton onClick={onCTA} full style={{ marginBottom: 16 }}>
            Receber meu diagnóstico por e-mail {Icon.arrow('#fff', 17)}
          </TealButton>
          <button onClick={onRestart} style={{ display: 'block', margin: '0 auto', background: 'none', border: 'none', cursor: 'pointer', fontFamily: "'Inter', sans-serif", fontSize: 14, color: COLORS.muted, padding: 8 }}>Refazer diagnóstico</button>
        </ScreenFade>
      </div>
    </div>
  );
};

/* ═══════════════ TELA 3 · CAPTURA DE LEAD ═══════════════ */
const COMMUNITY_LINK = 'https://wa.me/5521999426534?text=' + encodeURIComponent('Olá! Fiz o diagnóstico no site e quero agendar uma demonstração do Praxys Assistant. (site/diagnostico)');

/* ── Tela de e-mail no início (opcional) ── */
const EmailGateScreen = ({ email, setEmail, onNext }) => {
  const valid = EMAIL_RE.test(email.trim());
  return (
    <div style={{ minHeight: '100svh', background: COLORS.navy, position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 20px' }}>
      <DotGrid/>
      <ScreenFade keyId="emailgate" style={{ position: 'relative', width: '100%', maxWidth: 440, textAlign: 'center' }}>
        <div style={{ width: 56, height: 56, borderRadius: 14, background: 'rgba(0,184,150,0.15)', border: `2px solid ${COLORS.teal}`, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 22px' }}>{Icon.mail(COLORS.teal, 28)}</div>
        <h2 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, color: COLORS.white, fontSize: 'clamp(24px, 6vw, 32px)', lineHeight: 1.2, margin: '0 0 12px' }}>Onde enviamos o<br/>seu diagnóstico?</h2>
        <p style={{ fontFamily: "'Inter', sans-serif", color: 'rgba(255,255,255,0.65)', fontSize: 15, lineHeight: 1.65, margin: '0 0 26px', textWrap: 'pretty' }}>
          Ao final das 10 perguntas, você recebe o diagnóstico completo (score, pontos cegos e próximos passos) direto no seu e-mail.
        </p>
        <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="seu@email.com" inputMode="email" autoComplete="email"
          style={{ width: '100%', padding: '15px 16px', borderRadius: 10, border: '1.5px solid rgba(255,255,255,0.2)', background: 'rgba(255,255,255,0.06)', fontFamily: "'Inter', sans-serif", fontSize: 16, color: COLORS.white, outline: 'none', boxSizing: 'border-box', textAlign: 'center', marginBottom: 16 }}/>
        <TealButton onClick={() => valid && onNext()} full disabled={!valid}>
          Começar o diagnóstico {Icon.arrow('#fff', 17)}
        </TealButton>
        <button onClick={onNext} style={{ display: 'block', width: '100%', textAlign: 'center', marginTop: 16, background: 'none', border: 'none', cursor: 'pointer', fontFamily: "'Inter', sans-serif", fontSize: 14, color: 'rgba(255,255,255,0.5)', padding: 6 }}>Prefiro não informar agora →</button>
        <p style={{ fontFamily: "'Inter', sans-serif", color: 'rgba(255,255,255,0.35)', fontSize: 12, margin: '16px 0 0' }}>🔒 Seus dados não são compartilhados com terceiros.</p>
      </ScreenFade>
    </div>
  );
};

/* Eventos do funil: contador + GA4 + Meta (praxys-tracking.js). Best-effort, nunca quebra o fluxo */
const track = (ev) => { try { window.praxysTrack && window.praxysTrack(ev); } catch (e) {} };
const origemLead = () => { try { return window.praxysOrigem ? window.praxysOrigem() : {}; } catch (e) { return {}; } };

/* Linhas de resposta em texto, reaproveitadas no registro e no e-mail do lead */
const linhasRespostas = (answers) => (answers || []).map((a, i) => {
  const q = QUESTIONS[i];
  if (!q) return '';
  return `• ${q.dim}: ${a != null ? q.options[a] : '(não respondida)'}`;
}).filter(Boolean).join('\n');

/* VIA PRINCIPAL: servidor próprio: grava o lead em arquivo + notifica contato@ */
const postServidor = async (data) => {
  const res = await fetch('registrar-lead.php', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      nome: data.name,
      email: data.email,
      whatsapp: data.phone,
      score: data.scoreLabel,
      nivel: data.level,
      origem: 'Diagnóstico',
      respostas: linhasRespostas(data.answersArr),
      ...origemLead(),
    }),
  });
  const j = await res.json().catch(() => ({}));
  if (!res.ok || j.ok !== true) throw new Error('servidor-fail');
};

/* REDUNDÂNCIA: FormSubmit. Exige header Referer, falha em modo anônimo e
   com extensões de privacidade, por isso nunca é a via principal.
   Leva SÓ nome, contato e pontuação, SEM as respostas e sem o nível
   (decisão do Jorge, 26/10/2026; Política v1.3, item 3.4). */
const postFormSubmit = (data) => {
  try {
    fetch('https://formsubmit.co/ajax/contato@praxys.med.br', {
      method: 'POST', keepalive: true,
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        nome: data.name,
        email: data.email,
        whatsapp: data.phone || '(não informado)',
        pontuacao: data.scoreLabel,
        _replyto: data.email,
        _subject: `Novo diagnóstico Praxys: ${data.name} (${data.scoreLabel})`,
        _captcha: 'false',
        _template: 'table',
      }),
    }).catch(() => {});
  } catch (e) {}
};

/* Salva o lead: servidor próprio com 1 retry; FormSubmit em paralelo.
   Só lança erro se o servidor falhar nas duas tentativas. */
const saveLead = async (data) => {
  postFormSubmit(data);                       // redundância, sem bloquear
  try {
    await postServidor(data);
  } catch (e) {
    await new Promise(r => setTimeout(r, 1500));
    await postServidor(data);
  }
};

/* Envia o diagnóstico para o e-mail do lead via servidor próprio (PHP) */
const sendDiagEmail = (data) => {
  const linhas = linhasRespostas(data.answersArr);
  return fetch('enviar-diagnostico.php', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      nome: data.name,
      email: data.email,
      score: parseInt(data.scoreLabel, 10),
      nivel: data.level,
      respostas: linhas,
    }),
  }).then(r => { if (!r.ok) track('diag_mail_fail'); })
    .catch(() => track('diag_mail_fail'));
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const LeadScreen = ({ onSubmit, onSkip, score, answers, initialEmail }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState(initialEmail || '');
  const [phone, setPhone] = useState('');
  const [saving, setSaving] = useState(false);
  const [sendError, setSendError] = useState(false);
  const emailValid = EMAIL_RE.test(email.trim());
  const phoneDigits = phone.replace(/\D/g, '');
  const phoneOk = phone.trim() === '' || phoneDigits.length >= 10;
  const valid = name.trim().length > 1 && emailValid && phoneOk;
  const lvl = levelFor(score);

  const handleSubmit = async () => {
    if (!valid || saving) return;
    setSaving(true);
    setSendError(false);
    // Monta as 10 respostas em texto legível: "P1 · Volume de atendimentos": "resposta escolhida (2/2)"
    const respostas = {};
    (answers || []).forEach((a, i) => {
      const q = QUESTIONS[i];
      if (!q) return;
      const chosen = a != null ? q.options[a] : '(não respondida)';
      respostas[`P${i + 1} · ${q.dim}`] = `${chosen}${a != null ? ` (${a}/2)` : ''}`;
    });
    const data = { name: name.trim(), email: email.trim(), phone: phone.trim(), scoreLabel: `${score}/20`, level: lvl.title, respostas, answersArr: answers };
    try {
      await saveLead(data);            // notificação p/ a equipe (com retry)
      sendDiagEmail(data);             // diagnóstico p/ o lead (fire-and-forget)
      track('diag_lead_ok');
      setSaving(false);
      onSubmit(data);
    } catch (e) {
      track('diag_lead_fail');
      setSaving(false);
      setSendError(true);              // lead NÃO se perde em silêncio
    }
  };

  const waFallback = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Olá! Sou ${name.trim() || '[meu nome]'}. Fiz o diagnóstico Praxys e obtive ${score}/20 · ${lvl.title}. O envio do formulário falhou, então estou te chamando direto. Meu e-mail: ${email.trim()}`)}`;

  return (
    <div style={{ minHeight: '100svh', background: COLORS.ivory, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 20px' }}>
      <ScreenFade keyId="lead" style={{ width: '100%', maxWidth: 460 }}>
        <div style={{ background: COLORS.white, border: `1.5px solid ${COLORS.border}`, borderRadius: 16, padding: '38px 32px', boxShadow: '0 4px 30px rgba(13,27,62,0.06)' }}>
          <div style={{ width: 56, height: 56, borderRadius: 14, background: COLORS.teal, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 22px' }}>{Icon.mail('#fff', 30)}</div>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, color: COLORS.navy, fontSize: 26, textAlign: 'center', margin: '0 0 10px', lineHeight: 1.2 }}>Receba seu diagnóstico completo por e-mail</h2>
          <p style={{ fontFamily: "'Inter', sans-serif", color: COLORS.muted, fontSize: 15, textAlign: 'center', lineHeight: 1.6, margin: '0 0 26px', textWrap: 'pretty' }}>Score, pontos cegos, suas respostas e o próximo passo recomendado, tudo no seu e-mail, para consultar quando quiser.</p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginBottom: 22 }}>
            <label style={labelStyle}>Nome
              <input value={name} onChange={e => setName(e.target.value)} placeholder="Nome completo" required
                style={inputStyle}/>
            </label>
            <label style={labelStyle}>E-mail
              <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="seu@email.com" required inputMode="email" autoComplete="email"
                style={{ ...inputStyle, borderColor: email && !emailValid ? '#dc2626' : COLORS.border }}/>
              {email && !emailValid && (
                <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, color: '#dc2626', marginTop: 4, display: 'block' }}>Digite um e-mail válido</span>
              )}
            </label>
            <label style={labelStyle}>WhatsApp <span style={{ fontWeight: 400, color: COLORS.muted }}>(opcional)</span>
              <input value={phone} onChange={e => setPhone(e.target.value)} placeholder="Com DDD, para contato direto" inputMode="tel" autoComplete="tel"
                style={{ ...inputStyle, borderColor: phone && !phoneOk ? '#dc2626' : COLORS.border }}/>
              <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, color: COLORS.muted, marginTop: 4, display: 'block' }}>Se preferir, deixe seu WhatsApp para receber contato direto da Praxys.</span>
            </label>
          </div>

          <TealButton onClick={handleSubmit} full disabled={!valid || saving}>
            {saving
              ? <span style={{ opacity: 0.8 }}>Enviando…</span>
              : <>{Icon.mail('#fff', 20)} {sendError ? 'Tentar enviar de novo' : 'Receber meu diagnóstico por e-mail'}</>}
          </TealButton>

          {sendError && (
            <div style={{ marginTop: 14, padding: '14px 16px', borderRadius: 10, background: 'rgba(220,38,38,0.06)', border: '1.5px solid rgba(220,38,38,0.3)' }}>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 13.5, color: '#b91c1c', lineHeight: 1.6, margin: '0 0 10px', textWrap: 'pretty' }}>
                Não conseguimos registrar seus dados agora. Tente de novo em instantes, ou fale direto com a Praxys:
              </p>
              <WaButton href={waFallback} full>{Icon.whatsapp('#fff', 18)} Enviar meu resultado pelo WhatsApp</WaButton>
            </div>
          )}

          <button onClick={onSkip} style={{ display: 'block', width: '100%', textAlign: 'center', marginTop: 16, background: 'none', border: 'none', cursor: 'pointer', fontFamily: "'Inter', sans-serif", fontSize: 14, color: COLORS.muted, padding: 6 }}>Continuar sem receber por e-mail</button>
          <p style={{ fontFamily: "'Inter', sans-serif", color: COLORS.muted, opacity: 0.7, fontSize: 12, textAlign: 'center', margin: '16px 0 0' }}>🔒 Seus dados não são compartilhados com terceiros.</p>
        </div>
      </ScreenFade>
    </div>
  );
};
const inputStyle = {
  width: '100%', padding: '14px 16px', borderRadius: 10, marginTop: 6,
  border: `1.5px solid ${COLORS.border}`, fontFamily: "'Inter', sans-serif",
  fontSize: 15.5, color: COLORS.charcoal, outline: 'none', boxSizing: 'border-box',
};
const labelStyle = {
  display: 'block', fontFamily: "'Inter', sans-serif", fontSize: 13,
  fontWeight: 600, color: COLORS.navy, letterSpacing: '.01em',
};

/* ═══════════════ TELA 4 · OBRIGADO ═══════════════ */
const ThankScreen = ({ lead, score, onRestart }) => {
  const lvl = levelFor(score);
  const firstName = lead?.name ? lead.name.split(' ')[0] : '';
  const msg = encodeURIComponent(`Olá! Sou ${lead?.name || '[meu nome]'}. Fiz o diagnóstico Práxys e obtive ${score}/20 · ${lvl.title}. Gostaria de receber orientação personalizada para o meu consultório.`);
  const waHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`;

  return (
    <div style={{ minHeight: '100svh', background: COLORS.navy, position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 20px' }}>
      <DotGrid/>
      <ScreenFade keyId="thank" style={{ position: 'relative', width: '100%', maxWidth: 480, textAlign: 'center' }}>
        <div style={{ width: 72, height: 72, borderRadius: '50%', background: 'rgba(0,184,150,0.15)', border: `2px solid ${COLORS.teal}`, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 26px' }}>{Icon.check(COLORS.teal, 34)}</div>
        <h1 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, color: COLORS.white, fontSize: 'clamp(28px, 7vw, 40px)', lineHeight: 1.15, margin: '0 0 16px' }}>
          {lead?.email ? 'Diagnóstico enviado!' : (firstName ? `Perfeito, ${firstName}!` : 'Diagnóstico concluído!')}
        </h1>
        <p style={{ fontFamily: "'Inter', sans-serif", color: 'rgba(255,255,255,0.72)', fontSize: 16.5, lineHeight: 1.65, maxWidth: 400, margin: '0 auto 32px', textWrap: 'pretty' }}>
          {lead?.email
            ? <>Seu diagnóstico completo foi enviado para <strong style={{ color: COLORS.white }}>{lead.email}</strong>. Se não aparecer em alguns minutos, confira a caixa de spam.</>
            : 'Seu resultado está na tela anterior. Quer ver o Praxys Assistant funcionando? Agende uma demonstração pelo WhatsApp.'}
        </p>

        {/* Comunidade: convite principal */}
        <WaButton href={COMMUNITY_LINK} full>{Icon.whatsapp('#fff', 20)} Agendar demonstração no WhatsApp</WaButton>

        {/* Falar direto no WhatsApp: secundário */}
        <a href={waHref} target="_blank" rel="noopener noreferrer"
          style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, marginTop: 14,
            padding: '14px 24px', borderRadius: 12, border: '1.5px solid rgba(255,255,255,0.18)',
            background: 'rgba(255,255,255,0.06)', color: COLORS.white, textDecoration: 'none',
            fontFamily: "'Inter', sans-serif", fontSize: 15, fontWeight: 600,
            transition: 'background 0.2s, border-color 0.2s' }}
          onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.12)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.35)'; }}
          onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.06)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.18)'; }}>
          {Icon.whatsapp('#25D366', 20)} Falar com a Praxys no WhatsApp
        </a>

        <button onClick={onRestart} style={{ display: 'block', margin: '20px auto 0', background: 'none', border: 'none', cursor: 'pointer', fontFamily: "'Inter', sans-serif", fontSize: 14, color: 'rgba(255,255,255,0.5)', padding: 8 }}>Refazer diagnóstico</button>
      </ScreenFade>
    </div>
  );
};

/* ═══════════════ ROOT APP ═══════════════ */
const DiagApp = () => {
  const [screen, setScreen] = useState('intro');   // intro | emailgate | quiz | result | lead | thank
  const [qIndex, setQIndex] = useState(0);
  const [answers, setAnswers] = useState(Array(QUESTIONS.length).fill(null));
  const [lead, setLead] = useState(null);
  const [email, setEmail] = useState('');

  useEffect(() => { window.scrollTo(0, 0); }, [screen, qIndex]);

  const score = answers.reduce((s, a) => s + (a ?? 0), 0);

  const setAnswer = (i, v) => setAnswers(prev => { const n = [...prev]; n[i] = v; return n; });
  const nextQ = () => { if (qIndex < QUESTIONS.length - 1) setQIndex(qIndex + 1); else { track('diag_finish'); setScreen('result'); } };
  const backQ = () => { if (qIndex > 0) setQIndex(qIndex - 1); };
  const restart = () => { setAnswers(Array(QUESTIONS.length).fill(null)); setQIndex(0); setLead(null); setEmail(''); setScreen('intro'); };

  if (screen === 'intro')     return <IntroScreen onStart={() => { track('diag_start'); setScreen('emailgate'); }}/>;
  if (screen === 'emailgate') return <EmailGateScreen email={email} setEmail={setEmail} onNext={() => { setScreen('quiz'); setQIndex(0); }}/>;
  if (screen === 'quiz')      return <QuestionScreen index={qIndex} total={QUESTIONS.length} answers={answers} onAnswer={setAnswer} onNext={nextQ} onBack={backQ}/>;
  if (screen === 'result')    return <ResultScreen answers={answers} onCTA={() => setScreen('lead')} onRestart={restart}/>;
  if (screen === 'lead')      return <LeadScreen score={score} answers={answers} initialEmail={email} onSubmit={(d) => { setLead(d); setScreen('thank'); }} onSkip={() => { track('diag_skip'); setScreen('thank'); }}/>;
  return <ThankScreen lead={lead} score={score} onRestart={restart}/>;
};

const diagRoot = ReactDOM.createRoot(document.getElementById('root'));
diagRoot.render(<DiagApp/>);
