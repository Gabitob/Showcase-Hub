import { useState } from 'react'
import card1Image from '../../assets/showcase/optimized/catalogo-local/card-1.webp'
import card3Image from '../../assets/showcase/optimized/catalogo-local/card-3.webp'
import heroImage from '../../assets/showcase/optimized/catalogo-local/hero.webp'
import productImage from '../../assets/showcase/optimized/catalogo-local/product-1.webp'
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
  },
  {
    name: 'Bebida gelada',
    category: 'Bebidas',
    description: 'Uma alternativa refrescante do cardápio demonstrativo.',
    price: 'R$ 12,00',
  },
  {
    name: 'Combo para compartilhar',
    category: 'Para compartilhar',
    description: 'Uma sugestão de combinação para pedir em grupo.',
    price: 'R$ 24,00',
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
    <TemplateFrame brand="Casa da Praça" navigation={navigation}>
      <main className="catalog-template mx-auto min-w-0 max-w-6xl px-4 pb-16 @sm:px-8 @sm:pb-24">
        <section
          className="catalog-hero grid min-w-0 gap-7 py-8 @sm:py-14 @4xl:grid-cols-[0.9fr_1.1fr] @4xl:items-center @4xl:gap-12"
          id="inicio"
        >
          <div className="catalog-hero-copy min-w-0">
            <DemoLabel>Comércio local demonstrativo</DemoLabel>
            <p className="catalog-eyebrow mt-5 text-xs font-semibold uppercase tracking-[0.16em]" style={{ color: 'var(--primary)' }}>
              Feito perto, feito com carinho
            </p>
            <h1 className="catalog-hero-title mt-3 break-words text-4xl font-semibold leading-[1.05] tracking-[-0.04em] @sm:text-5xl">
              Encontre algo especial para hoje.
            </h1>
            <p className="catalog-hero-description mt-5 max-w-xl text-sm leading-7 opacity-75 @sm:text-base">
              Explore as categorias, conheça uma seleção da casa e converse diretamente sobre seu pedido.
            </p>
            <a
              className="catalog-button catalog-hero-button mt-7 inline-flex min-h-11 w-full items-center justify-center rounded-full px-5 py-3 text-sm font-semibold @sm:w-auto"
              href="#menu"
              style={{ backgroundColor: 'var(--primary)', color: 'var(--on-primary)' }}
            >
              Ver cardápio
            </a>
          </div>
          <figure className="catalog-hero-visual">
            <img
              alt="Xícara de café sobre uma mesa de madeira vista de cima."
              className="catalog-hero-image block w-full object-cover"
              src={heroImage}
            />
          </figure>
        </section>

        <section className="catalog-section catalog-categories border-t py-12 @sm:py-16" id="categorias" style={{ borderColor: 'var(--border)' }}>
          <div className="catalog-section-heading flex flex-col gap-4 @sm:flex-row @sm:items-end @sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em]" style={{ color: 'var(--primary)' }}>
                Escolha por categoria
              </p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight @sm:text-3xl">O que combina com você?</h2>
            </div>
            <DemoLabel>Itens e valores demonstrativos</DemoLabel>
          </div>
          <div aria-label="Filtrar itens por categoria" className="catalog-category-filters mt-6 flex min-w-0 flex-wrap gap-2" role="group">
            {categories.map((category) => (
              <button
                aria-pressed={activeCategory === category}
                className="catalog-category-filter max-w-full rounded-full border px-4 py-2 text-sm font-medium transition"
                key={category}
                onClick={() => setActiveCategory(category)}
                style={{
                  backgroundColor: activeCategory === category ? 'var(--primary)' : 'var(--surface)',
                  borderColor: 'var(--border)',
                  color: activeCategory === category ? 'var(--on-primary)' : 'var(--text)',
                }}
                type="button"
              >
                {category}
              </button>
            ))}
          </div>
          <section aria-label="Itens do cardápio" className="catalog-menu mt-7" id="menu">
            <p aria-live="polite" className="sr-only">
              {visibleProducts.length} itens exibidos
            </p>
            <div className="catalog-product-grid grid min-w-0 gap-4 @2xl:grid-cols-3">
              {visibleProducts.map((product) => (
                <article
                  className="catalog-product-card min-w-0 overflow-hidden rounded-2xl border"
                  key={product.name}
                  style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
                >
                  <img
                    alt="Xícara de café servida sobre uma mesa rústica."
                    className="catalog-product-image block w-full object-cover"
                    loading="lazy"
                    src={productImage}
                    style={{ aspectRatio: '1 / 1' }}
                  />
                  <div className="catalog-product-copy p-5">
                    <p className="catalog-product-category text-xs font-medium uppercase tracking-wide opacity-60">{product.category}</p>
                    <h3 className="catalog-product-name mt-2 text-lg font-semibold">{product.name}</h3>
                    <p className="catalog-product-description mt-2 min-h-12 text-sm leading-6 opacity-70">{product.description}</p>
                    <div className="catalog-product-price-row mt-4 flex flex-wrap items-center justify-between gap-3 border-t pt-4" style={{ borderColor: 'var(--border)' }}>
                      <span className="catalog-product-price font-semibold">{product.price}</span>
                      <DemoLabel>Preço demonstrativo</DemoLabel>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </section>

        <section
          className="catalog-section catalog-local grid min-w-0 gap-6 border-t py-12 @2xl:grid-cols-2 @2xl:items-center @sm:py-16"
          id="local"
          style={{ borderColor: 'var(--border)' }}
        >
          <div className="catalog-local-copy min-w-0">
            <DemoLabel>Localização e horário demonstrativos</DemoLabel>
            <h2 className="mt-4 text-2xl font-semibold tracking-tight @sm:text-3xl">Perto de você, no seu ritmo.</h2>
            <address className="mt-5 not-italic text-sm leading-7 opacity-75">
              Bairro Centro — endereço demonstrativo
              <br />
              Segunda a sábado — horário demonstrativo
            </address>
            <a
              className="catalog-text-link mt-5 inline-flex items-center gap-2 text-sm font-semibold"
              href="#contato"
              style={{ color: 'var(--primary)' }}
            >
              Consulte antes de visitar <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className="catalog-local-images grid min-w-0 gap-4 @sm:grid-cols-2">
            <img
              alt="Pequena equipe trabalhando em torno de um laptop."
              className="catalog-local-image block w-full rounded-2xl object-cover"
              loading="lazy"
              src={card1Image}
              style={{ aspectRatio: '3 / 2' }}
            />
            <img
              alt="Profissional sorrindo enquanto conversa com uma cliente."
              className="catalog-local-image block w-full rounded-2xl object-cover"
              loading="lazy"
              src={card3Image}
              style={{ aspectRatio: '3 / 2' }}
            />
          </div>
        </section>

        <section
          className="catalog-contact flex min-w-0 flex-col gap-5 rounded-3xl p-6 @sm:flex-row @sm:items-center @sm:justify-between @sm:p-9"
          id="contato"
          style={{ backgroundColor: 'var(--surface)' }}
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em]" style={{ color: 'var(--primary)' }}>
              Atendimento direto
            </p>
            <h2 className="catalog-contact-title mt-2 text-2xl font-semibold tracking-tight">Fale com a Casa da Praça.</h2>
            <p className="mt-2 text-sm opacity-70">Confirme disponibilidade, valores e horário pelo contato do negócio.</p>
          </div>
          <a
            className="catalog-button catalog-contact-button inline-flex min-h-11 w-full items-center justify-center rounded-full px-5 py-3 text-sm font-semibold @sm:w-auto"
            href={buildWhatsAppUrl('Casa da Praça')}
            rel="noreferrer"
            style={{ backgroundColor: 'var(--primary)', color: 'var(--on-primary)' }}
            target="_blank"
          >
            Pedir pelo WhatsApp
          </a>
        </section>
      </main>
    </TemplateFrame>
  )
}
