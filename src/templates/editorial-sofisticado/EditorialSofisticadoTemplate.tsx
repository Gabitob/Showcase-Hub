import card1Image from '../../assets/showcase/optimized/editorial-sofisticado/card-1.webp'
import card2Image from '../../assets/showcase/optimized/editorial-sofisticado/card-2.webp'
import card3Image from '../../assets/showcase/optimized/editorial-sofisticado/card-3.webp'
import heroImage from '../../assets/showcase/optimized/editorial-sofisticado/hero.webp'
import { buildWhatsAppUrl } from '../../config/whatsapp'
import { DemoLabel } from '../shared/DemoLabel'
import { TemplateFrame } from '../shared/TemplateFrame'
import './EditorialSofisticadoTemplate.css'

export function EditorialSofisticadoTemplate() {
  const navigation = [
    { href: '#portfolio', label: 'Portfólio' },
    { href: '#sobre', label: 'Sobre' },
    { href: '#processo', label: 'Processo' },
    { href: '#contato', label: 'Contato' },
  ]
  const projects = [
    {
      title: 'Projetos com identidade',
      description: 'Volume, luz e materialidade em diálogo.',
      image: card1Image,
      alt: 'Interior contemporâneo com móveis e acabamentos em madeira.',
    },
    {
      title: 'Curadoria de materiais',
      description: 'Texturas escolhidas para uma composição autoral.',
      image: card2Image,
      alt: 'Edifício de arquitetura contemporânea.',
    },
    {
      title: 'Processo colaborativo',
      description: 'Referências que aproximam ideia e espaço.',
      image: card3Image,
      alt: 'Xícara de café sobre uma mesa de madeira.',
    },
  ]

  return (
    <TemplateFrame brand="Forma Editorial" navigation={navigation}>
      <main className="editorial-template mx-auto min-w-0 max-w-7xl px-4 pb-20 @sm:px-8 @sm:pb-28">
        <section
          className="editorial-hero grid min-w-0 gap-8 py-8 @sm:py-16 @4xl:grid-cols-[0.8fr_1.2fr] @4xl:items-center @4xl:gap-14"
          id="inicio"
        >
          <div className="editorial-hero-copy min-w-0 @4xl:py-10">
            <DemoLabel>Portfólio demonstrativo</DemoLabel>
            <p className="editorial-eyebrow mt-8 text-[10px] font-semibold uppercase tracking-[0.24em]" style={{ color: 'var(--primary)' }}>
              Forma Editorial · Estudos visuais
            </p>
            <h1 className="editorial-hero-title mt-4 break-words font-serif text-5xl font-medium leading-[0.98] tracking-[-0.045em] @sm:text-6xl @3xl:text-7xl">
              Espaços que contam <em>histórias.</em>
            </h1>
            <p className="editorial-hero-description mt-6 max-w-lg text-base leading-7 opacity-75">
              Ideias, espaços e marcas ganham novas perspectivas quando cada detalhe encontra seu lugar.
            </p>
            <a
              className="editorial-text-link mt-8 inline-flex items-center gap-3 border-b pb-2 text-sm font-semibold"
              href="#portfolio"
              style={{ borderColor: 'var(--primary)', color: 'var(--primary)' }}
            >
              Explorar estudos <span aria-hidden="true">↘</span>
            </a>
          </div>
          <figure className="editorial-hero-figure relative min-w-0">
            <img
              alt="Sala de estar elegante com móveis contemporâneos."
              className="editorial-hero-image block w-full object-cover"
              src={heroImage}
            />
            <figcaption className="editorial-image-caption mt-3 flex justify-between gap-4 text-[10px] uppercase tracking-[0.14em] opacity-60">
              <span>Composição espacial</span>
              <span>01 — Exemplo ilustrativo</span>
            </figcaption>
          </figure>
        </section>

        <section className="editorial-section editorial-portfolio border-t py-12 @sm:py-16" id="portfolio" style={{ borderColor: 'var(--border)' }}>
          <div className="editorial-section-heading flex flex-col gap-4 @sm:flex-row @sm:items-end @sm:justify-between">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em]" style={{ color: 'var(--primary)' }}>
                Seleção visual
              </p>
              <h2 className="mt-3 font-serif text-4xl font-medium tracking-tight @sm:text-5xl">
                Matéria, luz e intenção.
              </h2>
            </div>
            <DemoLabel>Estudos demonstrativos</DemoLabel>
          </div>
          <div className="editorial-project-grid mt-9 grid min-w-0 gap-x-6 gap-y-10 @2xl:grid-cols-12">
            {projects.map((project, index) => (
              <figure
                className={`editorial-project editorial-project-${index + 1} min-w-0 ${index === 0 ? '@2xl:col-span-7' : index === 1 ? '@2xl:col-span-5 @2xl:mt-16' : '@2xl:col-span-8 @2xl:col-start-3'}`}
                key={project.title}
              >
                <img
                  alt={project.alt}
                  className="editorial-project-image block w-full object-cover"
                  loading="lazy"
                  src={project.image}
                  style={{ aspectRatio: '3 / 2' }}
                />
                <figcaption className="editorial-project-caption mt-4 flex flex-col gap-1 border-t pt-3 @sm:flex-row @sm:items-baseline @sm:justify-between" style={{ borderColor: 'var(--border)' }}>
                  <span className="editorial-project-title font-serif text-xl">{project.title}</span>
                  <span className="editorial-project-description text-xs opacity-65">{project.description}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="editorial-section editorial-about grid gap-8 border-t py-12 @2xl:grid-cols-2 @sm:py-16" id="sobre" style={{ borderColor: 'var(--border)' }}>
          <div>
            <DemoLabel>Exemplo de apresentação</DemoLabel>
            <h2 className="mt-4 max-w-xl font-serif text-3xl leading-tight @sm:text-4xl">
              Um olhar autoral para cada contexto.
            </h2>
          </div>
          <p className="editorial-about-description max-w-xl self-end text-base leading-7 opacity-75">
            A direção visual pode acompanhar projetos de arquitetura, estúdios criativos e marcas autorais sem limitar o estilo a um único setor.
          </p>
        </section>

        <section className="editorial-section editorial-process grid gap-8 border-t py-12 @2xl:grid-cols-[0.6fr_1.4fr] @sm:py-16" id="processo" style={{ borderColor: 'var(--border)' }}>
          <h2 className="editorial-process-title font-serif text-3xl">Processo em três movimentos.</h2>
          <ol className="editorial-process-list grid gap-5 @sm:grid-cols-3">
            {['Escutar', 'Investigar', 'Compor'].map((step, index) => (
              <li className="editorial-process-step border-t pt-3" key={step} style={{ borderColor: 'var(--border)' }}>
                <span className="editorial-process-index text-xs opacity-55">0{index + 1}</span>
                <h3 className="editorial-process-name mt-3 font-serif text-xl">{step}</h3>
                <p className="editorial-process-description mt-2 text-sm leading-6 opacity-70">Etapa demonstrativa, adaptável ao processo de cada projeto.</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="editorial-section editorial-contact flex flex-col gap-5 border-t py-10 @sm:flex-row @sm:items-center @sm:justify-between" id="contato" style={{ borderColor: 'var(--border)' }}>
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em]" style={{ color: 'var(--primary)' }}>
              Próximo capítulo
            </p>
            <h2 className="mt-2 font-serif text-3xl">Vamos conversar sobre sua ideia?</h2>
          </div>
          <a
            className="editorial-contact-button inline-flex min-h-11 items-center justify-center border px-5 py-3 text-sm font-semibold"
            href={buildWhatsAppUrl('Forma Editorial')}
            rel="noreferrer"
            style={{ borderColor: 'var(--border)', color: 'var(--text)' }}
            target="_blank"
          >
            Iniciar conversa
          </a>
        </section>
      </main>
    </TemplateFrame>
  )
}
