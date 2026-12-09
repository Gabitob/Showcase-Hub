import card1Image from '../../assets/showcase/optimized/corporativo-tech/card-1.webp'
import card2Image from '../../assets/showcase/optimized/corporativo-tech/card-2.webp'
import card3Image from '../../assets/showcase/optimized/corporativo-tech/card-3.webp'
import heroImage from '../../assets/showcase/optimized/corporativo-tech/hero.webp'
import { buildWhatsAppUrl } from '../../config/whatsapp'
import { DemoLabel } from '../shared/DemoLabel'
import { TemplateFrame } from '../shared/TemplateFrame'
import './CorporativoTechTemplate.css'

export function CorporativoTechTemplate() {
  const navigation = [
    { href: '#solucoes', label: 'Soluções' },
    { href: '#plataforma', label: 'Plataforma' },
    { href: '#indicadores', label: 'Indicadores' },
    { href: '#casos', label: 'Casos de uso' },
    { href: '#contato', label: 'Contato B2B' },
  ]
  const solutions = [
    {
      title: 'Integração de sistemas',
      description: 'Conecte fluxos de trabalho e ferramentas conforme a arquitetura do negócio.',
      image: card1Image,
      alt: 'Sala de reunião contemporânea em um escritório.',
    },
    {
      title: 'Automação operacional',
      description: 'Mapeie tarefas repetitivas e avalie oportunidades de automação.',
      image: card2Image,
      alt: 'Equipe colaborando diante de computadores.',
    },
    {
      title: 'Dados para decisões',
      description: 'Organize informações para apoiar análises e planejamento.',
      image: card3Image,
      alt: 'Edifício de escritórios com arquitetura contemporânea.',
    },
  ]
  const indicators = ['Disponibilidade', 'Integrações ativas', 'Tempo de resposta']
  const useCases = [
    'Conectar ferramentas usadas por equipes distribuídas.',
    'Organizar dados operacionais em fluxos consultáveis.',
    'Planejar a evolução de produtos e serviços digitais.',
  ]

  return (
    <TemplateFrame brand="Nexora" navigation={navigation}>
      <main className="corporate-template mx-auto min-w-0 max-w-7xl px-4 pb-16 @sm:px-8 @sm:pb-24">
        <section
          className="corporate-hero grid min-w-0 gap-7 py-8 @sm:py-14 @4xl:grid-cols-[0.85fr_1.15fr] @4xl:items-center @4xl:gap-12"
          id="inicio"
        >
          <div className="corporate-hero-copy min-w-0">
            <DemoLabel>Apresentação B2B demonstrativa</DemoLabel>
            <p className="corporate-eyebrow mt-5 text-xs font-semibold uppercase tracking-[0.18em]" style={{ color: 'var(--primary)' }}>
              Tecnologia com propósito
            </p>
            <h1 className="corporate-hero-title mt-3 break-words text-4xl font-semibold leading-[1.04] tracking-[-0.045em] @sm:text-5xl @3xl:text-6xl">
              Construa o que vem a seguir.
            </h1>
            <p className="corporate-hero-description mt-5 max-w-xl text-sm leading-7 opacity-75 @sm:text-base">
              Explore um exemplo de apresentação de soluções digitais para empresas, equipes técnicas e serviços B2B.
            </p>
            <div className="corporate-hero-actions mt-7 flex min-w-0 flex-col gap-3 @sm:flex-row">
              <a
                className="corporate-button corporate-primary-button inline-flex min-h-11 w-full items-center justify-center rounded-xl px-5 py-3 text-sm font-semibold @sm:w-auto"
                href="#solucoes"
                style={{ backgroundColor: 'var(--primary)', color: 'var(--on-primary)' }}
              >
                Explorar soluções
              </a>
              <a
                className="corporate-button corporate-secondary-button inline-flex min-h-11 w-full items-center justify-center rounded-xl border px-5 py-3 text-sm font-semibold @sm:w-auto"
                href="#contato"
                style={{ borderColor: 'var(--border)', color: 'var(--text)' }}
              >
                Falar com a equipe
              </a>
            </div>
          </div>
          <figure className="corporate-hero-visual min-w-0">
            <img
              alt="Equipe técnica trabalhando em computadores em um escritório."
              className="corporate-hero-image block w-full rounded-3xl object-cover"
              src={heroImage}
              style={{ aspectRatio: '16 / 9', objectPosition: 'center center' }}
            />
            <figcaption className="corporate-hero-caption mt-3 text-xs opacity-60">Ambiente de trabalho ilustrativo</figcaption>
          </figure>
        </section>

        <section className="corporate-section corporate-solutions border-t py-12 @sm:py-16" id="solucoes" style={{ borderColor: 'var(--border)' }}>
          <div className="corporate-section-heading flex flex-col gap-4 @sm:flex-row @sm:items-end @sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em]" style={{ color: 'var(--primary)' }}>
                Soluções conectadas
              </p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight @sm:text-3xl">
                Tecnologia alinhada ao contexto.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-6 opacity-70">
              Uma estrutura B2B para apresentar serviços, capacidades e possibilidades de integração.
            </p>
          </div>
          <div className="corporate-solutions-grid mt-8 grid min-w-0 gap-4 @2xl:grid-cols-3">
            {solutions.map((solution, index) => (
              <article
                className="corporate-solution-card min-w-0 overflow-hidden rounded-2xl border"
                key={solution.title}
                style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
              >
                <img
                  alt={solution.alt}
                  className="corporate-solution-image block w-full object-cover"
                  loading="lazy"
                  src={solution.image}
                  style={{ aspectRatio: '3 / 2' }}
                />
                <div className="corporate-solution-copy p-5">
                  <p className="corporate-solution-index text-xs font-semibold" style={{ color: 'var(--primary)' }}>
                    CAPACIDADE 0{index + 1}
                  </p>
                  <h3 className="corporate-solution-title mt-2 font-semibold">{solution.title}</h3>
                  <p className="corporate-solution-description mt-2 text-sm leading-6 opacity-70">{solution.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          className="corporate-section corporate-platform grid min-w-0 gap-8 rounded-3xl border p-6 @2xl:grid-cols-[0.65fr_1.35fr] @sm:p-9"
          id="plataforma"
          style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
        >
          <div className="corporate-platform-copy min-w-0">
            <DemoLabel>Exemplo de plataforma</DemoLabel>
            <h2 className="mt-4 text-2xl font-semibold tracking-tight">Uma base para evoluir com segurança.</h2>
            <p className="mt-3 text-sm leading-6 opacity-70">
              Apresente a arquitetura, integrações e práticas de segurança reais da empresa neste espaço demonstrativo.
            </p>
          </div>
          <ul className="corporate-platform-features grid min-w-0 gap-3 @sm:grid-cols-2">
            {['Integrações documentadas', 'Acessos por perfil', 'Fluxos observáveis', 'Suporte especializado'].map((feature) => (
              <li className="corporate-platform-feature min-w-0 rounded-xl border p-4 text-sm font-medium" key={feature} style={{ borderColor: 'var(--border)' }}>
                <span aria-hidden="true" className="mr-2" style={{ color: 'var(--primary)' }}>●</span>
                {feature}
              </li>
            ))}
          </ul>
        </section>

        <section className="corporate-section corporate-indicators py-12 @sm:py-16" id="indicadores">
          <div className="corporate-section-heading flex flex-col gap-4 @sm:flex-row @sm:items-end @sm:justify-between">
            <div>
              <DemoLabel>Indicadores demonstrativos</DemoLabel>
              <h2 className="mt-4 text-2xl font-semibold tracking-tight @sm:text-3xl">Dados que devem ser verificados.</h2>
            </div>
            <p className="max-w-md text-sm leading-6 opacity-70">
              Substitua cada marcador por métricas auditáveis do negócio antes de publicar.
            </p>
          </div>
          <div className="corporate-indicators-grid mt-7 grid min-w-0 gap-4 @2xl:grid-cols-3">
            {indicators.map((indicator) => (
              <article
                className="corporate-indicator-card min-w-0 rounded-2xl border p-5 @sm:p-6"
                key={indicator}
                style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
              >
                <span className="corporate-indicator-placeholder text-4xl font-semibold tracking-tight" style={{ color: 'var(--primary)' }}>—</span>
                <h3 className="corporate-indicator-title mt-3 font-semibold">{indicator}</h3>
                <p className="corporate-indicator-note mt-2 text-xs leading-5 opacity-65">Valor demonstrativo não informado.</p>
              </article>
            ))}
          </div>
        </section>

        <section className="corporate-section corporate-use-cases border-t py-12 @sm:py-16" id="casos" style={{ borderColor: 'var(--border)' }}>
          <div className="corporate-section-heading flex flex-col gap-4 @sm:flex-row @sm:items-end @sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em]" style={{ color: 'var(--primary)' }}>
                Aplicações possíveis
              </p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight @sm:text-3xl">Casos de uso B2B.</h2>
            </div>
            <DemoLabel>Exemplos — clientes não representados</DemoLabel>
          </div>
          <div className="corporate-use-cases-grid mt-7 grid min-w-0 gap-4 @2xl:grid-cols-3">
            {useCases.map((useCase, index) => (
              <article className="corporate-use-case min-w-0 border-t pt-4" key={useCase} style={{ borderColor: 'var(--border)' }}>
                <p className="text-xs font-semibold" style={{ color: 'var(--primary)' }}>CENÁRIO 0{index + 1}</p>
                <p className="mt-3 text-sm leading-6">{useCase}</p>
                <p className="mt-3 text-xs opacity-60">Exemplo ilustrativo, sem cliente real associado.</p>
              </article>
            ))}
          </div>
        </section>

        <section
          className="flex min-w-0 flex-col gap-5 rounded-3xl p-6 @sm:flex-row @sm:items-center @sm:justify-between @sm:p-9"
          id="contato"
          style={{ backgroundColor: 'var(--surface)' }}
        >
          <div>
            <p className="corporate-eyebrow text-xs font-semibold uppercase tracking-[0.18em]" style={{ color: 'var(--primary)' }}>
              Conversa B2B
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight">Vamos falar sobre seu contexto?</h2>
            <p className="mt-2 text-sm opacity-70">Apresente seus objetivos e avalie as possibilidades com a equipe.</p>
          </div>
          <a
            className="corporate-button corporate-contact-button inline-flex min-h-11 w-full items-center justify-center rounded-xl px-5 py-3 text-sm font-semibold @sm:w-auto"
            href={buildWhatsAppUrl('Nexora')}
            rel="noreferrer"
            style={{ backgroundColor: 'var(--primary)', color: 'var(--on-primary)' }}
            target="_blank"
          >
            Falar com a equipe
          </a>
        </section>
      </main>
    </TemplateFrame>
  )
}
