import card1Image from '../../assets/showcase/optimized/editorial-sofisticado/card-1.webp'
import card2Image from '../../assets/showcase/optimized/editorial-sofisticado/card-2.webp'
import card3Image from '../../assets/showcase/optimized/editorial-sofisticado/card-3.webp'
import heroImage from '../../assets/showcase/optimized/editorial-sofisticado/hero.webp'
import { TemplatePreview } from '../TemplatePreview'

export function EditorialSofisticadoTemplate() {
  return (
    <TemplatePreview
      brand="Forma Editorial"
      description="Ideias, espaços e marcas ganham novas perspectivas quando cada detalhe encontra seu lugar."
      eyebrow="Um olhar autoral"
      highlights={['Projetos com identidade', 'Curadoria de materiais', 'Processo colaborativo']}
      heroImage={{
        src: heroImage,
        alt: 'Sala de estar elegante com móveis contemporâneos.',
        objectPosition: 'center center',
        aspectRatio: '16 / 9',
      }}
      highlightImages={[
        {
          src: card1Image,
          alt: 'Interior contemporâneo com móveis e acabamentos em madeira.',
          objectPosition: 'center center',
          aspectRatio: '3 / 2',
        },
        {
          src: card2Image,
          alt: 'Edifício de arquitetura contemporânea.',
          objectPosition: 'center center',
          aspectRatio: '3 / 2',
        },
        {
          src: card3Image,
          alt: 'Xícara de café sobre uma mesa de madeira.',
          objectPosition: 'center center',
          aspectRatio: '3 / 2',
        },
      ]}
      title="Criamos espaços que contam histórias."
    />
  )
}
