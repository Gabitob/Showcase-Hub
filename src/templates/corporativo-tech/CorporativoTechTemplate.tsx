import card1Image from '../../assets/showcase/optimized/corporativo-tech/card-1.webp'
import card2Image from '../../assets/showcase/optimized/corporativo-tech/card-2.webp'
import card3Image from '../../assets/showcase/optimized/corporativo-tech/card-3.webp'
import heroImage from '../../assets/showcase/optimized/corporativo-tech/hero.webp'
import { TemplatePreview } from '../TemplatePreview'

export function CorporativoTechTemplate() {
  return (
    <TemplatePreview
      brand="Nexora"
      description="Tecnologia que conecta pessoas, dados e operações para levar sua empresa com segurança ao próximo nível."
      eyebrow="Tecnologia com propósito"
      highlights={['Integração inteligente', 'Escala com segurança', 'Dados em tempo real']}
      heroImage={{
        src: heroImage,
        alt: 'Equipe técnica trabalhando em computadores em um escritório.',
        objectPosition: 'center center',
        aspectRatio: '16 / 9',
      }}
      highlightImages={[
        {
          src: card1Image,
          alt: 'Sala de reunião contemporânea em um escritório.',
          objectPosition: 'center center',
          aspectRatio: '3 / 2',
        },
        {
          src: card2Image,
          alt: 'Equipe colaborando diante de computadores.',
          objectPosition: 'center 45%',
          aspectRatio: '3 / 2',
        },
        {
          src: card3Image,
          alt: 'Edifício de escritórios com arquitetura contemporânea.',
          objectPosition: 'center 55%',
          aspectRatio: '3 / 2',
        },
      ]}
      title="Construa o que vem a seguir."
    />
  )
}
