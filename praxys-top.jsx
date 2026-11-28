// praxys-top.jsx: Nav, Hero, Quadro de horas, Para quem é
const { useState, useEffect } = React;

/* ── Nav ──────────────────────────────────────────────────────── */
const NavBar = ({ ctaHref }) => {
  const [scrolled, setScrolled] = useState(false);
  // Em tela estreita a barra não comporta o link de volta escrito por extenso
  // junto do logo e do botão: sobra só a seta, e o botão encurta.
  const [compact, setCompact] = useState(() => window.innerWidth < 460);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    const rs = () => setCompact(window.innerWidth < 460);
    window.addEventListener('scroll', fn, { passive: true });
    window.addEventListener('resize', rs);
    return () => { window.removeEventListener('scroll', fn); window.removeEventListener('resize', rs); };
  }, []);
  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 200,
      height: '66px', padding: '0 20px',
      background: scrolled ? 'rgba(10,20,46,0.96)' : '#0C1B38',
      backdropFilter: scrolled ? 'blur(14px)' : 'none',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      borderBottom: scrolled ? '1px solid rgba(255,255,255,0.07)' : 'none',
      transition: 'background 0.35s ease',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: compact ? '10px' : '16px', minWidth: 0 }}>
        <a href="index.html" style={{
          display: 'flex', alignItems: 'center', gap: '6px',
          fontFamily: "'Instrument Sans',system-ui,sans-serif",
          fontSize: '12px', fontWeight: '600', letterSpacing: '0.06em',
          color: 'rgba(255,255,255,0.55)', textDecoration: 'none',
          textTransform: 'uppercase', flexShrink: 0,
          transition: 'color 0.2s',
        }}
        onMouseEnter={e => e.currentTarget.style.color = '#fff'}
        onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.55)'}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"/></svg>
          {!compact && 'Praxys Hub'}
        </a>
        <PraxysLogo variant="white" height={compact ? 24 : 28}/>
      </div>
      <a href={ctaHref} target="_blank" rel="noopener noreferrer" style={{
        background: '#1A7A8C', color: '#FFFFFF',
        padding: '9px 18px', borderRadius: '4px',
        fontFamily: "'Instrument Sans',system-ui,sans-serif",
        fontSize: '12px', fontWeight: '600', letterSpacing: '0.08em',
        textTransform: 'uppercase', textDecoration: 'none', whiteSpace: 'nowrap',
        flexShrink: 0,
      }}>
        {compact ? 'Reservar' : 'Reservar hora'}
      </a>
    </nav>
  );
};

/* ── Hero ─────────────────────────────────────────────────────── */
const HeroSection = ({ ctaHref }) => {
  const [in_, setIn] = useState(false);
  useEffect(() => { const t = setTimeout(() => setIn(true), 80); return () => clearTimeout(t); }, []);

  const anim = (delay) => ({
    opacity: in_ ? 1 : 0,
    transform: in_ ? 'none' : 'translateY(28px)',
    transition: `opacity 0.85s ease ${delay}ms, transform 0.85s ease ${delay}ms`,
  });

  return (
    <section style={{ minHeight: '100svh', background: '#F7F5F0', paddingTop: '66px', display: 'flex', flexDirection: 'column' }}>
      {/* Faixa de acesso */}
      <div style={{
        background: '#0C1B38', padding: '10px 20px',
        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px',
      }}>
        <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#5DC6D6', flexShrink: 0 }}/>
        <span style={{
          fontFamily: "'Instrument Sans',system-ui,sans-serif",
          fontSize: '12px', fontWeight: '500', color: 'rgba(255,255,255,0.8)',
          letterSpacing: '0.05em', textAlign: 'center',
        }}>
          Espaço exclusivo para <strong style={{ color: '#FFFFFF' }}>médicos com CRM ativo</strong>
        </span>
      </div>

      {/* Conteúdo do hero */}
      <div style={{
        flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center',
        padding: '52px 24px 40px', maxWidth: '700px', margin: '0 auto', width: '100%',
      }}>
        <div style={anim(80)}>
          <Label color="#1A7A8C">Praxys Hub · Nova Iguaçu, RJ</Label>
        </div>

        <h1 style={{
          fontFamily: "'Newsreader','Georgia',serif",
          fontSize: 'clamp(40px, 9vw, 72px)',
          fontWeight: '300', lineHeight: '1.06', letterSpacing: '-0.02em',
          color: '#0C1B38', margin: '22px 0 26px',
          textWrap: 'pretty',
          ...anim(200),
        }}>
          Reserve a hora.<br/>
          <em style={{ fontStyle: 'italic', color: '#1A7A8C' }}>O espaço já está pronto.</em>
        </h1>

        <p style={{
          fontFamily: "'Instrument Sans',system-ui,sans-serif",
          fontSize: 'clamp(16px, 2.5vw, 18px)', lineHeight: '1.75',
          color: '#41606B', marginBottom: '36px', maxWidth: '52ch', textWrap: 'pretty',
          ...anim(360),
        }}>
          Estúdio de gravação, sala clínica e espaço de reunião que você usa por hora. Grave seu conteúdo, seu podcast ou sua aula, conduza uma mentoria, discuta um caso com outro médico. Você chega e usa.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', ...anim(480) }}>
          <a href={ctaHref} target="_blank" rel="noopener noreferrer" style={{
            display: 'block', textAlign: 'center',
            background: '#0C1B38', color: '#FFFFFF',
            padding: '18px 32px', borderRadius: '4px',
            fontFamily: "'Instrument Sans',system-ui,sans-serif",
            fontSize: '15px', fontWeight: '600', letterSpacing: '0.07em',
            textTransform: 'uppercase', textDecoration: 'none',
          }}>
            Ver horários no WhatsApp →
          </a>
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', padding: '6px',
          }}>
            <span style={{ fontFamily: "'Instrument Sans',system-ui,sans-serif", fontSize: '13px', color: '#7A9099', letterSpacing: '0.03em', textAlign: 'center' }}>
              Por hora, por turno ou com horário fixo na semana
            </span>
          </div>
        </div>
      </div>

      {/* Foto do espaço */}
      <div style={{ padding: '0 24px 0', ...anim(620) }}>
        <div style={{ maxWidth: '700px', margin: '0 auto' }}>
          <picture>
            <source srcSet="espaco-estudio.webp" type="image/webp"/>
            <img src="espaco-estudio.jpg" alt="Estúdio do Praxys Lab com mesa de podcast, microfones e iluminação"
              style={{ width: '100%', aspectRatio: '16/9', objectFit: 'cover', objectPosition: 'center 40%', borderRadius: '8px 8px 0 0', display: 'block' }}/>
          </picture>
        </div>
      </div>

      {/* Barra de credibilidade */}
      <div style={{ background: '#0C1B38', padding: '18px 24px' }}>
        <div style={{ maxWidth: '700px', margin: '0 auto', display: 'flex', flexWrap: 'wrap', gap: '20px', justifyContent: 'center' }}>
          {['Somente médicos formados', 'Estrutura pronta para gravar', 'Nova Iguaçu, RJ'].map(t => (
            <span key={t} style={{
              fontFamily: "'Instrument Sans',system-ui,sans-serif",
              fontSize: '11px', fontWeight: '500', letterSpacing: '0.14em',
              textTransform: 'uppercase', color: 'rgba(255,255,255,0.5)',
            }}>{t}</span>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ── Quadro de horas: o que cabe em uma reserva ───────────────── */
const QuadroSection = ({ ctaHref }) => {
  const [ativo, setAtivo] = useState(0);
  const blocos = [
    {
      hora: '1h',
      titulo: 'Conteúdo para redes sociais',
      texto: 'Câmera, luz e áudio montados. Você grava os vídeos da semana de uma vez, sem transformar o consultório em set.',
      local: 'Estúdio',
    },
    {
      hora: '2h',
      titulo: 'Seu podcast',
      texto: 'Mesa com microfones para você e seu convidado. Episódio gravado com imagem e som de estúdio.',
      local: 'Estúdio',
    },
    {
      hora: '2h',
      titulo: 'Aula ou curso curto',
      texto: 'Grave seus módulos com fundo limpo e som tratado. O material fica seu, pronto para vender ou ensinar.',
      local: 'Estúdio',
    },
    {
      hora: '1h',
      titulo: 'Mentoria entre médicos',
      texto: 'Sala reservada para você orientar, ou ser orientado por um colega mais experiente na sua área.',
      local: 'Sala clínica',
    },
    {
      hora: '2h',
      titulo: 'Discussão de casos clínicos',
      texto: 'Reúna colegas para discutir casos difíceis com tela, imagem e exames na mesa. Sem correria de corredor e sem identificar o paciente quando ele não está na sala.',
      local: 'Sala clínica',
    },
    {
      hora: '2h',
      titulo: 'Reunião de caso com um colega',
      texto: 'Reunião com um colega mais experiente para discutir a conduta de um caso, com exames na tela e sem identificar o paciente.',
      local: 'Sala clínica',
    },
  ];
  const b = blocos[ativo];

  return (
    <Section bg="#FFFFFF" id="usos">
      <Reveal><Label>O que cabe em uma reserva</Label></Reveal>
      <Reveal delay={100}>
        <h2 style={{
          fontFamily: "'Newsreader','Georgia',serif",
          fontSize: 'clamp(30px, 6vw, 50px)', fontWeight: '300',
          lineHeight: '1.12', letterSpacing: '-0.015em',
          color: '#0C1B38', margin: '24px 0 12px', textWrap: 'pretty',
        }}>
          Escolha o bloco. O resto já está montado.
        </h2>
      </Reveal>
      <Reveal delay={150}>
        <p style={{ fontFamily: "'Instrument Sans',system-ui,sans-serif", fontSize: '16px', lineHeight: '1.75', color: '#41606B', margin: '0 0 28px', textWrap: 'pretty' }}>
          Toque em um bloco para ver o que ele inclui.
        </p>
      </Reveal>

      {/* Grade de blocos */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '8px', marginBottom: '8px' }}>
        {blocos.map((bl, i) => {
          const on = i === ativo;
          return (
            <button key={i} onClick={() => setAtivo(i)} aria-pressed={on} style={{
              textAlign: 'left', cursor: 'pointer',
              background: on ? '#0C1B38' : '#F7F5F0',
              border: on ? '1px solid #0C1B38' : '1px solid #E2E0D8',
              borderRadius: '6px', padding: '16px 14px',
              transition: 'background 0.25s ease, border-color 0.25s ease, transform 0.25s ease',
              transform: on ? 'translateY(-2px)' : 'none',
            }}>
              <div style={{
                fontFamily: "'Newsreader','Georgia',serif", fontSize: '22px',
                color: on ? '#5DC6D6' : '#1A7A8C', lineHeight: 1, marginBottom: '8px',
              }}>{bl.hora}</div>
              <div style={{
                fontFamily: "'Instrument Sans',system-ui,sans-serif", fontSize: '13px',
                fontWeight: '600', lineHeight: '1.4',
                color: on ? '#FFFFFF' : '#0C1B38',
              }}>{bl.titulo}</div>
            </button>
          );
        })}
      </div>

      {/* Detalhe do bloco escolhido */}
      <div style={{
        border: '1px solid #E2E0D8', borderTop: 'none',
        borderRadius: '0 0 6px 6px', background: '#FAFAF7',
        padding: '24px 22px',
      }}>
        <div style={{
          fontFamily: "'Instrument Sans',system-ui,sans-serif", fontSize: '11px',
          fontWeight: '600', letterSpacing: '0.2em', textTransform: 'uppercase',
          color: '#1A7A8C', marginBottom: '10px',
        }}>{b.local} · reserva de {b.hora}</div>
        <h3 style={{
          fontFamily: "'Newsreader','Georgia',serif", fontSize: '24px', fontWeight: '400',
          color: '#0C1B38', margin: '0 0 10px', lineHeight: '1.25',
        }}>{b.titulo}</h3>
        <p style={{
          fontFamily: "'Instrument Sans',system-ui,sans-serif", fontSize: '16px',
          lineHeight: '1.72', color: '#41606B', margin: 0, textWrap: 'pretty',
        }}>{b.texto}</p>
      </div>

      <Reveal delay={120}>
        <div style={{ marginTop: '28px' }}>
          <Btn href={ctaHref} variant="teal" fullWidth>Quero reservar essa hora →</Btn>
        </div>
      </Reveal>
    </Section>
  );
};

/* ── Para quem é ──────────────────────────────────────────────── */
const ParaQuemSection = () => {
  const perfis = [
    {
      tag: 'Consultório próprio',
      title: 'Médico que produz conteúdo',
      body: 'Você quer aparecer bem sem montar estúdio em casa nem parar o consultório para gravar. Reserva a hora, grava o mês inteiro e volta a atender.',
    },
    {
      tag: 'Recém-formado',
      title: 'Médico no começo da carreira',
      body: 'Você quer discutir conduta com alguém mais experiente antes de decidir sozinho. Aqui você marca esse encontro e senta com o colega, com tempo e sem plateia.',
    },
    {
      tag: 'Especialista',
      title: 'Médico que ensina outros médicos',
      body: 'Você tem o que ensinar e precisa de sala e estúdio para mentorias, cursos curtos ou reuniões de caso com outros médicos.',
    },
  ];

  return (
    <Section bg="#F7F5F0">
      <Reveal><Label>Para quem é</Label></Reveal>
      <Reveal delay={100}>
        <h2 style={{
          fontFamily: "'Newsreader','Georgia',serif",
          fontSize: 'clamp(28px, 5.5vw, 46px)', fontWeight: '300',
          lineHeight: '1.14', letterSpacing: '-0.015em',
          color: '#0C1B38', margin: '24px 0 16px', textWrap: 'pretty',
        }}>
          Para médicos. Só para médicos.
        </h2>
      </Reveal>
      <Reveal delay={140}>
        <p style={{ fontFamily: "'Instrument Sans',system-ui,sans-serif", fontSize: '16px', lineHeight: '1.75', color: '#41606B', margin: '0 0 36px', textWrap: 'pretty' }}>
          O acesso é para quem já tem CRM ativo. Na reserva a gente confere o registro, e é só isso.
        </p>
      </Reveal>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {perfis.map((p, i) => (
          <Reveal key={i} delay={i * 90}>
            <div style={{
              border: '1px solid #DFE3DB', borderRadius: '8px',
              padding: '26px', background: '#FFFFFF',
            }}>
              <div style={{
                fontFamily: "'Instrument Sans',system-ui,sans-serif",
                fontSize: '11px', fontWeight: '600', letterSpacing: '0.2em',
                textTransform: 'uppercase', color: '#1A7A8C', marginBottom: '10px',
              }}>{p.tag}</div>
              <h3 style={{
                fontFamily: "'Newsreader','Georgia',serif",
                fontSize: '21px', fontWeight: '400', color: '#0C1B38',
                margin: '0 0 10px', lineHeight: '1.3',
              }}>{p.title}</h3>
              <p style={{
                fontFamily: "'Instrument Sans',system-ui,sans-serif",
                fontSize: '15px', lineHeight: '1.72', color: '#41606B',
                margin: 0, textWrap: 'pretty',
              }}>{p.body}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
};

Object.assign(window, { NavBar, HeroSection, QuadroSection, ParaQuemSection });
