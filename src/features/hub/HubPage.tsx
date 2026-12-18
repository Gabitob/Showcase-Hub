import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Braces,
  Layers3,
  Monitor,
  PanelsTopLeft,
  ShoppingBag,
  Sparkles,
  Workflow,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { templates } from '../../config/templates'
import { buildWhatsAppContactUrl } from '../../config/whatsapp'
import cleanPreview from '../../assets/showcase/optimized/clean-institucional/hero.webp'
import editorialPreview from '../../assets/showcase/optimized/editorial-sofisticado/hero.webp'
import { TemplateCard } from './TemplateCard'
import './HubPage.css'

const units = [
  'MOTTA Apps',
  'MOTTA Solution',
  'MOTTA Systems',
  'MOTTA Games',
]

const services = [
  {
    icon: Monitor,
    visual: 'website',
    title: 'Sites institucionais',
    description:
      'Presença institucional clara e consistente, alinhada à identidade e à proposta da sua organização.',
  },
  {
    icon: PanelsTopLeft,
    visual: 'landing',
    title: 'Landing pages',
    description:
      'Páginas objetivas para apresentar uma oferta com hierarquia visual e foco na decisão.',
  },
  {
    icon: ShoppingBag,
    visual: 'store',
    title: 'Lojas virtuais',
    description:
      'Vitrines digitais organizadas para apresentar produtos com clareza e conduzir à escolha.',
  },
  {
    icon: Workflow,
    visual: 'system',
    title: 'Sistemas personalizados',
    description:
      'Aplicações e fluxos internos desenhados para a operação real do negócio.',
  },
]

const contactUrl = buildWhatsAppContactUrl()

export function HubPage() {
  return (
    <div className="hub-page">
      <a className="hub-skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>
      <header className="hub-header">
        <nav aria-label="Navegação principal" className="hub-nav">
          <Link aria-label="MOTTA Labs — início" className="hub-brand" to="/">
            <span aria-hidden="true" className="hub-brand-mark">
              <Braces size={21} strokeWidth={2.2} />
            </span>
            <span className="hub-brand-name">
              <span className="hub-brand-prefix">MOTTA</span>
              <span>LABS</span>
            </span>
          </Link>

          <div className="hub-nav-links">
            <a href="#servicos">Serviços</a>
            <a href="#projetos">Modelos</a>
            <a href="#contato">Contato</a>
          </div>

          <a className="hub-nav-cta" href={contactUrl} rel="noreferrer" target="_blank">
            Iniciar conversa <ArrowUpRight aria-hidden="true" size={16} />
          </a>
        </nav>
      </header>

      <main id="conteudo">
        <section aria-labelledby="hero-title" className="hub-hero" id="inicio">
          <div aria-hidden="true" className="hub-hero-glow" />
          <div className="hub-container hub-hero-grid">
            <div className="hub-hero-copy">
              <div className="hub-eyebrow">
                <span className="hub-eyebrow-dot" />
                <span>Makers Of Thoughtful Technology &amp; Applications</span>
              </div>
              <h1 id="hero-title">
                Produtos digitais
                <br />
                <span>pensados para</span>
                <br />
                durar.
              </h1>
              <p className="hub-hero-description">
                Da concepção à engenharia, a MOTTA Labs desenha e desenvolve
                aplicações, plataformas e sistemas sob medida — com clareza
                técnica, cuidado de produto e decisões que sustentam o uso real.
              </p>
              <div className="hub-hero-actions">
                <a className="hub-button hub-button-primary" href="#projetos">
                  Explorar modelos <ArrowRight aria-hidden="true" size={17} />
                </a>
                <a className="hub-button hub-button-quiet" href={contactUrl} rel="noreferrer" target="_blank">
                  Iniciar conversa <ArrowUpRight aria-hidden="true" size={16} />
                </a>
              </div>
              <div className="hub-hero-note">
                <span className="hub-note-icon"><Sparkles aria-hidden="true" size={15} /></span>
                Do conceito à evolução contínua.
              </div>
            </div>

            <div role="img" aria-label="Prévia visual de um projeto digital" className="hub-hero-art">
              <div aria-hidden="true" className="hub-art-orbit hub-art-orbit-one" />
              <div aria-hidden="true" className="hub-art-orbit hub-art-orbit-two" />
              <div aria-hidden="true" className="hub-art-mini">
                <div className="hub-art-mini-window">
                  <img alt="" src={cleanPreview} width={1600} height={900} loading="eager" decoding="async" />
                  <span className="hub-art-mini-tag">MODELO / 01</span>
                </div>
                <div className="hub-art-mini-caption">
                  <span className="hub-art-mini-dot" />
                  Clean Institucional
                </div>
              </div>
              <div className="hub-art-window">
                <div aria-hidden="true" className="hub-art-window-bar">
                  <span /><span /><span />
                  <div className="hub-art-address">Showcase / 01</div>
                </div>
                <div aria-hidden="true" className="hub-art-window-content">
                  <div className="hub-art-topline"><span>TECNOLOGIA COM PROPÓSITO</span><span>01 — 06</span></div>
                  <div className="hub-art-image">
                    <img alt="" src={editorialPreview} width={1600} height={900} loading="eager" decoding="async" fetchPriority="high" />
                    <div className="hub-art-image-caption">
                      <span>Sistemas que permanecem.</span>
                      <span className="hub-art-arrow"><ArrowUpRight size={17} /></span>
                    </div>
                  </div>
                  <div className="hub-art-bottom">
                    <span>PRODUTO</span><span>ENGENHARIA</span><span>DESIGN</span>
                  </div>
                </div>
              </div>
              <div aria-hidden="true" className="hub-art-float hub-art-float-top">
                <span className="hub-float-icon"><Layers3 size={16} /></span>
                <span><strong>Design pensado</strong><small>para cada contexto</small></span>
              </div>
              <div aria-hidden="true" className="hub-art-float hub-art-float-bottom">
                <span className="hub-float-pulse" />
                Software sob medida, sem excesso
              </div>
              <div aria-hidden="true" className="hub-art-index">ML / LABS</div>
            </div>
          </div>

          <a className="hub-scroll-cue" href="#servicos">
            <span>ROLE PARA EXPLORAR</span><ArrowDown aria-hidden="true" size={14} />
          </a>
        </section>

        <section aria-label="Unidades da MOTTA Labs" className="hub-units">
          <div className="hub-container hub-units-inner">
            <p className="hub-units-label">Unidades</p>
            <ul className="hub-units-list">
              {units.map((unit) => (
                <li key={unit}>{unit}</li>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="services-title" className="hub-section hub-services" id="servicos">
          <div className="hub-container">
            <div className="hub-section-heading">
              <div>
                <p className="hub-kicker">CAPACIDADES</p>
                <h2 id="services-title">Engenharia aplicada.<br /><span>Design com intenção.</span></h2>
              </div>
              <p className="hub-section-intro">
                Soluções digitais construídas com critério técnico, cuidado de
                interface e foco nas pessoas que vão usar.
              </p>
            </div>
            <div className="hub-service-grid">
              {services.map(({ description, icon: Icon, title, visual }, index) => (
                <article className={`hub-service-card hub-service-card-${visual}`} key={title}>
                  <div className="hub-service-copy">
                    <div className="hub-service-card-top">
                      <span className="hub-service-icon"><Icon aria-hidden="true" size={21} /></span>
                      <span className="hub-service-index">0{index + 1}</span>
                    </div>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </div>
                  <div aria-hidden="true" className={`hub-service-art hub-service-art-${visual}`}>
                    <div className="hub-service-art-window">
                      <div className="hub-service-art-chrome">
                        <span /><span /><span />
                        <i />
                      </div>
                      <div className="hub-service-art-content">
                        <span /><span /><span /><span />
                      </div>
                    </div>
                    <span className="hub-service-art-accent" />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="projects-title" className="hub-section hub-projects" id="projetos">
          <div className="hub-container">
            <div className="hub-section-heading hub-projects-heading">
              <div>
                <p className="hub-kicker">MODELOS DEMONSTRATIVOS</p>
                <h2 id="projects-title">Modelos para avaliar.<br /><span>Engenharia para tornar seu.</span></h2>
              </div>
              <p className="hub-section-intro">
                Explore os seis modelos demonstrativos, cada um com cinco paletas
                claras e escuras, para comparar caminhos de interface antes do
                desenvolvimento sob medida.
              </p>
            </div>
            <div className="hub-template-grid">
              {templates.map((template, index) => (
                <TemplateCard index={index} key={template.slug} template={template} total={templates.length} />
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="contact-title" className="hub-contact" id="contato">
          <div aria-hidden="true" className="hub-contact-glow" />
          <div aria-hidden="true" className="hub-contact-orbit hub-contact-orbit-one" />
          <div aria-hidden="true" className="hub-contact-orbit hub-contact-orbit-two" />
          <div className="hub-container hub-contact-inner">
            <div className="hub-contact-copy">
              <p className="hub-kicker">PRÓXIMO PASSO</p>
              <h2 id="contact-title">Vamos entender<br />o que precisa durar.</h2>
              <p>
                Conte o contexto, as restrições e o objetivo. A partir disso,
                definimos um escopo inicial com clareza — sem compromisso.
              </p>
            </div>
            <div className="hub-contact-action">
              <span aria-hidden="true" className="hub-contact-action-mark" />
              <a className="hub-button hub-button-primary hub-contact-button" href={contactUrl} rel="noreferrer" target="_blank">
                Conversar pelo WhatsApp <ArrowUpRight aria-hidden="true" size={17} />
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="hub-footer">
        <div className="hub-container hub-footer-main">
          <div className="hub-footer-brand">
            <Link aria-label="MOTTA Labs — início" className="hub-brand" to="/">
              <span aria-hidden="true" className="hub-brand-mark"><Braces size={21} strokeWidth={2.2} /></span>
              <span className="hub-brand-name">
                <span className="hub-brand-prefix">MOTTA</span>
                <span>LABS</span>
              </span>
            </Link>
            <p>Makers Of Thoughtful Technology &amp; Applications</p>
          </div>
          <nav aria-label="Links do rodapé" className="hub-footer-links">
            <a href="#servicos">Serviços</a>
            <a href="#projetos">Modelos</a>
            <a href={contactUrl} rel="noreferrer" target="_blank">WhatsApp <ArrowUpRight aria-hidden="true" size={13} /></a>
          </nav>
        </div>
        <div className="hub-container hub-footer-bottom">
          <span>© {new Date().getFullYear()} MOTTA Labs. Todos os direitos reservados.</span>
          <a href="#inicio">Voltar ao início ↑</a>
        </div>
      </footer>
    </div>
  )
}
