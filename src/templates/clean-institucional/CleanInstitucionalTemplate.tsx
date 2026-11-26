import card1Image from '../../assets/showcase/optimized/clean-institucional/card-1.webp'
import card2Image from '../../assets/showcase/optimized/clean-institucional/card-2.webp'
import card3Image from '../../assets/showcase/optimized/clean-institucional/card-3.webp'
import heroImage from '../../assets/showcase/optimized/clean-institucional/hero.webp'
import { TemplatePreview } from '../TemplatePreview'

export function CleanInstitucionalTemplate() {
  return (
    <TemplatePreview
      brand="Ateliê & Co."
      description="Experiência e dedicação para apoiar você em cada etapa. Conheça um atendimento próximo, transparente e feito sob medida."
      eyebrow="Confiança em cada detalhe"
      highlights={['Atendimento próximo', 'Experiência comprovada', 'Soluções sob medida']}
      heroImage={{
        src: heroImage,
        alt: 'Corredor iluminado de um escritório contemporâneo.',
        objectPosition: 'center center',
        aspectRatio: '16 / 9',
      }}
      highlightImages={[
        {
          src: card1Image,
          alt: 'Sala de reunião contemporânea com mesa de trabalho.',
          objectPosition: 'center center',
          aspectRatio: '3 / 2',
        },
        {
          src: card2Image,
          alt: 'Equipe de profissionais colaborando em computadores.',
          objectPosition: '50% 45%',
          aspectRatio: '3 / 2',
        },
        {
          src: card3Image,
          alt: 'Edifício moderno com fachada de linhas geométricas.',
          objectPosition: 'center 55%',
          aspectRatio: '3 / 2',
        },
      ]}
      title="Seu próximo passo começa com uma boa parceria."
    />
  )
}
