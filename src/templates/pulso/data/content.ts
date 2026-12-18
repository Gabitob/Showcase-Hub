export type PulsoNavItem = {
  label: string
  href: string
}

export type PulsoHeroContent = {
  kicker: string
  title: string
  lead: string
  dateLabel: string
  locationLabel: string
  ctaPrimaryLabel: string
  ctaPrimaryHref: string
  ctaSecondaryLabel: string
  ctaSecondaryHref: string
  note: string
}

export type PulsoManifestoContent = {
  kicker: string
  title: string
  paragraphs: string[]
  highlights: { value: string; label: string }[]
  note: string
}

export type PulsoAttraction = {
  id: string
  name: string
  role: string
  description: string
  imageKey: 'atracaoDestaque' | 'atracaoComposicao' | 'atracaoComplemento'
  tag: string
}

export type PulsoProgramDay = {
  id: string
  label: string
  shortLabel: string
  dateLabel: string
}

export type PulsoProgramItem = {
  id: string
  dayId: string
  time: string
  title: string
  category: string
  location: string
  description: string
}

export type PulsoMapPoint = {
  id: string
  label: string
  title: string
  description: string
}

export type PulsoInfoItem = {
  id: string
  title: string
  text: string
}

export type PulsoCtaContent = {
  kicker: string
  title: string
  text: string
  buttonLabel: string
  buttonHref: string
  note: string
}

export type PulsoFooterContent = {
  brand: string
  note: string
}

export type PulsoContent = {
  nav: PulsoNavItem[]
  hero: PulsoHeroContent
  manifesto: PulsoManifestoContent
  attractions: PulsoAttraction[]
  programDays: PulsoProgramDay[]
  programItems: PulsoProgramItem[]
  experience: {
    kicker: string
    title: string
    text: string
    points: PulsoMapPoint[]
    note: string
  }
  gallery: {
    kicker: string
    title: string
    text: string
    note: string
  }
  practicalInfo: {
    kicker: string
    title: string
    items: PulsoInfoItem[]
    note: string
  }
  cta: PulsoCtaContent
  footer: PulsoFooterContent
}

export const pulsoContent: PulsoContent = {
  nav: [
    { label: 'Cartaz', href: '#pulso-cartaz' },
    { label: 'Manifesto', href: '#pulso-manifesto' },
    { label: 'Atrações', href: '#pulso-atracoes' },
    { label: 'Programação', href: '#pulso-programacao' },
    { label: 'Experiência', href: '#pulso-experiencia' },
    { label: 'Galeria', href: '#pulso-galeria' },
    { label: 'Guia', href: '#pulso-guia' },
    { label: 'Participar', href: '#pulso-participar' },
  ],
  hero: {
    kicker: 'Festival demonstrativo / edição ilustrativa',
    title: 'O SOM QUE\nMOVE A CIDADE',
    lead: 'MOTTA Experience é uma experiência cultural fictícia criada para demonstrar o template Experiencial: música, encontros e atmosfera de festival em uma composição de cartaz digital.',
    dateLabel: 'Data ilustrativa · 00—00 mês',
    locationLabel: 'Local demonstrativo · cidade/UF',
    ctaPrimaryLabel: 'Ver programação',
    ctaPrimaryHref: '#pulso-programacao',
    ctaSecondaryLabel: 'Conhecer o manifesto',
    ctaSecondaryHref: '#pulso-manifesto',
    note: 'Conteúdo ilustrativo. MOTTA Experience é um evento demonstrativo; nomes, datas, locais e ações não representam um evento real.',
  },
  manifesto: {
    kicker: 'Manifesto',
    title: 'PRESENÇA.\nRITMO.\nENCONTRO.',
    paragraphs: [
      'MOTTA Experience é um evento demonstrativo para mostrar como o template Experiencial apresenta uma programação como experiência cultural — não como lista burocrática.',
      'Cada seção foi pensada para combinar cartaz, editorial e movimento: tipografia forte, imagens em escalas diferentes e informações claras para quem participa. Este texto é ilustrativo e deve ser substituído pelo conteúdo real do seu evento.',
    ],
    highlights: [
      { value: '03', label: 'palcos/zonas (exemplo)' },
      { value: '02', label: 'dias de programação (exemplo)' },
      { value: '01', label: 'experiência coletiva (conceito)' },
    ],
    note: 'Números e descrições acima são exemplos de composição visual, não métricas reais.',
  },
  attractions: [
    {
      id: 'atracao-01',
      name: 'Atração Principal (nome ilustrativo)',
      role: 'Show / apresentação de destaque',
      description: 'Espaço para descrever o artista, banda ou atração principal. Texto demonstrativo para layout.',
      imageKey: 'atracaoDestaque',
      tag: 'Destaque',
    },
    {
      id: 'atracao-02',
      name: 'Performance Convidada (nome ilustrativo)',
      role: 'Performance / intervenção',
      description: 'Bloco editorial para uma participação especial. Conteúdo configurável pelo responsável pelo evento.',
      imageKey: 'atracaoComposicao',
      tag: 'Convidada',
    },
    {
      id: 'atracao-03',
      name: 'Ato ao Vivo (nome ilustrativo)',
      role: 'Música ao vivo / encontro',
      description: 'Descrição curta demonstrativa para completar o line-up fictício do template.',
      imageKey: 'atracaoComplemento',
      tag: 'Ao vivo',
    },
  ],
  programDays: [
    { id: 'dia-1', label: 'Dia 01 — Abertura (ilustrativo)', shortLabel: 'Dia 01', dateLabel: 'Data ilustrativa' },
    { id: 'dia-2', label: 'Dia 02 — Encontro (ilustrativo)', shortLabel: 'Dia 02', dateLabel: 'Data ilustrativa' },
  ],
  programItems: [
    { id: 'p-01', dayId: 'dia-1', time: '16:00', title: 'Abertura dos portões (exemplo)', category: 'Recepção', location: 'Entrada principal (ilustrativa)', description: 'Momento de chegada e credenciamento demonstrativo.' },
    { id: 'p-02', dayId: 'dia-1', time: '17:30', title: 'Performance de abertura (exemplo)', category: 'Performance', location: 'Palco A (ilustrativo)', description: 'Atividade fictícia para demonstrar a programação.' },
    { id: 'p-03', dayId: 'dia-1', time: '19:00', title: 'Show principal (exemplo)', category: 'Show', location: 'Palco principal (ilustrativo)', description: 'Bloco de destaque com horário demonstrativo.' },
    { id: 'p-04', dayId: 'dia-1', time: '21:00', title: 'Encerramento do dia (exemplo)', category: 'Encontro', location: 'Área comum (ilustrativa)', description: 'Fechamento ilustrativo da primeira noite.' },
    { id: 'p-05', dayId: 'dia-2', time: '15:00', title: 'Oficina/atividade (exemplo)', category: 'Atividade', location: 'Espaço oficina (ilustrativo)', description: 'Atividade demonstrativa para composição da grade.' },
    { id: 'p-06', dayId: 'dia-2', time: '17:00', title: 'Encontro sonoro (exemplo)', category: 'Música', location: 'Palco B (ilustrativo)', description: 'Programação fictícia para testar o filtro por dia.' },
    { id: 'p-07', dayId: 'dia-2', time: '19:30', title: 'Apresentação especial (exemplo)', category: 'Performance', location: 'Palco principal (ilustrativo)', description: 'Conteúdo ilustrativo para o segundo dia.' },
    { id: 'p-08', dayId: 'dia-2', time: '21:30', title: 'Despedida coletiva (exemplo)', category: 'Encerramento', location: 'Praça central (ilustrativa)', description: 'Momento final demonstrativo do evento.' },
  ],
  experience: {
    kicker: 'Mapa da experiência',
    title: 'UM ESPAÇO PARA EXPLORAR',
    text: 'O mapa abaixo é uma ilustração demonstrativa. Na implementação final, os pontos da experiência ajudam o público a entender o espaço sem depender de informações reais ou geográficas.',
    points: [
      { id: 'map-1', label: '01', title: 'Entrada / credenciamento (exemplo)', description: 'Ponto de chegada e orientação inicial. Conteúdo ilustrativo.' },
      { id: 'map-2', label: '02', title: 'Palco principal (exemplo)', description: 'Área de apresentações e encontros principais. Conteúdo ilustrativo.' },
      { id: 'map-3', label: '03', title: 'Zona de experiências (exemplo)', description: 'Espaço para ativações, oficinas ou instalações. Conteúdo ilustrativo.' },
      { id: 'map-4', label: '04', title: 'Área de convivência (exemplo)', description: 'Ponto de pausa, alimentação ou descanso. Conteúdo ilustrativo.' },
    ],
    note: 'Ilustração e pontos são demonstrativos. Não representam local, rota ou planta real.',
  },
  gallery: {
    kicker: 'Galeria',
    title: 'ATMOSFERA EM CAMADAS',
    text: 'Uma galeria editorial para sugerir clima, público e energia. As imagens são do acervo local do projeto e devem ser tratadas como demonstração visual.',
    note: 'Imagens demonstrativas do acervo local; sem vínculo com evento real.',
  },
  practicalInfo: {
    kicker: 'Guia prático',
    title: 'O ESSENCIAL, SEM RUÍDO',
    items: [
      { id: 'info-1', title: 'Quando (exemplo)', text: 'Data e horário ilustrativos. Substitua pelas informações reais do seu evento.' },
      { id: 'info-2', title: 'Onde (exemplo)', text: 'Endereço/local demonstrativo. Não use este texto como informação real.' },
      { id: 'info-3', title: 'Acesso (exemplo)', text: 'Orientações gerais de chegada e acesso. Conteúdo configurável.' },
      { id: 'info-4', title: 'Ingresso/participação (exemplo)', text: 'Informação ilustrativa. Sem preço, link ou venda real neste template.' },
    ],
    note: 'Informações práticas demonstrativas. Confirme dados reais antes de publicar qualquer evento.',
  },
  cta: {
    kicker: 'Participar',
    title: 'FAÇA PARTE.',
    text: 'Fechamento demonstrativo para convocar o público. O botão abaixo usa um canal de contato placeholder do projeto e deve ser configurado conforme a necessidade real.',
    buttonLabel: 'Falar sobre o evento (demonstrativo)',
    buttonHref: 'https://wa.me/5571981898228',
    note: 'CTA ilustrativo. Sem ingresso, preço ou inscrição real.',
  },
  footer: {
    brand: 'MOTTA Experience',
    note: 'Evento demonstrativo no template Experiencial do Showcase Hub. Conteúdo ilustrativo para personalização.',
  },
}
