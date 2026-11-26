import card1Image from '../../assets/showcase/optimized/catalogo-local/card-1.webp'
import card3Image from '../../assets/showcase/optimized/catalogo-local/card-3.webp'
import heroImage from '../../assets/showcase/optimized/catalogo-local/hero.webp'
import productImage from '../../assets/showcase/optimized/catalogo-local/product-1.webp'
import { TemplatePreview } from '../TemplatePreview'

export function CatalogoLocalTemplate() {
  return (
    <TemplatePreview
      brand="Casa da Praça"
      description="Escolha seus favoritos, conheça nossas novidades e fale com a gente para preparar seu próximo pedido."
      eyebrow="Feito perto, feito com carinho"
      highlights={['Novidades da semana', 'Seleção da casa', 'Peça pelo WhatsApp']}
      heroImage={{
        src: heroImage,
        alt: 'Xícara de café sobre uma mesa de madeira vista de cima.',
        objectPosition: 'center center',
        aspectRatio: '16 / 9',
      }}
      highlightImages={[
        {
          src: card1Image,
          alt: 'Pequena equipe trabalhando em torno de um laptop.',
          objectPosition: 'center center',
          aspectRatio: '3 / 2',
        },
        {
          src: productImage,
          alt: 'Xícara de café servida sobre uma mesa rústica.',
          objectPosition: 'center center',
          aspectRatio: '1 / 1',
        },
        {
          src: card3Image,
          alt: 'Profissional sorrindo enquanto conversa com uma cliente.',
          objectPosition: 'center 35%',
          aspectRatio: '3 / 2',
        },
      ]}
      title="Encontre algo especial para hoje."
    />
  )
}
