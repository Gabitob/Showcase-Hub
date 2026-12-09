import { buildWhatsAppUrl } from '../../config/whatsapp'
import { TemplateFrame } from '../shared/TemplateFrame'
import './CleanInstitucionalTemplate.css'

const cleanImages = {
  hero: new URL('../../assets/showcase/optimized/clean-institucional/card-3.webp', import.meta.url).href,
  orientation: new URL('../../assets/showcase/optimized/clean-institucional/card-1.webp', import.meta.url).href,
  planning: new URL('../../assets/showcase/optimized/clean-institucional/card-2.webp', import.meta.url).href,
  followUp: new URL('../../assets/showcase/optimized/clean-institucional/hero.webp', import.meta.url).href,
} as const

export function CleanInstitucionalTemplate() {
  const navigation = [
    { href: '#inicio', label: 'Início' },
    { href: '#servicos', label: 'Soluções' },
    { href: '#credenciais', label: 'Credenciais' },
    { href: '#depoimentos', label: 'Depoimentos' },
    { href: '#contato', label: 'Contato' },
  ]
  const services = [
    {
      label: 'Ponto de partida',
      title: 'Orientação inicial',
      description: 'Um primeiro contato para entender prioridades e próximos passos.',
      image: cleanImages.orientation,
      alt: 'Sala de reunião contemporânea com mesa de trabalho.',
    },
    {
      label: 'Organização',
      title: 'Planejamento claro',
      description: 'Informações organizadas para apoiar decisões com tranquilidade.',
      image: cleanImages.planning,
      alt: 'Equipe de profissionais colaborando em computadores.',
    },
    {
      label: 'Continuidade',
      title: 'Acompanhamento próximo',
      description: 'Um formato de atendimento que mantém as etapas bem definidas.',
      image: cleanImages.followUp,
      alt: 'Corredor iluminado de um escritório contemporâneo.',
    },
  ]

  return (
    <TemplateFrame brand="Ateliê & Co." navigation={navigation}>
      <main className="clean-template mx-auto min-w-0 max-w-6xl px-4 pb-8 @sm:px-8 @sm:pb-10">
        <section
          className="clean-hero min-w-0"
          id="inicio"
        >
          <div className="clean-hero-heading">
            <p className="clean-eyebrow text-xs font-semibold uppercase tracking-[0.16em]" style={{ color: 'var(--primary)' }}>
              Confiança em cada detalhe
            </p>
            <h1 className="clean-hero-title">
              Clareza para escolher{' '}
              <span>o próximo passo.</span>
            </h1>
          </div>
          <div className="clean-hero-intro">
            <p className="clean-hero-description">
              Conheça uma abordagem de atendimento organizada em torno das necessidades de cada pessoa e negócio.
            </p>
            <div className="clean-hero-actions">
              <a
                className="clean-button clean-hero-button inline-flex min-h-11 items-center justify-center rounded-xl px-5 py-3 text-sm font-semibold"
                href="#servicos"
                style={{ backgroundColor: 'var(--primary)', color: 'var(--on-primary)' }}
              >
                Conheça os serviços
              </a>
              <a className="clean-button clean-hero-button clean-hero-button--secondary" href="#credenciais">
                Saiba mais
              </a>
            </div>
            <span className="clean-hero-note">Apresentação demonstrativa · Ateliê &amp; Co.</span>
          </div>
          <figure className="clean-hero-visual">
            <img
              alt="Edifício moderno com fachada de linhas geométricas."
              className="clean-hero-image"
              src={cleanImages.hero}
            />
            <figcaption className="clean-photo-caption">
              <span>Ateliê &amp; Co.</span>
              <span>Imagem ilustrativa</span>
            </figcaption>
          </figure>
        </section>

        <section className="clean-section clean-services" id="servicos">
          <header className="clean-services-heading">
            <div>
              <p className="clean-eyebrow text-xs font-semibold uppercase tracking-[0.16em]" style={{ color: 'var(--primary)' }}>
                Um caminho claro
              </p>
              <h2>Serviços apresentados com transparência.</h2>
            </div>
            <div className="clean-services-aside">
              <p className="clean-services-intro">
                Uma estrutura simples para entender prioridades, organizar informações e acompanhar cada etapa.
              </p>
              <span className="clean-services-note">Fotografias ilustrativas</span>
            </div>
          </header>
          <div className="clean-services-layout">
            <article className="clean-service-feature">
              <div className="clean-service-feature-image">
                <img alt={services[0].alt} loading="lazy" src={services[0].image} />
                <span>Imagem ilustrativa</span>
              </div>
              <div className="clean-service-feature-copy">
                <span className="clean-service-kicker">{services[0].label}</span>
                <h3>{services[0].title}</h3>
                <p>{services[0].description}</p>
              </div>
            </article>
            <div className="clean-service-list">
              {services.slice(1).map((service) => (
                <article className="clean-service-row" key={service.title}>
                  <div className="clean-service-row-image">
                    <img alt={service.alt} loading="lazy" src={service.image} />
                  </div>
                  <div className="clean-service-row-copy">
                    <span className="clean-service-kicker">{service.label}</span>
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="clean-credentials" id="credenciais">
          <div className="clean-credentials-intro">
            <span className="clean-demo-label">Exemplos demonstrativos</span>
            <p className="clean-credentials-eyebrow">Princípios de atendimento</p>
            <h2>Credenciais que podem gerar confiança.</h2>
            <p className="clean-credentials-description">
              Informações claras ajudam cada negócio a apresentar sua própria experiência com transparência.
            </p>
          </div>
          <ul className="clean-credentials-list">
            <li className="clean-credential">
              <span>Etapas de atendimento explicadas com clareza.</span>
            </li>
            <li className="clean-credential">
              <span>Formação e experiência da equipe descritas pelo próprio negócio.</span>
            </li>
            <li className="clean-credential">
              <span>Compromissos de atendimento apresentados de forma objetiva.</span>
            </li>
            <li className="clean-credential">
              <span>Informações verificáveis, sem números ou títulos inventados.</span>
            </li>
          </ul>
        </section>

        <section className="clean-testimonials" id="depoimentos">
          <div className="clean-testimonial-heading">
            <span className="clean-demo-label">Depoimentos fictícios para demonstração</span>
            <h2>Uma experiência acolhedora começa na conversa.</h2>
          </div>
          <blockquote className="clean-testimonial">
            <span aria-hidden="true" className="clean-testimonial-mark">“</span>
            <div className="clean-testimonial-copy">
              <p>O processo ficou claro desde o primeiro contato e cada etapa foi apresentada com cuidado.</p>
              <footer>Exemplo fictício — sem identificação de cliente</footer>
            </div>
          </blockquote>
        </section>

        <section className="clean-contact" id="contato">
          <div className="clean-contact-copy">
            <p className="text-xs font-semibold uppercase tracking-[0.16em]" style={{ color: 'var(--primary)' }}>
              Próxima conversa
            </p>
            <h2>Vamos entender o que você precisa.</h2>
            <p>Apresente seu contexto e converse com a equipe sobre os próximos passos.</p>
          </div>
          <a
            className="clean-button clean-contact-button inline-flex min-h-11 items-center justify-center rounded-xl px-5 py-3 text-sm font-semibold"
            href={buildWhatsAppUrl('Ateliê & Co.')}
            rel="noreferrer"
            style={{ backgroundColor: 'var(--primary)', color: 'var(--on-primary)' }}
            target="_blank"
          >
            Fale conosco
          </a>
        </section>
      </main>
      <footer className="clean-footer">
        <div className="clean-footer-inner">
          <a className="clean-footer-brand" href="#inicio">Ateliê &amp; Co.</a>
          <nav aria-label="Navegação do rodapé" className="clean-footer-navigation">
            <a href="#inicio">Início</a>
            <a href="#servicos">Soluções</a>
            <a href="#credenciais">Credenciais</a>
            <a href="#depoimentos">Depoimentos</a>
            <a href="#contato">Contato</a>
          </nav>
          <a
            className="clean-footer-whatsapp"
            href={buildWhatsAppUrl('Ateliê & Co.')}
            rel="noreferrer"
            target="_blank"
          >
            Fale pelo WhatsApp
          </a>
          <p className="clean-footer-legal">
            © {new Date().getFullYear()} Ateliê &amp; Co. Todos os direitos reservados.
          </p>
        </div>
      </footer>
    </TemplateFrame>
  )
}
