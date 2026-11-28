// praxys-bottom.jsx: Quem conduz, Regras de acesso, FAQ, CTA final, Footer, App
const { useState } = React;

/* ── Quem está por trás ───────────────────────────────────────── */
const QuemSection = () => (
  <Section bg="#FFFFFF">
    <Reveal><Label>Quem está por trás</Label></Reveal>
    <Reveal delay={100}>
      <h2 style={{
        fontFamily: "'Newsreader','Georgia',serif",
        fontSize: 'clamp(28px, 5.5vw, 46px)', fontWeight: '300',
        lineHeight: '1.14', letterSpacing: '-0.015em',
        color: '#0C1B38', margin: '24px 0 24px', textWrap: 'pretty',
      }}>
        Um médico montou o espaço que queria ter.
      </h2>
    </Reveal>

    <Reveal delay={160}>
      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: '24px' }}>
        <div style={{ maxWidth: '260px' }}>
          <picture>
            <img src="assets/jorge-retrato.jpg" alt="Jorge Ferreira, fundador da Praxys"
              style={{ width: '100%', aspectRatio: '1/1', objectFit: 'cover', objectPosition: '45% 30%', borderRadius: '8px', display: 'block' }}/>
          </picture>
          <p style={{
            fontFamily: "'Instrument Sans',system-ui,sans-serif", fontSize: '12px',
            fontWeight: '600', color: '#41606B', margin: '10px 0 0',
            letterSpacing: '0.06em', textTransform: 'uppercase',
          }}>Jorge Ferreira · fundador da Praxys · médico, usa o sistema no próprio consultório</p>
        </div>
        <div>
          <p style={{ fontFamily: "'Instrument Sans',system-ui,sans-serif", fontSize: '16px', lineHeight: '1.78', color: '#41606B', margin: '0 0 16px', textWrap: 'pretty' }}>
            Sou médico e mantenho consultório próprio. Montei o Praxys Hub porque eu mesmo precisava dele: um lugar para gravar sem virar a sala de casa de cabeça para baixo, e uma sala para sentar com um colega e decidir um caso difícil com calma.
          </p>
          <p style={{ fontFamily: "'Instrument Sans',system-ui,sans-serif", fontSize: '16px', lineHeight: '1.78', color: '#41606B', margin: 0, textWrap: 'pretty' }}>
            O que existia era caro, longe, ou não entendia a rotina de quem atende. Então a estrutura foi pensada para o dia do médico: entra, resolve, sai.
          </p>
        </div>
      </div>
    </Reveal>

    <Reveal delay={240}>
      <div style={{ marginTop: '28px', background: '#F0EDE6', borderRadius: '8px', padding: '24px 28px', textAlign: 'center' }}>
        <p style={{ fontFamily: "'Newsreader','Georgia',serif", fontSize: '20px', fontStyle: 'italic', lineHeight: '1.5', color: '#0C1B38', margin: 0 }}>
          "O espaço é de médico para médico. Quem reserva a hora decide o que fazer com ela."
        </p>
      </div>
    </Reveal>
  </Section>
);

/* ── FAQ + CTA final ──────────────────────────────────────────── */
const FaqSection = ({ ctaHref }) => {
  const [open, setOpen] = useState(null);
  const faqs = [
    { q: 'Preciso ser médico para reservar?', a: 'Sim. O acesso é exclusivo para médicos formados, com CRM ativo conferido na hora da reserva.' },
    { q: 'Quanto custa a hora?', a: 'O valor muda conforme a sala e o tempo reservado, e cai bastante em horário fixo na semana. Chama no WhatsApp que a gente passa a tabela atual.' },
    { q: 'Posso levar o meu paciente?', a: 'Ainda não. Hoje o Hub é para gravação, aulas, mentoria e reunião de caso, sem atendimento a paciente.' },
    { q: 'Tem alguém para operar câmera e editar?', a: 'O estúdio já vem montado e a equipe do Lab deixa tudo pronto antes de você começar. Operação durante a gravação e edição são opcionais, combinadas à parte.' },
    { q: 'Posso ter um horário fixo toda semana?', a: 'Pode. É o formato indicado para quem grava com frequência. As condições do horário fixo são combinadas no WhatsApp.' },
    { q: 'Dá para gravar um curso inteiro de uma vez?', a: 'Dá. Nesse caso a reserva é por turno, não por hora, e o estúdio fica só seu naquele período.' },
    { q: 'A Praxys vira responsável pelo meu atendimento?', a: 'Não. A Praxys aluga a estrutura por hora. A decisão clínica é sempre do médico que reservou e dos colegas que ele convidar.' },
    { q: 'Onde fica?', a: 'Nova Iguaçu, RJ. O endereço completo e as orientações de chegada vão na confirmação da reserva.' },
  ];

  return (
    <Section bg="#F7F5F0" id="faq">
      <Reveal><Label>Perguntas frequentes</Label></Reveal>
      <Reveal delay={100}>
        <h2 style={{ fontFamily: "'Newsreader','Georgia',serif", fontSize: 'clamp(28px, 5.5vw, 44px)', fontWeight: '300', lineHeight: '1.14', letterSpacing: '-0.015em', color: '#0C1B38', margin: '24px 0 36px' }}>
          Perguntas frequentes
        </h2>
      </Reveal>
      <div style={{ display: 'flex', flexDirection: 'column', marginBottom: '52px' }}>
        {faqs.map((f, i) => (
          <Reveal key={i} delay={i * 35}>
            <div style={{ borderTop: '1px solid #DFE3DB' }}>
              <button onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i} style={{
                width: '100%', textAlign: 'left', padding: '18px 0',
                background: 'transparent', border: 'none', cursor: 'pointer',
                display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '16px',
              }}>
                <span style={{ fontFamily: "'Instrument Sans',system-ui,sans-serif", fontSize: '15px', fontWeight: '500', color: '#0C1B38', lineHeight: '1.45', flex: 1 }}>{f.q}</span>
                <span style={{ fontSize: '20px', color: '#1A7A8C', flexShrink: 0, transform: open === i ? 'rotate(45deg)' : 'none', transition: 'transform 0.25s ease' }}>+</span>
              </button>
              {open === i && (
                <div style={{ paddingBottom: '18px' }}>
                  <p style={{ fontFamily: "'Instrument Sans',system-ui,sans-serif", fontSize: '15px', lineHeight: '1.72', color: '#41606B', margin: 0 }}>{f.a}</p>
                </div>
              )}
            </div>
          </Reveal>
        ))}
        <div style={{ borderTop: '1px solid #DFE3DB' }}/>
      </div>

      <Reveal delay={200}>
        <div style={{ background: '#0C1B38', borderRadius: '10px', padding: '40px 28px', textAlign: 'center' }}>
          <h3 style={{ fontFamily: "'Newsreader','Georgia',serif", fontSize: 'clamp(24px, 5vw, 36px)', fontWeight: '300', lineHeight: '1.25', color: '#FFFFFF', margin: '0 0 14px', textWrap: 'pretty' }}>
            Diga o dia. A gente separa a sala.
          </h3>
          <p style={{ fontFamily: "'Instrument Sans',system-ui,sans-serif", fontSize: '14px', color: 'rgba(255,255,255,0.55)', margin: '0 0 28px', lineHeight: '1.65' }}>
            Reserva por hora, por turno ou fixa na semana, para médicos com CRM ativo.
          </p>
          <a href={ctaHref} target="_blank" rel="noopener noreferrer" style={{
            display: 'block', textAlign: 'center',
            background: '#1A7A8C', color: '#FFFFFF',
            padding: '18px', borderRadius: '4px',
            fontFamily: "'Instrument Sans',system-ui,sans-serif",
            fontSize: '14px', fontWeight: '600', letterSpacing: '0.07em',
            textTransform: 'uppercase', textDecoration: 'none',
          }}>Reservar meu horário →</a>
        </div>
      </Reveal>
    </Section>
  );
};

/* ── Footer ───────────────────────────────────────────────────── */
const Footer = ({ ctaHref }) => (
  <footer style={{ background: '#07111E', padding: '60px 24px 44px' }}>
    <div style={{ maxWidth: '700px', margin: '0 auto' }}>
      <div style={{ marginBottom: '36px' }}><PraxysLogo variant="white" height={32}/></div>
      <p style={{ fontFamily: "'Instrument Sans',system-ui,sans-serif", fontSize: '12px', fontWeight: '500', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.3)', marginBottom: '32px' }}>
        Cuidado · Ensino · Pesquisa
      </p>
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '28px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
        <p style={{ fontFamily: "'Instrument Sans',system-ui,sans-serif", fontSize: '13px', color: 'rgba(255,255,255,0.4)', margin: 0, lineHeight: '1.7' }}>
          Praxys Hub<br/>Nova Iguaçu, RJ
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <a href="mailto:contato@praxys.med.br" style={{ fontFamily: "'Instrument Sans',system-ui,sans-serif", fontSize: '13px', color: 'rgba(255,255,255,0.45)', textDecoration: 'none' }}>contato@praxys.med.br</a>
          <a href="https://instagram.com/praxys.med" target="_blank" rel="noopener noreferrer" style={{ fontFamily: "'Instrument Sans',system-ui,sans-serif", fontSize: '13px', color: 'rgba(255,255,255,0.45)', textDecoration: 'none' }}>@praxys.med</a>
        </div>
        <div style={{ marginTop: '16px' }}>
          <a href={ctaHref} target="_blank" rel="noopener noreferrer" style={{
            display: 'inline-block',
            background: '#1A7A8C', color: '#FFFFFF',
            padding: '12px 24px', borderRadius: '4px',
            fontFamily: "'Instrument Sans',system-ui,sans-serif",
            fontSize: '13px', fontWeight: '600', letterSpacing: '0.07em',
            textTransform: 'uppercase', textDecoration: 'none',
          }}>Reservar hora →</a>
        </div>
        <p style={{ fontFamily: "'Instrument Sans',system-ui,sans-serif", fontSize: '12px', color: 'rgba(255,255,255,0.6)', margin: '12px 0 0', lineHeight: '1.65' }}>
          A Praxys aluga estrutura para médicos. Não marcamos consultas, não cobramos do paciente e não participamos da decisão clínica de quem reserva o espaço.<br/><br/>
          Médico responsável pelo espaço: Jorge Ferreira da Silva Júnior · MÉDICO · CRM-RJ 52.87337-3
        </p>
        <button type="button" data-ck-abre="" style={{ background: 'none', border: 0, padding: 0, margin: '4px 0 0', alignSelf: 'flex-start', fontFamily: "'Instrument Sans',system-ui,sans-serif", fontSize: '12px', color: 'rgba(255,255,255,0.6)', textDecoration: 'underline', cursor: 'pointer' }}>Cookies</button>
      </div>
    </div>
  </footer>
);

/* ── App ──────────────────────────────────────────────────────── */
const App = () => {
  const CTA = `https://wa.me/5521999426534?text=${encodeURIComponent('Olá! Sou médico e quero reservar um horário no Praxys Hub. Pode me passar horários livres e valores?')}`;
  return (
    <>
      <NavBar ctaHref={CTA}/>
      <HeroSection ctaHref={CTA}/>
      <QuadroSection ctaHref={CTA}/>
      <ParaQuemSection/>
      <ComoReservarSection/>
      <EspacoSection ctaHref={CTA}/>
      <QuemSection/>
      <FaqSection ctaHref={CTA}/>
      <Footer ctaHref={CTA}/>
    </>
  );
};

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App/>);
