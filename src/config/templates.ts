export type ThemePalette = {
  id: string
  name: string
  primary: string
  secondary: string
  bg: string
  surface: string
  text: string
}

export type TemplateSlug =
  | 'clean-institucional'
  | 'editorial-sofisticado'
  | 'alta-conversao'
  | 'catalogo-local'
  | 'corporativo-tech'

export type TemplateConfig = {
  slug: TemplateSlug
  name: string
  niches: string[]
  features: string[]
  defaultThemeId: string
}

export const WHATSAPP_NUMBER = '5571987266785'

export const themes: ThemePalette[] = [
  {
    id: 'azul-corporativo',
    name: 'Azul Corporativo',
    primary: '#1D4ED8',
    secondary: '#0F172A',
    bg: '#F8FAFC',
    surface: '#FFFFFF',
    text: '#0F172A',
  },
  {
    id: 'verde-saude',
    name: 'Verde Saúde',
    primary: '#0F766E',
    secondary: '#134E4A',
    bg: '#F0FDFA',
    surface: '#FFFFFF',
    text: '#153A38',
  },
  {
    id: 'terracota-editorial',
    name: 'Terracota/Ouro Editorial',
    primary: '#B4533C',
    secondary: '#C08A36',
    bg: '#FAF7F2',
    surface: '#FFFDF9',
    text: '#382D27',
  },
  {
    id: 'laranja-conversao',
    name: 'Laranja Conversão',
    primary: '#EA580C',
    secondary: '#FACC15',
    bg: '#FFF7ED',
    surface: '#FFFFFF',
    text: '#431407',
  },
]

export const templates: TemplateConfig[] = [
  {
    slug: 'clean-institucional',
    name: 'Clean Institucional',
    niches: ['Consultoria', 'Serviços profissionais', 'Escritórios'],
    features: ['Apresentação institucional', 'Serviços', 'Contato direto'],
    defaultThemeId: 'azul-corporativo',
  },
  {
    slug: 'editorial-sofisticado',
    name: 'Editorial Sofisticado',
    niches: ['Estúdios criativos', 'Arquitetura', 'Marcas autorais'],
    features: ['Layout editorial', 'Portfólio visual', 'Tipografia elegante'],
    defaultThemeId: 'terracota-editorial',
  },
  {
    slug: 'alta-conversao',
    name: 'Alta Conversão',
    niches: ['Lançamentos', 'Infoprodutos', 'Campanhas'],
    features: ['Chamada para ação', 'Benefícios em destaque', 'Prova social'],
    defaultThemeId: 'laranja-conversao',
  },
  {
    slug: 'catalogo-local',
    name: 'Catálogo Local',
    niches: ['Lojas locais', 'Gastronomia', 'Comércio'],
    features: ['Vitrine de produtos', 'Categorias', 'Atendimento rápido'],
    defaultThemeId: 'verde-saude',
  },
  {
    slug: 'corporativo-tech',
    name: 'Corporativo Tech',
    niches: ['Tecnologia', 'Startups', 'Empresas B2B'],
    features: ['Soluções em destaque', 'Indicadores', 'Design tecnológico'],
    defaultThemeId: 'azul-corporativo',
  },
]
