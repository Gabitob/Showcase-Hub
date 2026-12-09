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
  const operationalPillars = [
    {
      title: 'Arquitetura conectada',
      description: 'Integrações pensadas para conectar sistemas, equipes e fluxos de trabalho.',
    },
    {
      title: 'Operações observáveis',
      description: 'Visibilidade sobre processos e dados para apoiar decisões mais conscientes.',
    },
    {
      title: 'Segurança e governança',
      description: 'Atenção a acessos, proteção de dados e responsabilidades ao longo da operação.',
    },
  ]
  const useCases = [
    {
      title: 'Ecossistemas conectados',
      description: 'Conectar ferramentas usadas por equipes distribuídas e organizar a circulação de informações.',
      visual: 'integration',
    },
    {
      title: 'Processos mais fluidos',
      description: 'Mapear etapas recorrentes e identificar oportunidades para simplificar rotinas operacionais.',
      visual: 'automation',
    },
    {
      title: 'Decisões orientadas por dados',
      description: 'Reunir sinais operacionais em visões que apoiem o planejamento e a evolução de serviços.',
      visual: 'data',
    },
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
              Tecnologia conectada para desafios de negócio.
            </h1>
            <p className="corporate-hero-description mt-5 max-w-xl text-sm leading-7 opacity-75 @sm:text-base">
              Uma apresentação demonstrativa de integração, automação e dados para operações digitais B2B.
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
              aria-label="Composição demonstrativa da MOTTA Labs com fluxo de integração, representação abstrata de dados e camadas de segurança."
              className="corporate-dashboard"
              role="img"
            >
              <div className="corporate-dashboard-topbar">
                <span className="corporate-dashboard-brand"><span /> MOTTA Labs <small>AMBIENTE DIGITAL</small></span>
                <span className="corporate-dashboard-demo"><i /> Demonstração</span>
              </div>
              <div className="corporate-dashboard-grid">
                <article className="corporate-dashboard-card corporate-dashboard-pipeline">
                  <p>Fluxo de integração</p>
                  <div className="corporate-pipeline-flow">
                    <span><i /> Sistemas de origem</span>
                    <span><i /> Camada de processamento</span>
                    <span><i /> Fluxos conectados</span>
                    <span><i /> Sistemas de destino</span>
                  </div>
                </article>
                <article className="corporate-dashboard-card corporate-dashboard-insight">
                  <p>Dados, serviços e aplicações</p>
                  <div aria-hidden="true" className="corporate-insight-orb"><span /></div>
                </article>
                <article className="corporate-dashboard-card corporate-dashboard-flows">
                  <div className="corporate-dashboard-card-heading"><p>Fluxos em contexto</p><span>Visual ilustrativo</span></div>
                  <div aria-hidden="true" className="corporate-chart">
                    <svg viewBox="0 0 240 80"><path d="M4 42 C28 20 48 60 75 40 S122 22 145 43 S195 60 236 28" /></svg>
                  </div>
                </article>
                <article className="corporate-dashboard-card corporate-dashboard-security">
                  <div aria-hidden="true" className="corporate-security-layers"><i /><i /><i /></div>
                  <div><p>Segurança e governança</p><small>Representação conceitual de camadas</small></div>
                </article>
                <article className="corporate-dashboard-card corporate-dashboard-protection">
                  <p>Camadas de proteção</p>
                  <div className="corporate-protection-layer"><i /> Identidade e acesso</div>
                  <div className="corporate-protection-layer"><i /> Proteção de dados</div>
                  <div className="corporate-protection-layer"><i /> Governança operacional</div>
                </article>
                <article className="corporate-dashboard-card corporate-dashboard-observability">
                  <span className="corporate-uptime-mark" aria-hidden="true">⌁</span>
                  <div><small>Observabilidade</small><strong>Sinais operacionais</strong><span>Visualização conceitual</span></div>
                  <div aria-hidden="true" className="corporate-signal-lines"><i /><i /><i /><i /><i /><i /><i /><i /></div>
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
            {solutions.map((solution) => (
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
                      <div className="corporate-integration-sources">
                        <span>ERP</span>
                        <span>CRM</span>
                        <span>APIs</span>
                      </div>
                      <svg aria-hidden="true" viewBox="0 0 360 120">
                        <path d="M75 23 C112 23 105 60 146 60 M75 60 H146 M75 97 C112 97 105 60 146 60 M214 60 C254 60 250 35 289 35 M214 60 C254 60 250 85 289 85" />
                      </svg>
                      <div className="corporate-integration-hub"><i /> Camada de integração</div>
                      <div className="corporate-integration-destinations">
                        <span>Operação</span>
                        <span>Dados</span>
                      </div>
                    </div>
                  )}
                  {solution.visual === 'automation' && (
                    <div className="corporate-art-automation">
                      <div className="corporate-automation-toolbar">
                        <span>ORQUESTRAÇÃO</span>
                        <span><i /> Fluxo demonstrativo</span>
                      </div>
                      <div className="corporate-automation-workflow">
                        <svg aria-hidden="true" viewBox="0 0 400 120">
                          <path d="M75 60 H112 M244 60 H270 M306 60 H332 M306 60 V30 H332 M370 30 H386 M370 90 H386" />
                        </svg>
                        <div className="corporate-automation-trigger">
                          <i />
                          <span><small>ENTRADA</small><b>Evento recebido</b></span>
                        </div>
                        <div className="corporate-automation-process">
                          <span><i>✓</i><b>Validar</b></span>
                          <span><i>⌁</i><b>Processar</b></span>
                        </div>
                        <div className="corporate-automation-decision">
                          <i>◇</i>
                          <span>Regra</span>
                        </div>
                        <div className="corporate-automation-outcomes">
                          <span><i>↗</i> Encaminhar</span>
                          <span><i>○</i> Revisar</span>
                        </div>
                      </div>
                    </div>
                  )}
                  {solution.visual === 'data' && (
                    <div className="corporate-art-data">
                      <div className="corporate-data-sidebar"><i /><i /><i /><i /></div>
                      <div className="corporate-data-workspace">
                        <div className="corporate-data-heading"><i /><i /></div>
                        <div className="corporate-data-visual">
                          <span /><span /><span /><span /><span /><span />
                          <svg aria-hidden="true" viewBox="0 0 240 80"><path d="M6 57 C36 54 46 30 74 40 S117 56 142 30 S190 43 234 12" /></svg>
                        </div>
                        <div className="corporate-data-rows"><i /><i /><i /></div>
                      </div>
                    </div>
                  )}
                </div>
                <div className="corporate-solution-copy p-5">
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
            <DemoLabel>Representação demonstrativa</DemoLabel>
            <h2 className="mt-4 text-2xl font-semibold tracking-tight">Uma arquitetura organizada para evoluir com confiança.</h2>
            <p className="mt-3 text-sm leading-6 opacity-70">
              Uma visão conceitual de como aplicações, integrações e dados podem se articular, com segurança considerada em cada camada.
            </p>
          </div>
          <div
            aria-label="Diagrama ilustrativo com camadas de experiência, integrações, dados e segurança transversal."
            className="corporate-platform-architecture"
            role="img"
          >
            <div className="corporate-architecture-layers">
              <span><i>✳</i><b>Experiências</b><small>Interfaces e canais</small></span>
              <span><i>⌘</i><b>Integrações</b><small>Sistemas e serviços</small></span>
              <span><i>◈</i><b>Dados</b><small>Contexto e informação</small></span>
            </div>
            <div className="corporate-architecture-security"><i /> Segurança e governança transversal</div>
          </div>
        </section>

        <section className="corporate-section corporate-indicators py-12 @sm:py-16" id="indicadores">
          <div className="corporate-section-heading flex flex-col gap-4 @sm:flex-row @sm:items-end @sm:justify-between">
            <div>
              <DemoLabel>Pilares tecnológicos</DemoLabel>
              <h2 className="mt-4 text-2xl font-semibold tracking-tight @sm:text-3xl">Capacidades para operações conectadas.</h2>
            </div>
            <p className="corporate-indicators-intro max-w-md text-sm leading-6 opacity-70">
              Temas apresentados como referência, sem métricas ou resultados atribuídos à MOTTA Labs.
            </p>
          </div>
          <div className="corporate-indicators-grid mt-7 grid min-w-0 gap-4 @2xl:grid-cols-3">
            {operationalPillars.map((pillar) => (
              <article
                className="corporate-indicator-card min-w-0"
                key={pillar.title}
              >
                <span aria-hidden="true" className="corporate-dimension-mark">
                  <i /><i /><i />
                </span>
                <div>
                  <h3 className="corporate-indicator-title font-semibold">{pillar.title}</h3>
                  <p className="corporate-pillar-description mt-2 text-sm leading-6">{pillar.description}</p>
                </div>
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
            {useCases.map((useCase) => (
              <article className="corporate-use-case min-w-0" key={useCase.title}>
                <div aria-hidden="true" className={`corporate-use-case-art corporate-use-case-art--${useCase.visual}`}>
                  {useCase.visual === 'integration' && (
                    <div className="corporate-case-integration">
                      <div className="corporate-case-stage-label">ORIGENS</div>
                      <div className="corporate-case-systems">
                        <span><i /> Pedidos</span>
                        <span><i /> Atendimento</span>
                      </div>
                      <svg aria-hidden="true" viewBox="0 0 420 150">
                        <path d="M82 46 C108 46 106 75 132 75 M82 104 C108 104 106 75 132 75 M284 75 C309 75 307 46 334 46 M284 75 C309 75 307 104 334 104" />
                        <circle cx="132" cy="75" r="3" />
                        <circle cx="284" cy="75" r="3" />
                      </svg>
                      <div className="corporate-case-integration-core">
                        <span className="corporate-case-stage-label">CAMADA DE INTEGRAÇÃO</span>
                        <strong>Contexto comum</strong>
                        <span className="corporate-case-data-flow"><i /><i /><i /></span>
                        <small>Fluxos organizados</small>
                      </div>
                      <div className="corporate-case-systems corporate-case-systems--destinations">
                        <span><i /> Operação</span>
                        <span><i /> Análises</span>
                      </div>
                      <div className="corporate-case-stage-label corporate-case-destination-label">DESTINOS</div>
                    </div>
                  )}
                  {useCase.visual === 'automation' && (
                    <div className="corporate-case-automation">
                      <div className="corporate-case-automation-heading">
                        <span>PROCESSO AUTOMATIZADO</span>
                        <span><i /> Ilustrativo</span>
                      </div>
                      <div className="corporate-case-automation-flow">
                        <svg aria-hidden="true" viewBox="0 0 360 132">
                          <path d="M94 66 H143 M214 66 C240 66 235 38 262 38 H282 M214 66 C240 66 235 96 262 96 H282" />
                        </svg>
                        <div className="corporate-case-automation-event">
                          <small>ENTRADA</small>
                          <strong>Solicitação</strong>
                          <span><i /> Evento recebido</span>
                        </div>
                        <div className="corporate-case-automation-rule">
                          <i>◇</i>
                          <strong>Condição</strong>
                          <small>Validar contexto</small>
                        </div>
                        <div className="corporate-case-automation-branches">
                          <span><i>✓</i><b>Seguir fluxo</b></span>
                          <span><i>↗</i><b>Revisão</b></span>
                        </div>
                      </div>
                      <div className="corporate-case-automation-legend">
                        <span><i /> Etapas demonstrativas</span>
                        <span>Sem dados operacionais</span>
                      </div>
                    </div>
                  )}
                  {useCase.visual === 'data' && (
                    <div className="corporate-case-data">
                      <div className="corporate-case-data-header">
                        <span><i /> Visão operacional</span>
                        <small>PAINEL DEMONSTRATIVO</small>
                      </div>
                      <div className="corporate-case-data-body">
                        <div className="corporate-case-data-sources">
                          <small>FONTES</small>
                          <span><i /> Pedidos</span>
                          <span><i /> Atendimento</span>
                          <span><i /> Serviços</span>
                        </div>
                        <div className="corporate-case-data-analysis">
                          <div><small>SINAIS POR CONTEXTO</small><i /><i /></div>
                          <svg aria-hidden="true" viewBox="0 0 240 88">
                            <path className="corporate-case-data-gridline" d="M0 22 H240 M0 44 H240 M0 66 H240" />
                            <path className="corporate-case-data-curve" d="M4 62 C28 58 34 31 62 39 S104 66 128 43 S164 20 185 36 S214 48 236 17" />
                          </svg>
                          <div className="corporate-case-data-tags"><span>Fluxos</span><span>Relações</span><span>Contexto</span></div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
                <h3 className="corporate-use-case-title mt-4 font-semibold">{useCase.title}</h3>
                <p className="mt-2 text-sm leading-6">{useCase.description}</p>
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
      <footer className="corporate-footer">
        <div className="corporate-footer-main">
          <div className="corporate-footer-identity">
            <a className="corporate-footer-brand" href="#inicio">
              <span aria-hidden="true" />
              MOTTA Labs
            </a>
            <p>
              Apresentação demonstrativa sobre tecnologia, integração, automação e dados para negócios.
            </p>
          </div>
          <nav aria-label="Navegação do rodapé" className="corporate-footer-navigation">
            <span className="corporate-footer-heading">Navegação</span>
            <a href="#solucoes">Soluções</a>
            <a href="#plataforma">Plataforma</a>
            <a href="#indicadores">Pilares tecnológicos</a>
            <a href="#casos">Casos de uso</a>
            <a href="#contato">Contato</a>
          </nav>
          <div className="corporate-footer-contact">
            <span className="corporate-footer-heading">Contato B2B</span>
            <p>Converse com a equipe sobre o seu contexto.</p>
            <a
              className="corporate-button corporate-footer-whatsapp"
              href={buildWhatsAppUrl('MOTTA Labs')}
              rel="noreferrer"
              target="_blank"
            >
              Falar pelo WhatsApp
            </a>
          </div>
        </div>
        <div className="corporate-footer-legal">
          © {new Date().getFullYear()} MOTTA Labs. Todos os direitos reservados.
        </div>
      </footer>
    </TemplateFrame>
  )
}
