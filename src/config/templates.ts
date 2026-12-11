export type TemplateSlug =
  | 'clean-institucional'
  | 'editorial-sofisticado'
  | 'alta-conversao'
  | 'catalogo-local'
  | 'corporativo-tech'
  | 'pulso'

export const themeIds = [
  'clean-azul-confianca',
  'clean-verde-cuidado',
  'clean-grafite-profissional',
  'clean-areia-acolhedora',
  'clean-petroleo-champagne',
  'editorial-carvao',
  'editorial-oliva',
  'editorial-terracota-linho',
  'editorial-azul-galeria',
  'editorial-ameixa-marmore',
  'alta-azul-acao',
  'alta-coral-energia',
  'alta-violeta-digital',
  'alta-verde-crescimento',
  'alta-midnight-tangerina-eletrica',
  'catalogo-feira-mediterranea',
  'catalogo-verde-mercado',
  'catalogo-terracota-artesanal',
  'catalogo-acafrao-gastronomico',
  'catalogo-azul-fresco',
  'tech-azul-plataforma',
  'tech-grafite-ciano',
  'tech-violeta-software',
  'tech-verde-seguranca',
  'tech-neon-pulse',
  'pulso-carmim-cartaz',
  'pulso-sol-frevo',
  'pulso-noite-sonica',
  'pulso-brisa-tropical',
  'pulso-areia-ameixa',
] as const

export type ThemeId = (typeof themeIds)[number]

export type ThemePalette = {
  id: ThemeId
  name: string
  templateSlug: TemplateSlug
  primary: string
  secondary: string
  bg: string
  surface: string
  text: string
  border: string
  onPrimary: string
  onSecondary: string
  onAccent?: string
  accent?: string
  gradient?: string
}

export type TemplateConfig = {
  slug: TemplateSlug
  name: string
  niches: string[]
  features: string[]
  defaultThemeId: ThemeId
  paletteIds: readonly [ThemeId, ThemeId, ThemeId, ThemeId, ...ThemeId[]]
}

export const WHATSAPP_NUMBER = '5571981898228'

type ThemeColors = Omit<ThemePalette, 'id' | 'name' | 'templateSlug'>

function createPalette(
  templateSlug: TemplateSlug,
  id: ThemeId,
  name: string,
  colors: ThemeColors,
): ThemePalette {
  return { id, name, templateSlug, ...colors }
}

export const themes: ThemePalette[] = [
  createPalette('clean-institucional', 'clean-azul-confianca', 'Azul Confiança', {
    primary: '#1D4ED8',
    secondary: '#0F172A',
    bg: '#F8FAFC',
    surface: '#FFFFFF',
    text: '#0F172A',
    border: '#64748B',
    onPrimary: '#FFFFFF',
    onSecondary: '#FFFFFF',
  }),
  createPalette('clean-institucional', 'clean-verde-cuidado', 'Verde Cuidado', {
    primary: '#0F766E',
    secondary: '#134E4A',
    bg: '#F0FDFA',
    surface: '#FFFFFF',
    text: '#153A38',
    border: '#0F766E',
    onPrimary: '#FFFFFF',
    onSecondary: '#FFFFFF',
  }),
  createPalette('clean-institucional', 'clean-grafite-profissional', 'Grafite Profissional', {
    primary: '#334155',
    secondary: '#475569',
    bg: '#F8FAFC',
    surface: '#FFFFFF',
    text: '#0F172A',
    border: '#475569',
    onPrimary: '#FFFFFF',
    onSecondary: '#FFFFFF',
  }),
  createPalette('clean-institucional', 'clean-areia-acolhedora', 'Areia Acolhedora', {
    primary: '#8A4B2D',
    secondary: '#7C3F21',
    bg: '#FBF7F1',
    surface: '#FFFDF9',
    text: '#35281F',
    border: '#8A4B2D',
    onPrimary: '#FFFFFF',
    onSecondary: '#FFFFFF',
  }),
  createPalette('clean-institucional', 'clean-petroleo-champagne', 'Petróleo & Champagne', {
    primary: '#245D59',
    secondary: '#183C3A',
    bg: '#F5F6F1',
    surface: '#FFFFFF',
    text: '#1C302E',
    border: '#C4D0C9',
    onPrimary: '#FFFFFF',
    onSecondary: '#FFFFFF',
    accent: '#C1A77D',
    gradient: 'linear-gradient(125deg, #183C3A 0%, #245D59 60%, #477D70 100%)',
  }),
  createPalette('editorial-sofisticado', 'editorial-carvao', 'Carvão Editorial', {
    primary: '#292524',
    secondary: '#57534E',
    bg: '#F5F5F4',
    surface: '#FFFEFA',
    text: '#1C1917',
    border: '#57534E',
    onPrimary: '#FFFFFF',
    onSecondary: '#FFFFFF',
  }),
  createPalette('editorial-sofisticado', 'editorial-oliva', 'Oliva Mineral', {
    primary: '#3F6212',
    secondary: '#4D7C0F',
    bg: '#F7F8F1',
    surface: '#FFFFFF',
    text: '#283618',
    border: '#4D7C0F',
    onPrimary: '#FFFFFF',
    onSecondary: '#FFFFFF',
  }),
  createPalette('editorial-sofisticado', 'editorial-terracota-linho', 'Terracota e Linho', {
    primary: '#9A3412',
    secondary: '#7C2D12',
    bg: '#FAF7F2',
    surface: '#FFFDF9',
    text: '#382D27',
    border: '#9A3412',
    onPrimary: '#FFFFFF',
    onSecondary: '#FFFFFF',
  }),
  createPalette('editorial-sofisticado', 'editorial-azul-galeria', 'Azul Galeria', {
    primary: '#1E3A8A',
    secondary: '#334155',
    bg: '#F8FAFC',
    surface: '#FFFFFF',
    text: '#172033',
    border: '#334155',
    onPrimary: '#FFFFFF',
    onSecondary: '#FFFFFF',
  }),
  createPalette('editorial-sofisticado', 'editorial-ameixa-marmore', 'Ameixa & Mármore', {
    primary: '#754B52',
    secondary: '#493443',
    bg: '#F0EBE5',
    surface: '#FAF7F2',
    text: '#30272D',
    border: '#C9BDB4',
    onPrimary: '#FFFFFF',
    onSecondary: '#FFFFFF',
    accent: '#B99B83',
    gradient: 'linear-gradient(135deg, #493443 0%, #754B52 55%, #A77C75 100%)',
  }),
  createPalette('alta-conversao', 'alta-azul-acao', 'Azul Ação', {
    primary: '#1D4ED8',
    secondary: '#1E3A8A',
    bg: '#F8FAFC',
    surface: '#FFFFFF',
    text: '#0F172A',
    border: '#1D4ED8',
    onPrimary: '#FFFFFF',
    onSecondary: '#FFFFFF',
  }),
  createPalette('alta-conversao', 'alta-coral-energia', 'Coral Energia', {
    primary: '#C2410C',
    secondary: '#9A3412',
    bg: '#FFF7ED',
    surface: '#FFFFFF',
    text: '#431407',
    border: '#C2410C',
    onPrimary: '#FFFFFF',
    onSecondary: '#FFFFFF',
  }),
  createPalette('alta-conversao', 'alta-violeta-digital', 'Violeta Digital', {
    primary: '#6B21A8',
    secondary: '#581C87',
    bg: '#FAF5FF',
    surface: '#FFFFFF',
    text: '#2E1065',
    border: '#6B21A8',
    onPrimary: '#FFFFFF',
    onSecondary: '#FFFFFF',
  }),
  createPalette('alta-conversao', 'alta-verde-crescimento', 'Verde Crescimento', {
    primary: '#166534',
    secondary: '#14532D',
    bg: '#F0FDF4',
    surface: '#FFFFFF',
    text: '#14532D',
    border: '#166534',
    onPrimary: '#FFFFFF',
    onSecondary: '#FFFFFF',
  }),
  createPalette(
    'alta-conversao',
    'alta-midnight-tangerina-eletrica',
    'Midnight & Tangerina Elétrica',
    {
      primary: '#C64D2B',
      secondary: '#17243B',
      bg: '#F5F6FA',
      surface: '#FFFFFF',
      text: '#17243B',
      border: '#CDD3DF',
      onPrimary: '#FFFFFF',
      onSecondary: '#FFFFFF',
      accent: '#F0B44D',
      gradient: 'linear-gradient(115deg, #C64D2B 0%, #E56A38 55%, #F0B44D 100%)',
    },
  ),
  createPalette('catalogo-local', 'catalogo-feira-mediterranea', 'Feira Mediterrânea', {
    primary: '#2346A8',
    secondary: '#182B4A',
    bg: '#FAF7EF',
    surface: '#FFFFFF',
    text: '#202938',
    border: '#D9D3C5',
    onPrimary: '#FFFFFF',
    onSecondary: '#FFFFFF',
    accent: '#F2C94C',
    onAccent: '#182B4A',
    gradient: 'linear-gradient(135deg, #182B4A 0%, #2346A8 55%, #3E63CF 100%)',
  }),
  createPalette('catalogo-local', 'catalogo-verde-mercado', 'Verde Mercado', {
    primary: '#166534',
    secondary: '#14532D',
    bg: '#F0FDF4',
    surface: '#FFFFFF',
    text: '#14532D',
    border: '#166534',
    onPrimary: '#FFFFFF',
    onSecondary: '#FFFFFF',
  }),
  createPalette('catalogo-local', 'catalogo-terracota-artesanal', 'Terracota Artesanal', {
    primary: '#9A3412',
    secondary: '#7C2D12',
    bg: '#FFF7ED',
    surface: '#FFFFFF',
    text: '#431407',
    border: '#9A3412',
    onPrimary: '#FFFFFF',
    onSecondary: '#FFFFFF',
  }),
  createPalette('catalogo-local', 'catalogo-acafrao-gastronomico', 'Açafrão Gastronômico', {
    primary: '#854D0E',
    secondary: '#713F12',
    bg: '#FFFBEB',
    surface: '#FFFFFF',
    text: '#422006',
    border: '#854D0E',
    onPrimary: '#FFFFFF',
    onSecondary: '#FFFFFF',
  }),
  createPalette('catalogo-local', 'catalogo-azul-fresco', 'Azul Fresco', {
    primary: '#075985',
    secondary: '#0C4A6E',
    bg: '#F0F9FF',
    surface: '#FFFFFF',
    text: '#0C4A6E',
    border: '#075985',
    onPrimary: '#FFFFFF',
    onSecondary: '#FFFFFF',
  }),
  createPalette('corporativo-tech', 'tech-azul-plataforma', 'Azul Plataforma', {
    primary: '#1E40AF',
    secondary: '#0F172A',
    bg: '#F8FAFC',
    surface: '#FFFFFF',
    text: '#0F172A',
    border: '#1E40AF',
    onPrimary: '#FFFFFF',
    onSecondary: '#FFFFFF',
  }),
  createPalette('corporativo-tech', 'tech-grafite-ciano', 'Grafite/Ciano', {
    primary: '#155E75',
    secondary: '#164E63',
    bg: '#F0F9FF',
    surface: '#FFFFFF',
    text: '#083344',
    border: '#155E75',
    onPrimary: '#FFFFFF',
    onSecondary: '#FFFFFF',
  }),
  createPalette('corporativo-tech', 'tech-violeta-software', 'Violeta Software', {
    primary: '#5B21B6',
    secondary: '#4C1D95',
    bg: '#F5F3FF',
    surface: '#FFFFFF',
    text: '#2E1065',
    border: '#5B21B6',
    onPrimary: '#FFFFFF',
    onSecondary: '#FFFFFF',
  }),
  createPalette('corporativo-tech', 'tech-verde-seguranca', 'Verde Segurança', {
    primary: '#14532D',
    secondary: '#166534',
    bg: '#F0FDF4',
    surface: '#FFFFFF',
    text: '#052E16',
    border: '#14532D',
    onPrimary: '#FFFFFF',
    onSecondary: '#FFFFFF',
  }),
  createPalette('corporativo-tech', 'tech-neon-pulse', 'Neon Pulse', {
    primary: '#D61F8C',
    secondary: '#21102F',
    bg: '#F7F3FA',
    surface: '#FFFFFF',
    text: '#24172D',
    border: '#D7C9DF',
    onPrimary: '#FFFFFF',
    onSecondary: '#FFFFFF',
    accent: '#D8FF3E',
    gradient: 'linear-gradient(120deg, #6D1A78 0%, #C21878 50%, #F04FA3 100%)',
  }),
  createPalette('pulso', 'pulso-carmim-cartaz', 'Carmim Cartaz', {
    primary: '#B83A4B',
    secondary: '#2E2A62',
    bg: '#FAF6F0',
    surface: '#FFF8F1',
    text: '#211C20',
    border: '#D9CEC3',
    onPrimary: '#FFF8F6',
    onSecondary: '#F6F3EE',
    accent: '#E7C66A',
    onAccent: '#2A1F10',
    gradient: 'linear-gradient(135deg, #2E2A62 0%, #B83A4B 58%, #D95F52 100%)',
  }),
  createPalette('pulso', 'pulso-sol-frevo', 'Sol Frevo', {
    primary: '#D97706',
    secondary: '#0F6A6A',
    bg: '#FFF9EF',
    surface: '#FFFCF7',
    text: '#2C2418',
    border: '#E7D8BE',
    onPrimary: '#2A1A00',
    onSecondary: '#F4FFFD',
    accent: '#E84B3C',
    onAccent: '#2B1210',
    gradient: 'linear-gradient(135deg, #B45309 0%, #D97706 45%, #F0B429 100%)',
  }),
  createPalette('pulso', 'pulso-noite-sonica', 'Noite Sônica', {
    primary: '#4F46C6',
    secondary: '#111C3A',
    bg: '#121525',
    surface: '#1B2035',
    text: '#F5F1E8',
    border: '#3E4663',
    onPrimary: '#F7F6FF',
    onSecondary: '#F2F4FA',
    accent: '#3DD6C3',
    onAccent: '#082422',
    gradient: 'linear-gradient(135deg, #111C3A 0%, #4F46C6 55%, #7A5CE6 100%)',
  }),
  createPalette('pulso', 'pulso-brisa-tropical', 'Brisa Tropical', {
    primary: '#1D836A',
    secondary: '#B65644',
    bg: '#F6FBF7',
    surface: '#FCFFFD',
    text: '#1F2D2A',
    border: '#CFE0D8',
    onPrimary: '#F4FFFB',
    onSecondary: '#FFF7F5',
    accent: '#F2C14E',
    onAccent: '#2C230B',
    gradient: 'linear-gradient(135deg, #176B58 0%, #1D836A 50%, #5CB89A 100%)',
  }),
  createPalette('pulso', 'pulso-areia-ameixa', 'Areia & Ameixa', {
    primary: '#7A3E5C',
    secondary: '#A65E3A',
    bg: '#F8F3EC',
    surface: '#FFFAF5',
    text: '#2E2527',
    border: '#D8CABB',
    onPrimary: '#FFF7FA',
    onSecondary: '#FFF8F4',
    accent: '#D6A35A',
    onAccent: '#2A1C0A',
    gradient: 'linear-gradient(135deg, #5C2D45 0%, #7A3E5C 55%, #B06A55 100%)',
  }),
]

export const templates: TemplateConfig[] = [
  {
    slug: 'clean-institucional',
    name: 'Clean Institucional',
    niches: ['Consultoria', 'Serviços profissionais', 'Escritórios'],
    features: ['Apresentação institucional', 'Serviços', 'Contato direto'],
    defaultThemeId: 'clean-azul-confianca',
    paletteIds: [
      'clean-azul-confianca',
      'clean-verde-cuidado',
      'clean-grafite-profissional',
      'clean-areia-acolhedora',
      'clean-petroleo-champagne',
    ],
  },
  {
    slug: 'editorial-sofisticado',
    name: 'Editorial Sofisticado',
    niches: ['Estúdios criativos', 'Arquitetura', 'Marcas autorais'],
    features: ['Layout editorial', 'Portfólio visual', 'Tipografia elegante'],
    defaultThemeId: 'editorial-carvao',
    paletteIds: [
      'editorial-carvao',
      'editorial-oliva',
      'editorial-terracota-linho',
      'editorial-azul-galeria',
      'editorial-ameixa-marmore',
    ],
  },
  {
    slug: 'alta-conversao',
    name: 'Alta Conversão',
    niches: ['Lançamentos', 'Infoprodutos', 'Campanhas'],
    features: ['Chamada para ação', 'Benefícios em destaque', 'Prova social'],
    defaultThemeId: 'alta-azul-acao',
    paletteIds: [
      'alta-azul-acao',
      'alta-coral-energia',
      'alta-violeta-digital',
      'alta-verde-crescimento',
      'alta-midnight-tangerina-eletrica',
    ],
  },
  {
    slug: 'catalogo-local',
    name: 'Catálogo Local',
    niches: ['Lojas locais', 'Gastronomia', 'Comércio'],
    features: ['Vitrine de produtos', 'Categorias', 'Atendimento rápido'],
    defaultThemeId: 'catalogo-feira-mediterranea',
    paletteIds: [
      'catalogo-feira-mediterranea',
      'catalogo-verde-mercado',
      'catalogo-terracota-artesanal',
      'catalogo-acafrao-gastronomico',
      'catalogo-azul-fresco',
    ],
  },
  {
    slug: 'corporativo-tech',
    name: 'Corporativo Tech',
    niches: ['Tecnologia', 'Startups', 'Empresas B2B'],
    features: ['Soluções em destaque', 'Indicadores', 'Design tecnológico'],
    defaultThemeId: 'tech-azul-plataforma',
    paletteIds: [
      'tech-azul-plataforma',
      'tech-grafite-ciano',
      'tech-violeta-software',
      'tech-verde-seguranca',
      'tech-neon-pulse',
    ],
  },
  {
    slug: 'pulso',
    name: 'Experiencial',
    niches: ['Eventos e experiências', 'Festivais', 'Encontros presenciais'],
    features: ['Programação interativa', 'Line-up e atrações', 'Guia prático do evento'],
    defaultThemeId: 'pulso-carmim-cartaz',
    paletteIds: [
      'pulso-carmim-cartaz',
      'pulso-sol-frevo',
      'pulso-noite-sonica',
      'pulso-brisa-tropical',
      'pulso-areia-ameixa',
    ],
  },
]

export function getThemesForTemplate(template: TemplateConfig): ThemePalette[] {
  return template.paletteIds.map((id) => {
    const theme = themes.find((palette) => palette.id === id)

    if (!theme || theme.templateSlug !== template.slug) {
      throw new Error(`Unknown palette ${id} for template ${template.slug}`)
    }

    return theme
  })
}
