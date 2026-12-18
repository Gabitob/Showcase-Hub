import { useState } from 'react'
import './PulsoTemplate.css'
import { pulsoContent } from './data/content'
import { pulsoImages } from './config/images'

export function PulsoTemplate() {
  const { nav, hero, manifesto, attractions, programDays, programItems, experience, gallery, practicalInfo, cta, footer } = pulsoContent

  return (
    <div className="pulso-template">
      <a className="pulso-skip-link" href="#pulso-conteudo">
        Ir para o conteúdo
      </a>

      <header className="pulso-nav" aria-label="Navegação do evento demonstrativo MOTTA Experience">
        <div className="pulso-nav__inner">
          <a className="pulso-brand" href="#pulso-cartaz" aria-label="MOTTA Experience — topo">
            <span className="pulso-brand__mark" aria-hidden="true">M</span>
            <span className="pulso-brand__name">MOTTA Experience</span>
            <span className="pulso-brand__tag">evento demonstrativo</span>
          </a>

          <nav className="pulso-nav__links" aria-label="Seções do evento">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={item.href === '#pulso-participar' ? 'pulso-nav__cta' : undefined}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main id="pulso-conteudo" className="pulso-main">
        <section id="pulso-cartaz" className="pulso-section pulso-hero" aria-labelledby="pulso-cartaz-title">
          <div className="pulso-hero__layout">
            <div className="pulso-hero__copy">
              <p className="pulso-kicker">
                <span className="pulso-kicker__index">01</span>
                <span>{hero.kicker}</span>
              </p>
              <p className="pulso-hero__eyebrow">Cartaz digital / festival conceitual</p>
              <h1 id="pulso-cartaz-title" className="pulso-hero__title">
                {hero.title.split('\n').map((line, index) => (
                  <span key={index} className="pulso-hero__title-line">
                    {line}
                  </span>
                ))}
              </h1>
              <p className="pulso-hero__lead">{hero.lead}</p>

              <div className="pulso-hero__meta" aria-label="Informações do evento (ilustrativas)">
                <div className="pulso-hero__meta-item">
                  <span className="pulso-hero__meta-label">Quando</span>
                  <span className="pulso-hero__meta-value">{hero.dateLabel}</span>
                </div>
                <div className="pulso-hero__meta-item">
                  <span className="pulso-hero__meta-label">Onde</span>
                  <span className="pulso-hero__meta-value">{hero.locationLabel}</span>
                </div>
              </div>

              <div className="pulso-hero__actions">
                <a className="pulso-btn pulso-btn--primary" href={hero.ctaPrimaryHref}>
                  {hero.ctaPrimaryLabel}
                </a>
                <a className="pulso-btn pulso-btn--ghost" href={hero.ctaSecondaryHref}>
                  {hero.ctaSecondaryLabel}
                </a>
              </div>
              <p className="pulso-note">{hero.note}</p>
            </div>

            <div className="pulso-hero__poster">
              <div className="pulso-hero__poster-frame">
                <div className="pulso-hero__poster-top">
                  <span>MOTTA Experience</span>
                  <span>Vol. 01 — demonstrativo</span>
                </div>
                <figure className="pulso-hero__figure">
                  <img
                    src={pulsoImages.aberturaCartaz.src}
                    alt={pulsoImages.aberturaCartaz.alt}
                    width={pulsoImages.aberturaCartaz.width}
                    height={pulsoImages.aberturaCartaz.height}
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                    className="pulso-hero__image"
                  />
                </figure>
                <div className="pulso-hero__poster-bottom" aria-hidden="true">
                  <span>Cartaz</span>
                  <span className="pulso-hero__poster-rule" />
                  <span>Cultura / som / presença</span>
                </div>
              </div>
              <p className="pulso-hero__sideword" aria-hidden="true">MOTTA Experience</p>
            </div>
          </div>
        </section>

        <section id="pulso-manifesto" className="pulso-section pulso-manifesto" aria-labelledby="pulso-manifesto-title">
          <div className="pulso-section-head pulso-section-head--split">
            <div>
              <p className="pulso-kicker"><span className="pulso-kicker__index">02</span><span>{manifesto.kicker}</span></p>
              <h2 id="pulso-manifesto-title" className="pulso-display-title">
                {manifesto.title.split('\n').map((line, index) => (
                  <span key={index} className="pulso-display-title__line">{line}</span>
                ))}
              </h2>
            </div>
            <p className="pulso-section-head__note">{manifesto.note}</p>
          </div>
          <div className="pulso-manifesto__layout">
            <figure className="pulso-manifesto__media">
              <img src={pulsoImages.manifesto.src} alt={pulsoImages.manifesto.alt} width={pulsoImages.manifesto.width} height={pulsoImages.manifesto.height} loading="lazy" decoding="async" className="pulso-manifesto__image" />
              <figcaption className="pulso-caption">Imagem editorial demonstrativa / acervo local</figcaption>
            </figure>
            <div className="pulso-manifesto__copy">
              {manifesto.paragraphs.map((paragraph) => (
                <p key={paragraph} className="pulso-body">{paragraph}</p>
              ))}
              <div className="pulso-manifesto__stats">
                {manifesto.highlights.map((item) => (
                  <div key={item.label} className="pulso-stat">
                    <span className="pulso-stat__value">{item.value}</span>
                    <span className="pulso-stat__label">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="pulso-atracoes" className="pulso-section pulso-atracoes" aria-labelledby="pulso-atracoes-title">
          <div className="pulso-section-head">
            <p className="pulso-kicker"><span className="pulso-kicker__index">03</span><span>Atrações</span></p>
            <h2 id="pulso-atracoes-title" className="pulso-display-title"><span className="pulso-display-title__line">QUEM</span><span className="pulso-display-title__line">FAZ O SOM</span></h2>
            <p className="pulso-section-lead">Line-up demonstrativo em composição editorial — nomes e descrições fictícias para personalização.</p>
          </div>
          <div className="pulso-atracoes__grid">
            {attractions.map((item, index) => {
              const image = pulsoImages[item.imageKey]
              return (
                <article key={item.id} className={`pulso-attraction pulso-attraction--${index + 1}`}>
                  <figure className="pulso-attraction__media">
                    <img src={image.src} alt={image.alt} width={image.width} height={image.height} loading="lazy" decoding="async" className="pulso-attraction__image" />
                  </figure>
                  <div className="pulso-attraction__body">
                    <p className="pulso-attraction__tag"><span>{item.tag}</span><span aria-hidden="true">/ 0{index + 1}</span></p>
                    <h3 className="pulso-attraction__name">{item.name}</h3>
                    <p className="pulso-attraction__role">{item.role}</p>
                    <p className="pulso-attraction__desc">{item.description}</p>
                  </div>
                </article>
              )
            })}
          </div>
        </section>

        <section id="pulso-programacao" className="pulso-section pulso-programacao" aria-labelledby="pulso-programacao-title">
          <div className="pulso-section-head pulso-section-head--split">
            <div>
              <p className="pulso-kicker"><span className="pulso-kicker__index">04</span><span>Programação</span></p>
              <h2 id="pulso-programacao-title" className="pulso-display-title"><span className="pulso-display-title__line">O TEMPO</span><span className="pulso-display-title__line">DO ENCONTRO</span></h2>
            </div>
            <p className="pulso-section-head__note">Programação demonstrativa e interativa por dia. Conteúdo ilustrativo — substitua por horários/atividades reais.</p>
          </div>
          <ProgramacaoSection days={programDays} items={programItems} referenceImage={pulsoImages.programacao} />
        </section>

        <section id="pulso-experiencia" className="pulso-section pulso-experiencia" aria-labelledby="pulso-experiencia-title">
          <div className="pulso-section-head pulso-section-head--split">
            <div>
              <p className="pulso-kicker"><span className="pulso-kicker__index">05</span><span>{experience.kicker}</span></p>
              <h2 id="pulso-experiencia-title" className="pulso-display-title"><span className="pulso-display-title__line">MAPA DA</span><span className="pulso-display-title__line">EXPERIÊNCIA</span></h2>
            </div>
            <p className="pulso-section-head__note">{experience.text}</p>
          </div>
          <div className="pulso-experiencia__layout">
            <figure className="pulso-experiencia__media">
              <img src={pulsoImages.mapaExperiencia.src} alt={pulsoImages.mapaExperiencia.alt} width={pulsoImages.mapaExperiencia.width} height={pulsoImages.mapaExperiencia.height} loading="lazy" decoding="async" className="pulso-experiencia__image" />
              <figcaption className="pulso-caption">Ilustração demonstrativa do espaço (não é mapa real).</figcaption>
            </figure>
            <div className="pulso-experiencia__legend">
              <ol className="pulso-map-list">
                {experience.points.map((point) => (
                  <li key={point.id} className="pulso-map-point">
                    <span className="pulso-map-point__num">{point.label}</span>
                    <div className="pulso-map-point__body">
                      <h3 className="pulso-map-point__title">{point.title}</h3>
                      <p className="pulso-map-point__desc">{point.description}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <p className="pulso-note">{experience.note}</p>
            </div>
          </div>
        </section>

        <section id="pulso-galeria" className="pulso-section pulso-galeria" aria-labelledby="pulso-galeria-title">
          <div className="pulso-section-head pulso-section-head--split">
            <div>
              <p className="pulso-kicker"><span className="pulso-kicker__index">06</span><span>{gallery.kicker}</span></p>
              <h2 id="pulso-galeria-title" className="pulso-display-title"><span className="pulso-display-title__line">ATMOSFERA</span><span className="pulso-display-title__line">EM CAMADAS</span></h2>
            </div>
            <p className="pulso-section-head__note">{gallery.text}</p>
          </div>
          <div className="pulso-galeria__mosaic">
            <figure className="pulso-galeria__item pulso-galeria__item--a">
              <img src={pulsoImages.galeriaDestaque.src} alt={pulsoImages.galeriaDestaque.alt} width={pulsoImages.galeriaDestaque.width} height={pulsoImages.galeriaDestaque.height} loading="lazy" decoding="async" className="pulso-galeria__image" />
              <figcaption className="pulso-galeria__caption"><span>01</span><span>Grande apresentação</span></figcaption>
            </figure>
            <figure className="pulso-galeria__item pulso-galeria__item--b">
              <img src={pulsoImages.galeriaFestival.src} alt={pulsoImages.galeriaFestival.alt} width={pulsoImages.galeriaFestival.width} height={pulsoImages.galeriaFestival.height} loading="lazy" decoding="async" className="pulso-galeria__image" />
              <figcaption className="pulso-galeria__caption"><span>02</span><span>Festival e público</span></figcaption>
            </figure>
            <figure className="pulso-galeria__item pulso-galeria__item--c">
              <img src={pulsoImages.galeriaImersiva.src} alt={pulsoImages.galeriaImersiva.alt} width={pulsoImages.galeriaImersiva.width} height={pulsoImages.galeriaImersiva.height} loading="lazy" decoding="async" className="pulso-galeria__image" />
              <figcaption className="pulso-galeria__caption"><span>03</span><span>Experiência imersiva</span></figcaption>
            </figure>
          </div>
          <p className="pulso-note">{gallery.note}</p>
        </section>

        <section id="pulso-guia" className="pulso-section pulso-guia" aria-labelledby="pulso-guia-title">
          <div className="pulso-section-head pulso-section-head--split">
            <div>
              <p className="pulso-kicker"><span className="pulso-kicker__index">07</span><span>{practicalInfo.kicker}</span></p>
              <h2 id="pulso-guia-title" className="pulso-display-title"><span className="pulso-display-title__line">O ESSENCIAL,</span><span className="pulso-display-title__line">SEM RUÍDO</span></h2>
            </div>
            <p className="pulso-section-head__note">{practicalInfo.note}</p>
          </div>
          <div className="pulso-guia__layout">
            <div className="pulso-guia__items">
              {practicalInfo.items.map((item, index) => (
                <article key={item.id} className="pulso-info-item">
                  <p className="pulso-info-item__index">0{index + 1}</p>
                  <div>
                    <h3 className="pulso-info-item__title">{item.title}</h3>
                    <p className="pulso-info-item__text">{item.text}</p>
                  </div>
                </article>
              ))}
            </div>
            <figure className="pulso-guia__media">
              <img src={pulsoImages.informacoesPraticas.src} alt={pulsoImages.informacoesPraticas.alt} width={pulsoImages.informacoesPraticas.width} height={pulsoImages.informacoesPraticas.height} loading="lazy" decoding="async" className="pulso-guia__image" />
              <figcaption className="pulso-caption">Elemento gráfico demonstrativo. Os dados do evento ficam no texto, não na imagem.</figcaption>
            </figure>
          </div>
        </section>

        <section id="pulso-participar" className="pulso-section pulso-participar" aria-labelledby="pulso-participar-title">
          <div className="pulso-participar__layout">
            <div className="pulso-participar__copy">
              <p className="pulso-kicker"><span className="pulso-kicker__index">08</span><span>{cta.kicker}</span></p>
              <h2 id="pulso-participar-title" className="pulso-hero__title pulso-hero__title--closing">
                {cta.title.split('\n').map((line, index) => (
                  <span key={index} className="pulso-hero__title-line">{line}</span>
                ))}
              </h2>
              <p className="pulso-hero__lead">{cta.text}</p>
              <div className="pulso-hero__actions">
                <a className="pulso-btn pulso-btn--primary" href={cta.buttonHref} target="_blank" rel="noreferrer noopener">
                  {cta.buttonLabel}
                </a>
                <a className="pulso-btn pulso-btn--ghost" href="#pulso-cartaz">Voltar ao cartaz</a>
              </div>
              <p className="pulso-note">{cta.note}</p>
            </div>
            <figure className="pulso-participar__media">
              <img src={pulsoImages.chamadaParticipar.src} alt={pulsoImages.chamadaParticipar.alt} width={pulsoImages.chamadaParticipar.width} height={pulsoImages.chamadaParticipar.height} loading="lazy" decoding="async" className="pulso-participar__image" />
            </figure>
          </div>
        </section>
      </main>

      <footer className="pulso-footer">
        <p className="pulso-footer__brand">{footer.brand}</p>
        <p className="pulso-footer__note">{footer.note}</p>
      </footer>
    </div>
  )
}

type ProgramacaoSectionProps = {
  days: { id: string; label: string; shortLabel: string; dateLabel: string }[]
  items: { id: string; dayId: string; time: string; title: string; category: string; location: string; description: string }[]
  referenceImage: { src: string; alt: string; width: number; height: number }
}

function ProgramacaoSection({ days, items, referenceImage }: ProgramacaoSectionProps) {
  const [activeDay, setActiveDay] = useState(days[0]?.id ?? '')
  const visible = items.filter((item) => item.dayId === activeDay)

  return (
    <div className="pulso-programacao__layout">
      <div className="pulso-programacao__controls">
        <div className="pulso-tabs" role="tablist" aria-label="Dias da programação (demonstrativo)">
          {days.map((day) => {
            const selected = day.id === activeDay
            return (
              <button
                key={day.id}
                type="button"
                role="tab"
                aria-selected={selected}
                className={`pulso-tab ${selected ? 'is-active' : ''}`}
                onClick={() => setActiveDay(day.id)}
              >
                <span className="pulso-tab__label">{day.shortLabel}</span>
                <span className="pulso-tab__date">{day.dateLabel}</span>
              </button>
            )
          })}
        </div>
        <p className="pulso-note pulso-note--tabs">Selecione um dia para ver a programação ilustrativa.</p>

        <div className="pulso-schedule" aria-live="polite">
          {visible.map((item) => (
            <article key={item.id} className="pulso-schedule__item">
              <p className="pulso-schedule__time">{item.time}</p>
              <div className="pulso-schedule__body">
                <div className="pulso-schedule__top">
                  <p className="pulso-schedule__category">{item.category}</p>
                  <p className="pulso-schedule__location">{item.location}</p>
                </div>
                <h3 className="pulso-schedule__title">{item.title}</h3>
                <p className="pulso-schedule__desc">{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>

      <figure className="pulso-programacao__media">
        <img src={referenceImage.src} alt={referenceImage.alt} width={referenceImage.width} height={referenceImage.height} loading="lazy" decoding="async" className="pulso-programacao__image" />
        <figcaption className="pulso-caption">Referência visual de programação. A grade ao lado é a interface funcional demonstrativa.</figcaption>
      </figure>
    </div>
  )
}
