// praxys-diag-data.jsx: colors, questions, level logic
const COLORS = {
  navy:     '#0D1B3E',
  navyDark: '#070F24',
  teal:     '#00B896',
  tealDark: '#009d80',
  gold:     '#B8933A',
  ivory:    '#F7F8FA',
  charcoal: '#1A1F2E',
  muted:    '#6B7280',
  border:   '#E4E9F0',
  white:    '#ffffff',
  red:      '#DC2626',
  amber:    '#D97706',
  green:    '#059669',
  blue:     '#2563EB',
};

const QUESTIONS = [
  {
    block: 'Bloco A · Volume e Receita', dim: 'Volume de atendimentos',
    q: 'Quantas consultas você faz por semana em média?',
    detail: 'Pense em uma semana normal, sem eventos especiais.',
    options: [
      'Varia muito, não tenho um número claro',
      'Sei aproximado ("umas 15", "umas 20")',
      'Sei o número exato toda semana',
    ],
  },
  {
    block: 'Bloco A · Volume e Receita', dim: 'Precificação da consulta',
    q: 'Quanto você cobra por consulta particular hoje?',
    detail: 'Se tiver valores diferentes, considere o mais frequente.',
    options: [
      'Não tenho um valor definido com clareza',
      'Tenho um valor, mas foi definido intuitivamente',
      'Defini com base em critérios (custos, mercado, hora)',
    ],
  },
  {
    block: 'Bloco A · Volume e Receita', dim: 'Faturamento mensal',
    q: 'Você sabe qual foi seu faturamento total no mês passado?',
    detail: 'Faturamento = tudo que entrou, antes de qualquer custo.',
    options: [
      'Não sei, não acompanho esse número',
      'Tenho uma ideia aproximada',
      'Sei o valor exato e acompanho todo mês',
    ],
  },
  {
    block: 'Bloco B · Custos e Margem', dim: 'Controle de custos fixos',
    q: 'Você consegue listar seus principais custos fixos mensais?',
    detail: 'Aluguel, funcionários, sistemas, materiais, mesmo que de cabeça.',
    options: [
      'Não tenho essa lista clara',
      'Sei alguns, mas não tenho a lista completa',
      'Tenho a lista completa e atualizada',
    ],
  },
  {
    block: 'Bloco B · Custos e Margem', dim: 'Custo por consulta',
    q: 'Você sabe qual é o seu custo por consulta?',
    detail: 'Quanto você gasta para atender um paciente, considerando todos os custos.',
    options: [
      'Nunca calculei isso',
      'Tenho uma ideia, mas não calculei formalmente',
      'Calculo e acompanho regularmente',
    ],
  },
  {
    block: 'Bloco B · Custos e Margem', dim: 'Margem de lucro real',
    q: 'Você tem clareza sobre a sua margem de lucro real?',
    detail: 'O que realmente sobra para você depois de pagar tudo.',
    options: [
      'Não sei o que sobra de verdade',
      'Acho que sei, mas sem certeza',
      'Calculo e acompanho mensalmente',
    ],
  },
  {
    block: 'Bloco C · Aquisição de Pacientes', dim: 'Origem dos pacientes',
    q: 'Você sabe de onde vêm seus pacientes hoje?',
    detail: 'Indicação, Google, Instagram, convênio, base antiga...',
    options: [
      'Não tenho essa informação',
      'Tenho uma ideia por intuição',
      'Meço e registro as origens formalmente',
    ],
  },
  {
    block: 'Bloco C · Aquisição de Pacientes', dim: 'Retorno do marketing',
    q: 'Você investe em marketing para atrair pacientes?',
    detail: 'Tráfego pago, redes sociais, indicação estruturada...',
    options: [
      'Não faço marketing, dependo só de indicação',
      'Faço, mas não meço o retorno',
      'Faço e sei o retorno do investimento',
    ],
  },
  {
    block: 'Bloco D · Saúde Financeira', dim: 'Reserva financeira',
    q: 'Você tem uma reserva financeira separada para o consultório?',
    detail: 'Mesmo que pequena: o importante é se existe e se está separada.',
    options: [
      'Não tenho reserva',
      'Tenho, mas misturada com finanças pessoais',
      'Tenho reserva separada e controlada',
    ],
  },
  {
    block: 'Bloco D · Saúde Financeira', dim: 'Valor da hora de trabalho',
    q: 'Você já calculou quanto vale realmente a sua hora de trabalho?',
    detail: 'Não o que você cobra, e sim o que ela vale considerando formação, tempo e custos.',
    options: [
      'Nunca calculei isso',
      'Tenho uma ideia, mas sem método formal',
      'Calculei com método e uso esse número nas decisões',
    ],
  },
];

const LEVELS = [
  {
    min: 0, max: 5, key: 'red',
    badgeBg: 'rgba(220,38,38,0.20)', badgeText: '#FCA5A5',
    title: 'Operando às Cegas',
    desc: 'Você está tomando decisões importantes sem as informações necessárias. Isso não é falta de capacidade, é falta de sistema. E é exatamente onde a Práxys começa.',
    insight: 'Seu consultório provavelmente está faturando, mas você não sabe se está tendo lucro real. Cada decisão de preço, marketing ou investimento está sendo tomada no escuro. O custo invisível disso é maior do que parece.',
    next: 'O primeiro passo é mapear o que você não sabe. A trilha "IA Resolve Meu Consultório" começa aqui, com o diagnóstico completo e a estruturação das informações básicas do seu negócio.',
  },
  {
    min: 6, max: 10, key: 'amber',
    badgeBg: 'rgba(217,119,6,0.20)', badgeText: '#FCD34D',
    title: 'Quadro Incompleto',
    desc: 'Você tem algumas peças do quebra-cabeça, mas o quadro ainda está incompleto. A boa notícia: a fundação existe. Com as informações que faltam, você vai tomar decisões muito melhores.',
    insight: 'Você sabe algumas coisas sobre seu consultório, mas os pontos cegos estão custando dinheiro. É possível que você esteja cobrando errado, investindo no canal errado ou perdendo pacientes por falta de follow-up.',
    next: 'Com a base que você já tem, a implementação de IA vai ser rápida. O foco agora é fechar os gaps e criar visibilidade sobre o que você ainda não mede.',
  },
  {
    min: 11, max: 15, key: 'green',
    badgeBg: 'rgba(5,150,105,0.20)', badgeText: '#6EE7B7',
    title: 'Boa Base · Pronto para Otimizar',
    desc: 'Você tem uma base sólida de gestão. Está à frente da maioria dos médicos consultoristas. Agora é hora de otimizar, e a IA vai multiplicar o que já funciona.',
    insight: 'Você entende seu negócio melhor do que a maioria. A IA não vai precisar te ensinar o básico: vai automatizar o que consome tempo, revelar oportunidades ocultas nos dados e escalar o que já funciona.',
    next: 'Você está pronto para a fase de automação. O Práxys Assistant pode começar imediatamente: secretária IA, follow-up automático, relatório financeiro semanal.',
  },
  {
    min: 16, max: 20, key: 'blue',
    badgeBg: 'rgba(37,99,235,0.20)', badgeText: '#93C5FD',
    title: 'Gestão Madura',
    desc: 'Gestão madura. Você entende o seu negócio. A IA não vai te ensinar o básico: vai te dar velocidade, escala e visibilidade para ir além do que você consegue manualmente.',
    insight: 'Você está no grupo dos médicos que já construíram um negócio sólido. A implementação de IA aqui é estratégica: agentes autônomos, análise preditiva de retenção e crescimento previsível.',
    next: 'Você é o candidato ideal para o Práxys Assistant completo e para a consultoria 1:1. O objetivo agora é multiplicar: transformar seu sistema num motor de crescimento previsível.',
  },
];

const levelFor = (score) => LEVELS.find(l => score >= l.min && score <= l.max);
const colorFor = (key) => ({ red: COLORS.red, amber: COLORS.amber, green: COLORS.green, blue: COLORS.blue }[key]);

const WHATSAPP_NUMBER = '5521999426534';

Object.assign(window, { COLORS, QUESTIONS, LEVELS, levelFor, colorFor, WHATSAPP_NUMBER });
