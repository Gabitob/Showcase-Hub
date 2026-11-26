import card1Image from '../../assets/showcase/optimized/alta-conversao/card-1.webp'
import card2Image from '../../assets/showcase/optimized/alta-conversao/card-2.webp'
import card3Image from '../../assets/showcase/optimized/alta-conversao/card-3.webp'
import heroImage from '../../assets/showcase/optimized/alta-conversao/hero.webp'
import { TemplatePreview } from '../TemplatePreview'

export function AltaConversaoTemplate() {
  return (
    <TemplatePreview
      brand="Impulso"
      description="Descubra uma forma mais simples de transformar seus objetivos em resultados com uma estratégia feita para avançar."
      eyebrow="Sua próxima conquista começa agora"
      highlights={['Plano claro de ação', 'Acompanhamento dedicado', 'Resultados que evoluem']}
      heroImage={{
        src: heroImage,
        alt: 'Profissional sorrindo enquanto atende uma cliente em ambiente comercial.',
        objectPosition: 'center 35%',
        aspectRatio: '16 / 9',
      }}
      highlightImages={[
        {
          src: card1Image,
          alt: 'Pequena equipe colaborando em torno de um computador.',
          objectPosition: 'center 45%',
          aspectRatio: '3 / 2',
        },
        {
          src: card2Image,
          alt: 'Sala de reunião contemporânea em um escritório.',
          objectPosition: 'center center',
          aspectRatio: '3 / 2',
        },
        {
          src: card3Image,
          alt: 'Corredor iluminado de um escritório contemporâneo.',
          objectPosition: 'center center',
          aspectRatio: '3 / 2',
        },
      ]}
      title="Transforme sua ideia em movimento."
    />
  )
}
