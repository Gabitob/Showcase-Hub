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
      visual: 'integration',
    },
    {
      title: 'Automação operacional',
      description: 'Mapeie tarefas repetitivas e avalie oportunidades de automação.',
      visual: 'automation',
    },
    {
      title: 'Dados para decisões',
      description: 'Organize informações para apoiar análises e planejamento.',
      visual: 'data',
    },
  ]
  const operationalDimensions = ['Disponibilidade', 'Integrações ativas', 'Tempo de resposta']
  const useCases = [
    'Conectar ferramentas usadas por equipes distribuídas.',
    'Organizar dados operacionais em fluxos consultáveis.',
    'Planejar a evolução de produtos e serviços digitais.',
  ]

  return (
    <TemplateFrame brand="MOTTA Labs" navigation={navigation}>
      <main className="corporate-template mx-auto min-w-0 max-w-7xl px-4 pb-16 @sm:px-8 @sm:pb-24">
        <section
          className="corporate-hero grid min-w-0 gap-7 py-8 @sm:py-14"
          id="inicio"
        >
          <div className="corporate-hero-copy mx-auto min-w-0 text-center">
            <DemoLabel>Apresentação B2B demonstrativa</DemoLabel>
            <p className="corporate-eyebrow mt-5 text-xs font-semibold uppercase tracking-[0.18em]">
              Tecnologia com propósito
            </p>
            <h1 className="corporate-hero-title mt-3 break-words text-4xl font-semibold leading-[1.04] tracking-[-0.045em] @sm:text-5xl @3xl:text-6xl">
              Dados e tecnologia que movem seu negócio.
            </h1>
            <p className="corporate-hero-description mt-5 max-w-xl text-sm leading-7 opacity-75 @sm:text-base">
              Uma plataforma conectada para transformar operações complexas em decisões inteligentes e resultados escaláveis.
            </p>
            <div className="corporate-hero-actions mt-7 flex min-w-0 flex-col justify-center gap-3 @sm:flex-row">
              <a
                className="corporate-button corporate-primary-button inline-flex min-h-11 w-full items-center justify-center rounded-xl px-5 py-3 text-sm font-semibold @sm:w-auto"
                href="#solucoes"
                style={{ backgroundColor: 'var(--primary)', color: 'var(--on-primary)' }}
              >
                Explorar soluções
              </a>
              <a
                className="corporate-button corporate-secondary-button inline-flex min-h-11 w-full items-center justify-center rounded-xl px-5 py-3 text-sm font-semibold @sm:w-auto"
                href="#contato"
                style={{ color: 'var(--text)' }}
              >
                Falar com a equipe
              </a>
            </div>
          </div>
          <figure className="corporate-hero-visual min-w-0">
            <div
              aria-label="Painel ilustrativo da MOTTA Labs com pipeline de dados, indicadores operacionais, análise de desempenho e segurança."
              className="corporate-dashboard"
              role="img"
            >
              <div className="corporate-dashboard-topbar">
                <span className="corporate-dashboard-brand"><span /> MOTTA Labs <small>CONTROL CENTER</small></span>
                <span className="corporate-dashboard-live"><i /> Sistemas operacionais</span>
              </div>
              <div className="corporate-dashboard-grid">
                <article className="corporate-dashboard-card corporate-dashboard-pipeline">
                  <p>Data ingestion &amp; processing</p>
                  <div className="corporate-pipeline-flow">
                    <span>Fontes de dados</span>
                    <span>Transformação</span>
                    <span>Orquestração</span>
                    <span>API de saída <b>↗</b></span>
                  </div>
                </article>
                <article className="corporate-dashboard-card corporate-dashboard-insight">
                  <p>AI as a composable API layer</p>
                  <div aria-hidden="true" className="corporate-insight-orb"><span /></div>
                </article>
                <article className="corporate-dashboard-card corporate-dashboard-performance">
                  <div className="corporate-dashboard-card-heading"><p>Desempenho</p><span>+24,8%</span></div>
                  <div aria-hidden="true" className="corporate-chart">
                    <i /><i /><i /><i /><i /><i /><i /><i />
                    <svg viewBox="0 0 240 80"><path d="M4 67 C35 61 39 48 67 54 S105 45 126 48 S162 20 183 32 S214 12 236 8" /></svg>
                  </div>
                </article>
                <article className="corporate-dashboard-card corporate-dashboard-security">
                  <div className="corporate-security-shield">✓</div>
                  <div><p>Segurança por padrão</p><small>Proteção ativa em todas as camadas</small></div>
                </article>
                <article className="corporate-dashboard-card corporate-dashboard-compliance">
                  <p>Conformidade</p>
                  <div><span>Controles verificados</span><b>96%</b></div>
                  <div className="corporate-progress"><i /></div>
                  <div><span>Políticas atualizadas</span><b>12/12</b></div>
                  <div className="corporate-progress"><i /></div>
                </article>
                <article className="corporate-dashboard-card corporate-dashboard-uptime">
                  <span className="corporate-uptime-mark">↗</span>
                  <div><small>Disponibilidade</small><strong>99,98<small>%</small></strong><span>Últimos 30 dias</span></div>
                  <div aria-hidden="true" className="corporate-uptime-bars"><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /></div>
                </article>
              </div>
            </div>
          </figure>
        </section>

        <section className="corporate-section corporate-solutions border-t py-12 @sm:py-16" id="solucoes">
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
                className={`corporate-solution-card corporate-solution-card--${solution.visual} min-w-0`}
                key={solution.title}
              >
                <div
                  aria-hidden="true"
                  className={`corporate-solution-art corporate-solution-art--${solution.visual}`}
                >
                  {solution.visual === 'integration' && (
                    <div className="corporate-art-network">
                      <span className="corporate-art-network-center" />
                      <span className="corporate-art-network-node corporate-art-network-node--one" />
                      <span className="corporate-art-network-node corporate-art-network-node--two" />
                      <span className="corporate-art-network-node corporate-art-network-node--three" />
                      <span className="corporate-art-network-node corporate-art-network-node--four" />
                    </div>
                  )}
                  {solution.visual === 'automation' && (
                    <div className="corporate-art-workflow">
                      <span className="corporate-art-workflow-step" />
                      <span className="corporate-art-workflow-step" />
                      <span className="corporate-art-workflow-step" />
                      <span className="corporate-art-workflow-step" />
                      <span className="corporate-art-workflow-track" />
                    </div>
                  )}
                  {solution.visual === 'data' && (
                    <div className="corporate-art-data">
                      <span className="corporate-art-data-row"><i /><i /><i /></span>
                      <span className="corporate-art-data-row"><i /><i /><i /></span>
                      <span className="corporate-art-data-row"><i /><i /><i /></span>
                      <span className="corporate-art-data-row"><i /><i /><i /></span>
                    </div>
                  )}
                </div>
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
          className="corporate-section corporate-platform grid min-w-0"
          id="plataforma"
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
              <li className="corporate-platform-feature min-w-0 text-sm font-medium" key={feature}>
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
              <h2 className="mt-4 text-2xl font-semibold tracking-tight @sm:text-3xl">Dimensões operacionais.</h2>
            </div>
            <p className="corporate-indicators-intro max-w-md text-sm leading-6 opacity-70">
              Os valores devem ser definidos a partir de dados reais da operação.
            </p>
          </div>
          <div className="corporate-indicators-grid mt-7 grid min-w-0 gap-4 @2xl:grid-cols-3">
            {operationalDimensions.map((dimension) => (
              <article
                className="corporate-indicator-card min-w-0"
                key={dimension}
              >
                <span aria-hidden="true" className="corporate-dimension-mark">
                  <span />
                  <span />
                  <span />
                </span>
                <h3 className="corporate-indicator-title mt-4 font-semibold">{dimension}</h3>
              </article>
            ))}
          </div>
        </section>

        <section className="corporate-section corporate-use-cases border-t py-12 @sm:py-16" id="casos">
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
              <article className="corporate-use-case min-w-0" key={useCase}>
                <p className="text-xs font-semibold" style={{ color: 'var(--primary)' }}>CENÁRIO 0{index + 1}</p>
                <div aria-hidden="true" className={`corporate-use-case-flow corporate-use-case-flow--${index + 1}`}>
                  <span />
                  <span />
                  <span />
                </div>
                <p className="mt-3 text-sm leading-6">{useCase}</p>
                <p className="mt-3 text-xs opacity-60">Exemplo ilustrativo, sem cliente real associado.</p>
              </article>
            ))}
          </div>
        </section>

        <section
          className="corporate-contact flex min-w-0 flex-col gap-5 @sm:flex-row @sm:items-center @sm:justify-between"
          id="contato"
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
            href={buildWhatsAppUrl('MOTTA Labs')}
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
