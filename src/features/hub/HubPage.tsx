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
import { templates, WHATSAPP_NUMBER } from '../../config/templates'
import cleanPreview from '../../assets/showcase/optimized/clean-institucional/hero.webp'
import editorialPreview from '../../assets/showcase/optimized/editorial-sofisticado/hero.webp'
import { TemplateCard } from './TemplateCard'
import './HubPage.css'

const services = [
  {
    icon: Monitor,
    visual: 'website',
    title: 'Sites institucionais',
    description: 'Uma presença digital clara, profissional e alinhada à sua marca.',
  },
  {
    icon: PanelsTopLeft,
    visual: 'landing',
    title: 'Landing pages',
    description: 'Páginas objetivas para apresentar uma oferta ou ideia com foco.',
  },
  {
    icon: ShoppingBag,
    visual: 'store',
    title: 'Lojas virtuais',
    description: 'Vitrines digitais organizadas para apresentar seus produtos.',
  },
  {
    icon: Workflow,
    visual: 'system',
    title: 'Sistemas personalizados',
    description: 'Ferramentas digitais pensadas para as necessidades do seu negócio.',
  },
]

const contactUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  'Olá! Gostaria de conversar sobre um projeto digital.',
)}`

export function HubPage() {
  return (
    <div className="hub-page">
      <header className="hub-header">
        <nav aria-label="Navegação principal" className="hub-nav">
          <Link aria-label="Motta Labs — início" className="hub-brand" to="/">
            <span aria-hidden="true" className="hub-brand-mark">
              <Braces size={21} strokeWidth={2.2} />
            </span>
            <span className="hub-brand-name">
              motta<span>labs</span>
              <small>digital studio</small>
            </span>
          </Link>

          <div className="hub-nav-links">
            <a href="#servicos">Serviços</a>
            <a href="#projetos">Modelos</a>
            <a href="#contato">Contato</a>
          </div>

          <a className="hub-nav-cta" href={contactUrl} rel="noreferrer" target="_blank">
            Vamos conversar <ArrowUpRight aria-hidden="true" size={16} />
          </a>
        </nav>
      </header>

      <main>
        <section aria-labelledby="hero-title" className="hub-hero" id="inicio">
          <div aria-hidden="true" className="hub-hero-glow" />
          <div className="hub-container hub-hero-grid">
            <div className="hub-hero-copy">
              <div className="hub-eyebrow">
                <span className="hub-eyebrow-dot" />
                ESTÚDIO DIGITAL INDEPENDENTE
              </div>
              <h1 id="hero-title">
                Ideias digitais,
                <br />
                <span>feitas para ir</span>
                <br />
                mais longe.
              </h1>
              <p className="hub-hero-description">
                Criamos sites e sistemas personalizados que transformam boas
                ideias em experiências digitais claras, úteis e memoráveis.
              </p>
              <div className="hub-hero-actions">
                <a className="hub-button hub-button-primary" href="#projetos">
                  Explore os modelos <ArrowRight aria-hidden="true" size={17} />
                </a>
                <a className="hub-button hub-button-quiet" href={contactUrl} rel="noreferrer" target="_blank">
                  Fale com a gente <ArrowUpRight aria-hidden="true" size={16} />
                </a>
              </div>
              <div className="hub-hero-note">
                <span className="hub-note-icon"><Sparkles aria-hidden="true" size={15} /></span>
                Do primeiro rascunho à experiência final.
              </div>
            </div>

            <div aria-label="Prévia de um projeto digital" className="hub-hero-art">
              <div aria-hidden="true" className="hub-art-orbit hub-art-orbit-one" />
              <div aria-hidden="true" className="hub-art-orbit hub-art-orbit-two" />
              <div aria-hidden="true" className="hub-art-mini">
                <div className="hub-art-mini-window">
                  <img alt="" src={cleanPreview} />
                  <span className="hub-art-mini-tag">MODELO / 01</span>
                </div>
                <div className="hub-art-mini-caption">
                  <span className="hub-art-mini-dot" />
                  Clean Institucional
                </div>
              </div>
              <div className="hub-art-window">
                <div className="hub-art-window-bar">
                  <span /><span /><span />
                  <div className="hub-art-address">mottalabs.studio</div>
                </div>
                <div className="hub-art-window-content">
                  <div className="hub-art-topline"><span>DESIGN COM INTENÇÃO</span><span>01 — 05</span></div>
                  <div className="hub-art-image">
                    <img alt="" src={editorialPreview} />
                    <div className="hub-art-image-caption">
                      <span>Experiências que conectam.</span>
                      <span className="hub-art-arrow"><ArrowUpRight size={17} /></span>
                    </div>
                  </div>
                  <div className="hub-art-bottom">
                    <span>ESTRATÉGIA</span><span>DESIGN</span><span>TECNOLOGIA</span>
                  </div>
                </div>
              </div>
              <div className="hub-art-float hub-art-float-top">
                <span className="hub-float-icon"><Layers3 size={16} /></span>
                <span><strong>Design pensado</strong><small>para cada negócio</small></span>
              </div>
              <div className="hub-art-float hub-art-float-bottom">
                <span className="hub-float-pulse" />
                Experiências digitais sob medida
              </div>
              <div aria-hidden="true" className="hub-art-index">ML / STUDIO</div>
            </div>
          </div>

          <a className="hub-scroll-cue" href="#servicos">
            <span>ROLE PARA EXPLORAR</span><ArrowDown aria-hidden="true" size={14} />
          </a>
        </section>

        <section aria-labelledby="services-title" className="hub-section hub-services" id="servicos">
          <div className="hub-container">
            <div className="hub-section-heading">
              <div>
                <p className="hub-kicker">O QUE FAZEMOS</p>
                <h2 id="services-title">Tecnologia com propósito.<br /><span>Design com intenção.</span></h2>
              </div>
              <p className="hub-section-intro">
                Soluções digitais construídas em torno da sua ideia, da sua
                marca e das pessoas que você quer alcançar.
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
                <p className="hub-kicker">PONTO DE PARTIDA</p>
                <h2 id="projects-title">Encontre uma direção.<br /><span>Depois, fazemos ser sua.</span></h2>
              </div>
              <p className="hub-section-intro">
                Explore os modelos demonstrativos e veja diferentes caminhos
                para dar forma à sua presença digital.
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
              <p className="hub-kicker">SEU PRÓXIMO PASSO</p>
              <h2 id="contact-title">Sua ideia merece<br />um bom começo.</h2>
              <p>Conte um pouco sobre o que você está imaginando. A conversa começa sem compromisso.</p>
            </div>
            <div className="hub-contact-action">
              <span aria-hidden="true" className="hub-contact-action-mark" />
              <a className="hub-button hub-button-primary hub-contact-button" href={contactUrl} rel="noreferrer" target="_blank">
                Vamos conversar pelo WhatsApp <ArrowUpRight aria-hidden="true" size={17} />
              </a>
            </div>
          </div>
        </section>

      </main>

      <footer className="hub-footer">
        <div className="hub-container hub-footer-main">
          <div className="hub-footer-brand">
            <Link aria-label="Motta Labs — início" className="hub-brand" to="/">
              <span aria-hidden="true" className="hub-brand-mark"><Braces size={21} strokeWidth={2.2} /></span>
              <span className="hub-brand-name">motta<span>labs</span><small>digital studio</small></span>
            </Link>
            <p>Ideias digitais, feitas para ir mais longe.</p>
          </div>
          <nav aria-label="Links do rodapé" className="hub-footer-links">
            <a href="#servicos">Serviços</a>
            <a href="#projetos">Modelos</a>
            <a href={contactUrl} rel="noreferrer" target="_blank">WhatsApp <ArrowUpRight aria-hidden="true" size={13} /></a>
          </nav>
        </div>
        <div className="hub-container hub-footer-bottom">
          <span>© {new Date().getFullYear()} Motta Labs. Todos os direitos reservados.</span>
          <a href="#inicio">Voltar ao início ↑</a>
        </div>
      </footer>
    </div>
  )
}
