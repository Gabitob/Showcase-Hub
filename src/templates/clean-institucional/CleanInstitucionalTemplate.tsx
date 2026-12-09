import card1Image from '../../assets/showcase/optimized/clean-institucional/card-1.webp'
import card2Image from '../../assets/showcase/optimized/clean-institucional/card-2.webp'
import card3Image from '../../assets/showcase/optimized/clean-institucional/card-3.webp'
import heroImage from '../../assets/showcase/optimized/clean-institucional/hero.webp'
import { buildWhatsAppUrl } from '../../config/whatsapp'
import { DemoLabel } from '../shared/DemoLabel'
import { TemplateFrame } from '../shared/TemplateFrame'
import './CleanInstitucionalTemplate.css'

export function CleanInstitucionalTemplate() {
  const navigation = [
    { href: '#servicos', label: 'Serviços' },
    { href: '#credenciais', label: 'Credenciais' },
    { href: '#depoimentos', label: 'Depoimentos' },
    { href: '#contato', label: 'Contato' },
  ]
  const services = [
    {
      title: 'Orientação inicial',
      description: 'Um primeiro contato para entender prioridades e próximos passos.',
      image: card1Image,
      alt: 'Sala de reunião contemporânea com mesa de trabalho.',
    },
    {
      title: 'Planejamento claro',
      description: 'Informações organizadas para apoiar decisões com tranquilidade.',
      image: card2Image,
      alt: 'Equipe de profissionais colaborando em computadores.',
    },
    {
      title: 'Acompanhamento próximo',
      description: 'Um formato de atendimento que mantém as etapas bem definidas.',
      image: card3Image,
      alt: 'Edifício moderno com fachada de linhas geométricas.',
    },
  ]

  return (
    <TemplateFrame brand="Ateliê & Co." navigation={navigation}>
      <main className="clean-template mx-auto min-w-0 max-w-6xl px-4 pb-16 @sm:px-8 @sm:pb-24">
        <section
          className="clean-hero grid min-w-0 items-center gap-8 py-8 @sm:py-14 @4xl:grid-cols-[1.05fr_0.95fr] @4xl:gap-14"
          id="inicio"
        >
          <div className="clean-hero-copy min-w-0">
            <p className="clean-eyebrow text-xs font-semibold uppercase tracking-[0.16em]" style={{ color: 'var(--primary)' }}>
              Confiança em cada detalhe
            </p>
            <h1 className="clean-hero-title mt-4 break-words text-4xl font-semibold leading-[1.08] tracking-[-0.04em] @sm:text-5xl">
              Clareza para escolher o próximo passo.
            </h1>
            <p className="clean-hero-description mt-5 max-w-xl text-sm leading-7 opacity-75 @sm:text-base">
              Conheça uma abordagem de atendimento organizada em torno das necessidades de cada pessoa e negócio.
            </p>
            <a
              className="clean-button clean-hero-button mt-7 inline-flex min-h-11 w-full items-center justify-center rounded-xl px-5 py-3 text-sm font-semibold @sm:w-auto"
              href="#servicos"
              style={{ backgroundColor: 'var(--primary)', color: 'var(--on-primary)' }}
            >
              Conheça os serviços
            </a>
          </div>
          <div className="clean-hero-visual">
            <img
              alt="Corredor iluminado de um escritório contemporâneo."
              className="clean-hero-image block w-full rounded-3xl object-cover"
              src={heroImage}
            />
          </div>
        </section>

        <section className="clean-section clean-services border-t py-12 @sm:py-16" id="servicos" style={{ borderColor: 'var(--border)' }}>
          <div className="clean-section-heading max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em]" style={{ color: 'var(--primary)' }}>
              Um caminho claro
            </p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight @sm:text-3xl">
              Serviços apresentados com transparência.
            </h2>
          </div>
          <div className="clean-services-grid mt-8 grid min-w-0 gap-5 @2xl:grid-cols-3">
            {services.map((service) => (
              <article
                className="clean-service-card min-w-0 overflow-hidden rounded-2xl border"
                key={service.title}
                style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
              >
                <img
                  alt={service.alt}
                  className="clean-service-image block w-full object-cover"
                  loading="lazy"
                  src={service.image}
                  style={{ aspectRatio: '3 / 2' }}
                />
                <div className="clean-service-copy p-5">
                  <h3 className="font-semibold">{service.title}</h3>
                  <p className="mt-2 text-sm leading-6 opacity-70">{service.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          className="clean-credentials grid gap-6 rounded-3xl border p-6 @2xl:grid-cols-[0.7fr_1.3fr] @sm:p-9"
          id="credenciais"
          style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
        >
          <div>
            <DemoLabel>Exemplos demonstrativos</DemoLabel>
            <h2 className="mt-4 text-2xl font-semibold tracking-tight">Credenciais que podem gerar confiança.</h2>
          </div>
          <ul className="clean-credentials-list grid gap-3 text-sm leading-6 @sm:grid-cols-2">
            <li className="clean-credential rounded-xl border p-4" style={{ borderColor: 'var(--border)' }}>
              Etapas de atendimento explicadas com clareza.
            </li>
            <li className="clean-credential rounded-xl border p-4" style={{ borderColor: 'var(--border)' }}>
              Formação e experiência da equipe descritas pelo próprio negócio.
            </li>
            <li className="clean-credential rounded-xl border p-4" style={{ borderColor: 'var(--border)' }}>
              Compromissos de atendimento apresentados de forma objetiva.
            </li>
            <li className="clean-credential rounded-xl border p-4" style={{ borderColor: 'var(--border)' }}>
              Informações verificáveis, sem números ou títulos inventados.
            </li>
          </ul>
        </section>

        <section className="clean-testimonials py-12 @sm:py-16" id="depoimentos">
          <div className="flex flex-col gap-4 @sm:flex-row @sm:items-end @sm:justify-between">
            <div>
              <DemoLabel>Depoimentos fictícios para demonstração</DemoLabel>
              <h2 className="mt-4 text-2xl font-semibold tracking-tight @sm:text-3xl">
                Uma experiência acolhedora começa na conversa.
              </h2>
            </div>
          </div>
          <blockquote
            className="clean-testimonial mt-6 max-w-3xl rounded-2xl border p-6 text-lg leading-8 @sm:p-8"
            style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
          >
            “O processo ficou claro desde o primeiro contato e cada etapa foi apresentada com cuidado.”
            <footer className="mt-4 text-xs font-medium uppercase tracking-wide opacity-60">
              Exemplo fictício — sem identificação de cliente
            </footer>
          </blockquote>
        </section>

        <section
          className="clean-contact flex flex-col gap-5 rounded-3xl p-6 @sm:flex-row @sm:items-center @sm:justify-between @sm:p-9"
          id="contato"
          style={{ backgroundColor: 'var(--surface)' }}
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em]" style={{ color: 'var(--primary)' }}>
              Próxima conversa
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight">Vamos entender o que você precisa.</h2>
          </div>
          <a
            className="clean-button clean-contact-button inline-flex min-h-11 w-full items-center justify-center rounded-xl px-5 py-3 text-sm font-semibold @sm:w-auto"
            href={buildWhatsAppUrl('Ateliê & Co.')}
            rel="noreferrer"
            style={{ backgroundColor: 'var(--primary)', color: 'var(--on-primary)' }}
            target="_blank"
          >
            Fale conosco
          </a>
        </section>
      </main>
    </TemplateFrame>
  )
}
