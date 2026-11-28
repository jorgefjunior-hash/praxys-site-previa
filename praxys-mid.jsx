// praxys-mid.jsx: Como reservar, Segunda opinião conjunta, O espaço

/* ── Como reservar ────────────────────────────────────────────── */
const ComoReservarSection = () => {
  const passos = [
    { n: 1, title: 'Você diz o que vai fazer', text: 'Gravação, mentoria, discussão de caso ou avaliação conjunta. É isso que define a sala e o tempo que você precisa.' },
    { n: 2, title: 'A gente confirma seu CRM e o horário', text: 'Registro ativo conferido na hora da reserva. Você recebe o horário confirmado por escrito, com o endereço e o que já está montado na sala.' },
    { n: 3, title: 'Você chega e usa', text: 'Sala arrumada e equipamento montado no horário combinado. Se for gravação, a equipe do Lab deixa tudo pronto antes de você começar.' },
    { n: 4, title: 'Você sai com o material', text: 'A entrega dos arquivos da gravação é combinada na reserva. O que se discute na sala fica entre os médicos presentes.' },
  ];

  return (
    <Section bg="#FFFFFF" id="reserva">
      <Reveal><Label>Como reservar</Label></Reveal>
      <Reveal delay={100}>
        <h2 style={{
          fontFamily: "'Newsreader','Georgia',serif",
          fontSize: 'clamp(28px, 5.5vw, 46px)', fontWeight: '300',
          lineHeight: '1.14', letterSpacing: '-0.015em',
          color: '#0C1B38', margin: '24px 0 44px', textWrap: 'pretty',
        }}>
          Quatro passos, um deles é chegar.
        </h2>
      </Reveal>

      <div style={{ display: 'flex', flexDirection: 'column' }}>
        {passos.map((s, i) => (
          <Reveal key={i} delay={i * 70}>
            <div style={{
              display: 'flex', gap: '18px', padding: '22px 0',
              borderTop: '1px solid #D5D2CA',
            }}>
              <div style={{
                width: '36px', height: '36px', borderRadius: '50%', flexShrink: 0,
                background: i === passos.length - 1 ? '#0C1B38' : '#E0EFF2',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: "'Instrument Sans',system-ui,sans-serif",
                fontSize: '13px', fontWeight: '700',
                color: i === passos.length - 1 ? '#FFFFFF' : '#1A7A8C',
              }}>{s.n}</div>
              <div style={{ paddingTop: '6px' }}>
                <h3 style={{ fontFamily: "'Instrument Sans',system-ui,sans-serif", fontSize: '16px', fontWeight: '600', color: '#0C1B38', margin: '0 0 6px' }}>{s.title}</h3>
                <p style={{ fontFamily: "'Instrument Sans',system-ui,sans-serif", fontSize: '15px', lineHeight: '1.72', color: '#41606B', margin: 0, textWrap: 'pretty' }}>{s.text}</p>
              </div>
            </div>
          </Reveal>
        ))}
        <div style={{ borderTop: '1px solid #D5D2CA' }}/>
      </div>
    </Section>
  );
};

/* ── Segunda opinião em avaliação conjunta ────────────────────── */
const SegundaOpiniaoSection = ({ ctaHref }) => (
  <Section bg="#0C1B38" id="segunda-opiniao">
    <Reveal><Label color="rgba(255,255,255,0.45)">Avaliação conjunta</Label></Reveal>

    <Reveal delay={100}>
      <h2 style={{
        fontFamily: "'Newsreader','Georgia',serif",
        fontSize: 'clamp(30px, 6.5vw, 50px)', fontWeight: '300',
        lineHeight: '1.1', letterSpacing: '-0.018em',
        color: '#FFFFFF', margin: '24px 0 28px', textWrap: 'pretty',
      }}>
        Segunda opinião com o paciente na sala.{' '}
        <em style={{ color: '#5DC6D6', fontStyle: 'italic' }}>Não por mensagem.</em>
      </h2>
    </Reveal>

    <Reveal delay={180}>
      <p style={{ fontFamily: "'Instrument Sans',system-ui,sans-serif", fontSize: '17px', lineHeight: '1.78', color: 'rgba(255,255,255,0.72)', marginBottom: '24px', textWrap: 'pretty' }}>
        Aquele caso complexo que você revira há semanas. Em vez de mandar exames pelo WhatsApp e receber um palpite, você reserva a sala, marca o seu paciente e convida um colega com mais estrada na área. Os dois avaliam juntos, ao vivo, no mesmo ambiente.
      </p>
    </Reveal>

    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '32px' }}>
      {[
        'Você escolhe o colega que vai avaliar com você.',
        'A sala tem maca, tela para exames e tempo reservado só para esse caso.',
        'A conduta sai da conversa dos dois, com o paciente ali para perguntar.',
      ].map((txt, i) => (
        <Reveal key={i} delay={220 + i * 70}>
          <div style={{
            borderLeft: '2px solid #1A7A8C', padding: '14px 18px',
            background: 'rgba(255,255,255,0.04)', borderRadius: '0 4px 4px 0',
          }}>
            <p style={{ fontFamily: "'Instrument Sans',system-ui,sans-serif", fontSize: '15px', lineHeight: '1.65', color: 'rgba(255,255,255,0.8)', margin: 0 }}>{txt}</p>
          </div>
        </Reveal>
      ))}
    </div>

    <Reveal delay={420}>
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.12)', paddingTop: '26px', marginBottom: '28px' }}>
        <p style={{ fontFamily: "'Instrument Sans',system-ui,sans-serif", fontSize: '14px', lineHeight: '1.7', color: 'rgba(255,255,255,0.5)', margin: 0, textWrap: 'pretty' }}>
          Como funciona na prática: a Praxys aluga a estrutura por hora. O atendimento, o prontuário e a decisão clínica continuam sendo dos médicos que estão na sala. A Praxys não marca consulta, não cobra do paciente e não entra na conduta.
        </p>
      </div>
    </Reveal>

    <Reveal delay={460}>
      <Btn href={ctaHref} variant="teal" fullWidth>Marcar uma avaliação conjunta →</Btn>
    </Reveal>
  </Section>
);

/* ── O espaço ─────────────────────────────────────────────────── */
const EspacoSection = ({ ctaHref }) => {
  const fotos = [
    { src: 'espaco-consultorio', alt: 'Mesa de atendimento da sala clínica do Praxys Hub', cap: 'Sala clínica' },
    { src: 'espaco-maca', alt: 'Maca para exame na sala clínica do Praxys Hub', cap: 'Maca para exame' },
    { src: 'espaco-gravacao', alt: 'Câmeras e tripés montados no estúdio do Praxys Lab', cap: 'Set de gravação' },
    { src: 'espaco-cafe', alt: 'Copa com café do Praxys Hub', cap: 'Café' },
  ];

  return (
    <Section bg="#F7F5F0" id="espaco">
      <Reveal><Label>O espaço</Label></Reveal>
      <Reveal delay={100}>
        <h2 style={{
          fontFamily: "'Newsreader','Georgia',serif",
          fontSize: 'clamp(28px, 5.5vw, 46px)', fontWeight: '300',
          lineHeight: '1.14', letterSpacing: '-0.015em',
          color: '#0C1B38', margin: '24px 0 16px', textWrap: 'pretty',
        }}>
          Montado, limpo e pronto quando você chega.
        </h2>
      </Reveal>
      <Reveal delay={140}>
        <p style={{ fontFamily: "'Instrument Sans',system-ui,sans-serif", fontSize: '16px', lineHeight: '1.75', color: '#41606B', margin: '0 0 28px', textWrap: 'pretty' }}>
          Sala clínica, espaço de reunião e estúdio no mesmo endereço, em Nova Iguaçu. Na reserva você recebe o endereço completo e como chegar.
        </p>
      </Reveal>

      <Reveal delay={180}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '12px' }}>
          {fotos.map((f, i) => (
            <div key={i}>
              <picture>
                <source srcSet={`${f.src}.webp`} type="image/webp"/>
                <img src={`${f.src}.jpg`} alt={f.alt}
                  style={{ width: '100%', aspectRatio: '3/4', objectFit: 'cover', borderRadius: '8px', display: 'block' }}/>
              </picture>
              <p style={{
                fontFamily: "'Instrument Sans',system-ui,sans-serif", fontSize: '12px',
                fontWeight: '600', color: '#41606B', textAlign: 'center',
                margin: '10px 0 0', letterSpacing: '0.06em', textTransform: 'uppercase',
              }}>{f.cap}</p>
            </div>
          ))}
        </div>
      </Reveal>

      <Reveal delay={240}>
        <div style={{ marginTop: '32px' }}>
          <Btn href={ctaHref} variant="primary" fullWidth>Ver horários livres →</Btn>
        </div>
      </Reveal>
    </Section>
  );
};

Object.assign(window, { ComoReservarSection, SegundaOpiniaoSection, EspacoSection });
