import { ArrowRight, ArrowUpRight, Clock, MapPin, MessageCircle } from 'lucide-react'
import { useState } from 'react'
import card1Image from '../../assets/showcase/optimized/catalogo-local/card-1.webp'
import card3Image from '../../assets/showcase/optimized/catalogo-local/card-3.webp'
import heroImage from '../../assets/showcase/optimized/catalogo-local/hero.webp'
import productImage from '../../assets/showcase/optimized/catalogo-local/product-1.webp'
import produto2Image from '../../assets/showcase/catalogo-local/produto-2.webp'
import produto3Image from '../../assets/showcase/catalogo-local/produto-3.webp'
import { buildWhatsAppUrl } from '../../config/whatsapp'
import { DemoLabel } from '../shared/DemoLabel'
import { TemplateFrame } from '../shared/TemplateFrame'
import './CatalogoLocalTemplate.css'

const categories = ['Todos', 'Cafés', 'Bebidas', 'Para compartilhar']

const products = [
  {
    name: 'Café da casa',
    category: 'Cafés',
    description: 'Uma opção para acompanhar a pausa do dia.',
    price: 'R$ 8,00',
    badge: 'Mais pedido',
    image: productImage,
    alt: 'Xícara de café servida sobre uma mesa rústica.',
  },
  {
    name: 'Bebida gelada',
    category: 'Bebidas',
    description: 'Uma alternativa refrescante do cardápio demonstrativo.',
    price: 'R$ 12,00',
    image: produto2Image,
    alt: 'Bebida gelada da seleção demonstrativa da casa.',
  },
  {
    name: 'Combo para compartilhar',
    category: 'Para compartilhar',
    description: 'Uma sugestão de combinação para pedir em grupo.',
    price: 'R$ 24,00',
    badge: 'Para dividir',
    image: produto3Image,
    alt: 'Combo para compartilhar da seleção demonstrativa da casa.',
  },
]

export function CatalogoLocalTemplate() {
  const [activeCategory, setActiveCategory] = useState('Todos')
  const navigation = [
    { href: '#categorias', label: 'Categorias' },
    { href: '#menu', label: 'Cardápio' },
    { href: '#local', label: 'Onde estamos' },
    { href: '#contato', label: 'Contato' },
  ]
  const visibleProducts =
    activeCategory === 'Todos'
      ? products
      : products.filter((product) => product.category === activeCategory)

  return (
    <TemplateFrame brand="Armazém Motta" navigation={navigation}>
      <main className="catalog-template mx-auto min-w-0 max-w-6xl px-4 pb-16 @sm:px-8 @sm:pb-24">
        <section
          className="catalog-hero grid min-w-0 gap-8 py-8 @sm:py-14 @4xl:grid-cols-[1fr_1.02fr] @4xl:items-center @4xl:gap-14"
          id="inicio"
        >
          <div className="catalog-hero-copy min-w-0">
            <DemoLabel>Comércio local demonstrativo</DemoLabel>
            <p className="catalog-eyebrow mt-5 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em]">
              <span aria-hidden="true" className="catalog-eyebrow-dot" />
              Feira mediterrânea · feito perto
            </p>
            <h1 className="catalog-hero-title mt-4 break-words text-4xl font-semibold leading-[1.02] tracking-[-0.05em] @sm:text-5xl">
              Encontre algo{' '}
              <span className="catalog-hero-highlight">especial</span> para hoje.
            </h1>
            <p className="catalog-hero-description mt-5 max-w-xl text-sm leading-7 @sm:text-base">
              Explore as categorias, conheça uma seleção da casa e converse diretamente sobre seu pedido.
            </p>
            <div className="catalog-hero-actions mt-8 flex flex-col gap-3 @sm:flex-row @sm:items-center">
              <a className="catalog-button catalog-button-accent catalog-hero-button w-full @sm:w-auto" href="#menu">
                Ver cardápio
                <ArrowRight aria-hidden="true" size={17} />
              </a>
              <a className="catalog-hero-link inline-flex items-center justify-center gap-2 text-sm font-semibold @sm:justify-start" href="#contato">
                Conversar no WhatsApp
                <ArrowUpRight aria-hidden="true" size={16} />
              </a>
            </div>
          </div>
          <figure className="catalog-hero-visual">
            <img
              alt="Xícara de café sobre uma mesa de madeira vista de cima."
              className="catalog-hero-image block w-full object-cover"
              src={heroImage}
            />
            <figcaption className="catalog-hero-tag">
              <span aria-hidden="true" className="catalog-hero-tag-dot" />
              <span className="catalog-hero-tag-copy">
                <span className="catalog-hero-tag-label">Aberto hoje</span>
                <span className="catalog-hero-tag-detail">Seg a sáb · horário demonstrativo</span>
              </span>
            </figcaption>
            <span aria-hidden="true" className="catalog-hero-stamp">
              feito
              <br />
              perto
            </span>
          </figure>
        </section>

        <section className="catalog-section catalog-categories border-t py-12 @sm:py-16" id="categorias" style={{ borderColor: 'var(--border)' }}>
          <div className="catalog-section-heading flex flex-col gap-4 @sm:flex-row @sm:items-end @sm:justify-between">
            <div>
              <p className="catalog-kicker text-xs font-semibold uppercase tracking-[0.16em]">Escolha por categoria</p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight @sm:text-3xl">O que combina com você?</h2>
            </div>
            <DemoLabel>Itens e valores demonstrativos</DemoLabel>
          </div>
          <div aria-label="Filtrar itens por categoria" className="catalog-category-filters mt-7 flex min-w-0 flex-wrap gap-2" role="group">
            {categories.map((category) => (
              <button
                aria-pressed={activeCategory === category}
                className="catalog-category-filter max-w-full"
                key={category}
                onClick={() => setActiveCategory(category)}
                type="button"
              >
                <span aria-hidden="true" className="catalog-category-dot" />
                {category}
              </button>
            ))}
          </div>
          <section aria-label="Itens do cardápio" className="catalog-menu mt-8" id="menu">
            <p aria-live="polite" className="sr-only">
              {visibleProducts.length} itens exibidos
            </p>
            <div className="catalog-product-grid grid min-w-0 gap-5 @2xl:grid-cols-3">
              {visibleProducts.map((product) => (
                <article className="catalog-product-card min-w-0" key={product.name}>
                  <div className="catalog-product-media">
                    <img
                      alt={product.alt}
                      className="catalog-product-image block w-full object-cover"
                      loading="lazy"
                      src={product.image}
                    />
                    {product.badge && <span className="catalog-product-badge">{product.badge}</span>}
                    <span className="catalog-product-price-tag">{product.price}</span>
                  </div>
                  <div className="catalog-product-copy">
                    <p className="catalog-product-category text-xs font-medium uppercase tracking-wide">{product.category}</p>
                    <h3 className="catalog-product-name mt-2 text-lg font-semibold">{product.name}</h3>
                    <p className="catalog-product-description mt-2 min-h-12 text-sm leading-6">{product.description}</p>
                    <a className="catalog-product-link mt-4 flex items-center gap-2 text-sm font-semibold" href="#contato">
                      Pedir pelo WhatsApp
                      <ArrowUpRight aria-hidden="true" size={15} />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </section>

        <section
          className="catalog-section catalog-local grid min-w-0 gap-8 border-t py-12 @2xl:grid-cols-2 @2xl:items-center @sm:py-16"
          id="local"
          style={{ borderColor: 'var(--border)' }}
        >
          <div className="catalog-local-copy min-w-0">
            <DemoLabel>Localização e horário demonstrativos</DemoLabel>
            <h2 className="mt-4 text-2xl font-semibold tracking-tight @sm:text-3xl">Perto de você, no seu ritmo.</h2>
            <p className="catalog-local-intro mt-4 max-w-md text-sm leading-7">
              Um ponto de encontro de bairro para descobrir produtos, conversar e levar algo especial para casa.
            </p>
            <div className="catalog-local-info mt-6">
              <div className="catalog-local-info-item">
                <span aria-hidden="true" className="catalog-local-info-icon">
                  <MapPin size={18} />
                </span>
                <div className="catalog-local-info-copy">
                  <span className="catalog-local-info-label">Endereço</span>
                  <address className="not-italic">Bairro Centro — endereço demonstrativo</address>
                </div>
              </div>
              <div className="catalog-local-info-item">
                <span aria-hidden="true" className="catalog-local-info-icon">
                  <Clock size={18} />
                </span>
                <div className="catalog-local-info-copy">
                  <span className="catalog-local-info-label">Horário</span>
                  <p>Segunda a sábado — horário demonstrativo</p>
                </div>
              </div>
            </div>
            <a className="catalog-text-link mt-6 inline-flex items-center gap-2 text-sm font-semibold" href="#contato">
              Consulte antes de visitar <ArrowUpRight aria-hidden="true" size={15} />
            </a>
          </div>
          <div className="catalog-local-images">
            <figure className="catalog-local-figure catalog-local-figure-large">
              <img
                alt="Pequena equipe trabalhando em torno de um laptop."
                className="catalog-local-image block w-full object-cover"
                loading="lazy"
                src={card1Image}
              />
            </figure>
            <figure className="catalog-local-figure catalog-local-figure-small">
              <img
                alt="Profissional sorrindo enquanto conversa com uma cliente."
                className="catalog-local-image block w-full object-cover"
                loading="lazy"
                src={card3Image}
              />
            </figure>
            <span aria-hidden="true" className="catalog-local-badge">
              Bairro
              <strong>Centro</strong>
            </span>
          </div>
        </section>

        <section className="catalog-contact" id="contato">
          <span aria-hidden="true" className="catalog-contact-glow" />
          <div className="catalog-contact-copy">
            <p className="catalog-contact-eyebrow text-xs font-semibold uppercase tracking-[0.16em]">Atendimento direto</p>
            <h2 className="catalog-contact-title mt-2 text-2xl font-semibold tracking-tight">Fale com o Armazém Motta.</h2>
            <p className="catalog-contact-description mt-2 text-sm">
              Confirme disponibilidade, valores e horário pelo contato do negócio.
            </p>
          </div>
          <div className="catalog-contact-action">
            <a
              className="catalog-button catalog-button-accent catalog-contact-button w-full @sm:w-auto"
              href={buildWhatsAppUrl('Armazém Motta')}
              rel="noreferrer"
              target="_blank"
            >
              <MessageCircle aria-hidden="true" size={17} />
              Pedir pelo WhatsApp
              <ArrowUpRight aria-hidden="true" size={16} />
            </a>
            <span className="catalog-contact-note">Resposta em horário comercial demonstrativo.</span>
          </div>
        </section>
      </main>
    </TemplateFrame>
  )
}
