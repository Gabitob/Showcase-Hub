import aberturaCartazDigital from '../../../assets/showcase/pulso/Abertura-cartaz digital.webp'
import atracoesParticipantes1 from '../../../assets/showcase/pulso/Atrações-participantes1.webp'
import atracoesParticipantes2 from '../../../assets/showcase/pulso/Atrações-participantes2.webp'
import atracoesParticipantes3 from '../../../assets/showcase/pulso/Atrações-participantes3.webp'
import chamadaParticipar from '../../../assets/showcase/pulso/chamada-participar.webp'
import galeria1 from '../../../assets/showcase/pulso/galeria1.webp'
import galeria2 from '../../../assets/showcase/pulso/galeria2.webp'
import galeria3 from '../../../assets/showcase/pulso/galeria3.webp'
import informacoesPraticas from '../../../assets/showcase/pulso/Informacoes-praticas.webp'
import manifestoDoEvento from '../../../assets/showcase/pulso/Manifesto-do-evento.webp'
import mapaExperienciaLocal from '../../../assets/showcase/pulso/Mapa-experiência-local.webp'
import programacaoInterativa from '../../../assets/showcase/pulso/Programação-interativa.webp'

export type PulsoAssetSection =
  | 'abertura'
  | 'manifesto'
  | 'atracoes'
  | 'programacao'
  | 'mapa'
  | 'galeria'
  | 'informacoes'
  | 'chamada'

export type PulsoAsset = {
  id: string
  fileName: string
  src: string
  section: PulsoAssetSection
  alt: string
  width: number
  height: number
  ratio: number
  fit: 'cover' | 'contain'
  position: string
  priority?: boolean
  note: string
}

export const pulsoImages = {
  aberturaCartaz: {
    id: 'abertura-cartaz',
    fileName: 'Abertura-cartaz digital.webp',
    src: aberturaCartazDigital,
    section: 'abertura',
    alt: 'Cartaz digital demonstrativo do evento MOTTA Encontro, com composição gráfica de festival (conteúdo ilustrativo).',
    width: 1500,
    height: 844,
    ratio: 1.777,
    fit: 'contain',
    position: '50% 50%',
    priority: true,
    note: 'Mapeamento visual consolidado na T1.3. Preservar composição/tipografia incorporada; não sobrepor textos sobre a arte do cartaz.',
  },
  manifesto: {
    id: 'manifesto-evento',
    fileName: 'Manifesto-do-evento.webp',
    src: manifestoDoEvento,
    section: 'manifesto',
    alt: 'Imagem editorial demonstrativa de publicação aberta, usada para representar o manifesto do evento (conteúdo ilustrativo).',
    width: 1200,
    height: 913,
    ratio: 1.314,
    fit: 'cover',
    position: '50% 50%',
    note: 'Mapeamento visual consolidado na T1.3. Usar como imagem editorial com texto separado e legível.',
  },
  atracaoDestaque: {
    id: 'atracao-destaque',
    fileName: 'Atrações-participantes1.webp',
    src: atracoesParticipantes1,
    section: 'atracoes',
    alt: 'Foto demonstrativa de apresentação musical em palco com iluminação azul (conteúdo ilustrativo; sem identificação real).',
    width: 1000,
    height: 667,
    ratio: 1.499,
    fit: 'cover',
    position: '50% 35%',
    note: 'Mapeamento visual consolidado na T1.3. Peça de destaque; evitar crop que corte sujeito principal; não inventar identidade.',
  },
  atracaoComposicao: {
    id: 'atracao-composicao',
    fileName: 'Atrações-participantes2.webp',
    src: atracoesParticipantes2,
    section: 'atracoes',
    alt: 'Foto demonstrativa de performance artística em composição quadrada (conteúdo ilustrativo; sem identificação real).',
    width: 1200,
    height: 1200,
    ratio: 1,
    fit: 'cover',
    position: '50% 35%',
    note: 'Mapeamento visual consolidado na T1.3. Peça quadrada para quebrar ritmo visual; não inventar identidade.',
  },
  atracaoComplemento: {
    id: 'atracao-complemento',
    fileName: 'Atrações-participantes3.webp',
    src: atracoesParticipantes3,
    section: 'atracoes',
    alt: 'Foto demonstrativa de artista em show com guitarra (conteúdo ilustrativo; sem identificação real).',
    width: 880,
    height: 586,
    ratio: 1.502,
    fit: 'cover',
    position: '50% 40%',
    note: 'Mapeamento visual consolidado na T1.3. Resolução menor; evitar ampliação excessiva; não inventar identidade.',
  },
  programacao: {
    id: 'programacao-referencia',
    fileName: 'Programação-interativa.webp',
    src: programacaoInterativa,
    section: 'programacao',
    alt: 'Referência visual demonstrativa de grade de programação de evento (conteúdo ilustrativo; não substitui a programação interativa).',
    width: 1340,
    height: 753,
    ratio: 1.78,
    fit: 'cover',
    position: '50% 50%',
    note: 'Mapeamento visual consolidado na T1.3. Usar apenas como apoio visual; a programação real deve ser UI própria com dados configuráveis.',
  },
  mapaExperiencia: {
    id: 'mapa-experiencia',
    fileName: 'Mapa-experiência-local.webp',
    src: mapaExperienciaLocal,
    section: 'mapa',
    alt: 'Ilustração demonstrativa de mapa da experiência do evento (conteúdo ilustrativo; sem localização real).',
    width: 1440,
    height: 1440,
    ratio: 1,
    fit: 'contain',
    position: '50% 50%',
    note: 'Mapeamento visual consolidado na T1.3. Não usar legenda da imagem como única orientação; fornecer informações próprias acessíveis.',
  },
  galeriaFestival: {
    id: 'galeria-festival',
    fileName: 'galeria1.webp',
    src: galeria1,
    section: 'galeria',
    alt: 'Foto demonstrativa de festival com público e palco (conteúdo ilustrativo).',
    width: 1536,
    height: 1024,
    ratio: 1.5,
    fit: 'cover',
    position: '50% 45%',
    note: 'Mapeamento visual consolidado na T1.3. Galeria/festival e público; preservar leitura do palco e da multidão no crop.',
  },
  galeriaImersiva: {
    id: 'galeria-imersiva',
    fileName: 'galeria2.webp',
    src: galeria2,
    section: 'galeria',
    alt: 'Foto demonstrativa de experiência imersiva com projeções de luz (conteúdo ilustrativo).',
    width: 1322,
    height: 860,
    ratio: 1.537,
    fit: 'cover',
    position: '50% 50%',
    note: 'Mapeamento visual consolidado na T1.3. Galeria/experiência imersiva; preservar efeito de luz e projeção.',
  },
  galeriaDestaque: {
    id: 'galeria-destaque',
    fileName: 'galeria3.webp',
    src: galeria3,
    section: 'galeria',
    alt: 'Foto demonstrativa de grande apresentação musical com iluminação azul e público (conteúdo ilustrativo).',
    width: 2000,
    height: 1335,
    ratio: 1.498,
    fit: 'cover',
    position: '50% 45%',
    note: 'Mapeamento visual consolidado na T1.3. Peça de maior destaque/resolução; observar performance (lazy-load).',
  },
  informacoesPraticas: {
    id: 'informacoes-praticas',
    fileName: 'Informacoes-praticas.webp',
    src: informacoesPraticas,
    section: 'informacoes',
    alt: 'Ilustração demonstrativa de ingresso/credencial para apoio visual da seção de informações práticas (conteúdo ilustrativo).',
    width: 1024,
    height: 1024,
    ratio: 1,
    fit: 'cover',
    position: '50% 50%',
    note: 'Mapeamento visual consolidado na T1.3. Não apresentar textos/dados incorporados na imagem como informação real do evento.',
  },
  chamadaParticipar: {
    id: 'chamada-participar',
    fileName: 'chamada-participar.webp',
    src: chamadaParticipar,
    section: 'chamada',
    alt: 'Cartaz tipográfico demonstrativo usado como peça visual de encerramento/participação (conteúdo ilustrativo).',
    width: 1025,
    height: 578,
    ratio: 1.773,
    fit: 'cover',
    position: '50% 50%',
    note: 'Mapeamento visual consolidado na T1.3. Não sobrepor CTA sobre textos incorporados; manter CTA em área separada.',
  },
} as const satisfies Record<string, PulsoAsset>

export type PulsoImageKey = keyof typeof pulsoImages

export const pulsoImageList: PulsoAsset[] = Object.values(pulsoImages)
