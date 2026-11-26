import { useState } from 'react'
import { ArrowUpRight, Check, Menu, Sparkles, X } from 'lucide-react'

export type TemplateImageAsset = {
  src: string
  alt: string
  objectPosition: string
  aspectRatio: '16 / 9' | '3 / 2' | '1 / 1'
}

export type TemplatePreviewProps = {
  brand: string
  eyebrow: string
  title: string
  description: string
  highlights: string[]
  heroImage: TemplateImageAsset
  highlightImages: [TemplateImageAsset, TemplateImageAsset, TemplateImageAsset]
}

export function TemplatePreview({
  brand,
  eyebrow,
  title,
  description,
  highlights,
  heroImage,
  highlightImages,
}: TemplatePreviewProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div
      className="min-h-[700px] min-w-0"
      style={{ backgroundColor: 'var(--bg)', color: 'var(--text)' }}
    >
      <header
        className="border-b px-4 py-4 @sm:px-10 @sm:py-5"
        style={{ borderColor: 'var(--secondary)' }}
      >
        <div className="flex items-center justify-between gap-3">
          <a className="min-w-0 break-words text-sm font-bold tracking-tight @sm:text-base" href="#preview">
            {brand}
          </a>
          <nav aria-label={`${brand} - navegação`} className="hidden items-center gap-7 @2xl:flex">
            <a className="text-xs opacity-70" href="#servicos">Soluções</a>
            <a className="text-xs opacity-70" href="#destaques">Destaques</a>
            <a className="text-xs opacity-70" href="#contato">Sobre</a>
            <button
              className="rounded-full px-4 py-2 text-xs font-semibold text-white"
              style={{ backgroundColor: 'var(--primary)' }}
              type="button"
            >
              Fale conosco
            </button>
          </nav>
          <button
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            className="flex size-9 shrink-0 items-center justify-center rounded-full @2xl:hidden"
            onClick={() => setMobileMenuOpen((isOpen) => !isOpen)}
            style={{ backgroundColor: 'var(--surface)' }}
            type="button"
          >
            {mobileMenuOpen ? (
              <X aria-hidden="true" size={18} />
            ) : (
              <Menu aria-hidden="true" size={18} />
            )}
          </button>
        </div>
        {mobileMenuOpen && (
          <nav
            aria-label={`${brand} - navegação`}
            className="mt-4 flex flex-col gap-3 border-t pt-4 @2xl:hidden"
            style={{ borderColor: 'var(--secondary)' }}
          >
            <a className="text-sm opacity-75" href="#servicos">Soluções</a>
            <a className="text-sm opacity-75" href="#destaques">Destaques</a>
            <a className="text-sm opacity-75" href="#contato">Sobre</a>
            <button
              className="w-full rounded-full px-4 py-2.5 text-sm font-semibold text-white"
              style={{ backgroundColor: 'var(--primary)' }}
              type="button"
            >
              Fale conosco
            </button>
          </nav>
        )}
      </header>

      <main className="mx-auto min-w-0 max-w-6xl px-4 pb-12 @sm:px-10 @sm:pb-24">
        <section
          className="relative mt-4 overflow-hidden rounded-[1.5rem] px-4 py-8 @sm:mt-10 @sm:rounded-[1.75rem] @sm:px-12 @sm:py-20 @4xl:grid @4xl:grid-cols-2 @4xl:items-center @4xl:gap-8 @3xl:px-16"
          style={{ backgroundColor: 'var(--surface)' }}
        >
          <div
            aria-hidden="true"
            className="absolute -right-20 -top-24 z-0 hidden size-64 rounded-full opacity-10 blur-3xl @2xl:block"
            style={{ backgroundColor: 'var(--primary)' }}
          />
          <div className="relative z-10 min-w-0 max-w-2xl @4xl:max-w-none">
            <p
              className="inline-flex max-w-full items-center gap-2 text-[10px] font-bold uppercase tracking-[0.14em] @sm:text-xs @sm:tracking-[0.18em]"
              style={{ color: 'var(--primary)' }}
            >
              <Sparkles aria-hidden="true" size={14} />
              {eyebrow}
            </p>
            <h1 className="mt-4 break-words text-3xl font-semibold leading-[1.1] tracking-[-0.04em] @sm:mt-5 @sm:text-5xl @sm:leading-[1.06] @sm:tracking-[-0.045em] @3xl:text-6xl">
              {title}
            </h1>
            <p className="mt-4 max-w-xl break-words text-sm leading-6 opacity-75 @sm:mt-5 @sm:text-base @sm:leading-8">
              {description}
            </p>
            <button
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full px-4 py-3 text-xs font-semibold text-white @sm:mt-8 @sm:w-auto @sm:px-5 @sm:text-sm"
              style={{ backgroundColor: 'var(--primary)' }}
              type="button"
            >
              Conheça nosso trabalho
              <ArrowUpRight aria-hidden="true" size={16} />
            </button>
          </div>
          <img
            alt={heroImage.alt}
            className="relative z-10 mt-8 block w-full min-w-0 rounded-2xl object-cover @4xl:mt-0"
            src={heroImage.src}
            style={{
              aspectRatio: heroImage.aspectRatio,
              objectPosition: heroImage.objectPosition,
            }}
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-16 -right-16 z-0 hidden size-64 rounded-full border-[32px] opacity-20 @4xl:block"
            style={{ borderColor: 'var(--secondary)' }}
          />
        </section>

        <section className="pt-10 @sm:pt-16" id="destaques">
          <div className="flex min-w-0 flex-col justify-between gap-3 @sm:flex-row @sm:items-end">
            <div>
              <p
                className="text-[10px] font-bold uppercase tracking-[0.18em] @sm:text-xs"
                style={{ color: 'var(--primary)' }}
              >
                Feito para você
              </p>
              <h2 className="mt-2 break-words text-xl font-semibold tracking-tight @sm:text-3xl">
                Um jeito melhor de fazer acontecer.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-6 opacity-65 @sm:text-xs">
              Uma experiência clara, útil e pensada para aproximar sua marca das pessoas.
            </p>
          </div>

          <div className="mt-6 grid min-w-0 grid-cols-1 gap-4 @sm:mt-7 @2xl:grid-cols-2 @4xl:grid-cols-3">
            {highlights.map((highlight, index) => (
              <article
                className="min-w-0 rounded-2xl border p-4 @sm:p-6"
                id={index === 0 ? 'servicos' : undefined}
                key={highlight}
                style={{
                  backgroundColor: 'var(--surface)',
                  borderColor: 'var(--secondary)',
                }}
              >
                <img
                  alt={highlightImages[index].alt}
                  className="mb-4 w-full rounded-xl object-cover"
                  loading="lazy"
                  src={highlightImages[index].src}
                  style={{
                    aspectRatio: highlightImages[index].aspectRatio,
                    objectPosition: highlightImages[index].objectPosition,
                  }}
                />
                <span
                  className="flex size-9 items-center justify-center rounded-xl text-white"
                  style={{ backgroundColor: index === 1 ? 'var(--secondary)' : 'var(--primary)' }}
                >
                  <Check aria-hidden="true" size={17} />
                </span>
                <h3 className="mt-5 break-words text-sm font-semibold">{highlight}</h3>
                <p className="mt-2 text-xs leading-6 opacity-65">
                  Soluções cuidadosas para oferecer uma experiência que faz sentido.
                </p>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}
