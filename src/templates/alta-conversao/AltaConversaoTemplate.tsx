import { buildWhatsAppUrl } from '../../config/whatsapp'
import { DemoLabel } from '../shared/DemoLabel'
import { TemplateFrame } from '../shared/TemplateFrame'
import './AltaConversaoTemplate.css'

const altaConversaoImages = {
  campaign: new URL('../../assets/showcase/optimized/alta-conversao/hero.webp', import.meta.url).href,
  context: new URL('../../assets/showcase/optimized/alta-conversao/card-1.webp', import.meta.url).href,
  planning: new URL('../../assets/showcase/optimized/alta-conversao/card-2.webp', import.meta.url).href,
} as const

export function AltaConversaoTemplate() {
  const navigation = [
    { href: '#inicio', label: 'Início' },
    { href: '#beneficios', label: 'Benefícios' },
    { href: '#prova', label: 'Experiência' },
    { href: '#oferta', label: 'Serviço' },
    { href: '#faq', label: 'Dúvidas' },
  ]
  const benefits = [
    { title: 'Plano claro de ação', description: 'Etapas organizadas para facilitar o entendimento da proposta.' },
    { title: 'Acompanhamento dedicado', description: 'Pontos de contato definidos conforme a necessidade do serviço.' },
    { title: 'Comunicação transparente', description: 'Escopo e próximos passos apresentados sem surpresas.' },
  ]
  const questions = [
    {
      question: 'Como funciona o primeiro contato?',
      answer: 'A conversa inicial ajuda a entender o contexto e explicar quais informações são necessárias para avaliar o serviço.',
    },
    {
      question: 'O serviço pode ser adaptado?',
      answer: 'O formato final deve ser definido com o negócio responsável, considerando escopo e necessidades reais.',
    },
    {
      question: 'Como recebo uma proposta?',
      answer: 'Use o contato para conversar sobre seu contexto; valores e condições dependem da proposta real do negócio.',
    },
  ]

  return (
    <TemplateFrame brand="Impulso" navigation={navigation}>
      <main className="conversion-template mx-auto min-w-0 max-w-6xl px-4 pb-12 @sm:px-8 @sm:pb-16">
        <section
          className="conversion-hero min-w-0"
          id="inicio"
        >
          <div className="conversion-hero-copy min-w-0">
            <DemoLabel>Apresentação demonstrativa</DemoLabel>
            <p className="conversion-eyebrow">
              Uma ideia merece atenção
            </p>
            <h1 className="conversion-hero-title">
              Transforme sua ideia em <span>movimento.</span>
            </h1>
            <p className="conversion-hero-description">
              Conheça uma sessão de planejamento demonstrativa, com escopo e próximos passos apresentados antes de qualquer decisão.
            </p>
            <div className="conversion-hero-actions">
              <a
                className="conversion-button conversion-hero-button"
                href="#oferta"
                style={{ backgroundColor: 'var(--primary)', color: 'var(--on-primary)' }}
              >
                Conheça a sessão
              </a>
              <a className="conversion-hero-secondary" href="#beneficios">
                O que esperar
              </a>
            </div>
          </div>
          <figure className="conversion-hero-visual">
            <img
              alt="Profissional sorrindo enquanto atende uma cliente em ambiente comercial."
              className="conversion-hero-image block w-full object-cover"
              src={altaConversaoImages.campaign}
            />
            <figcaption className="conversion-image-caption">
              <span>Impulso</span>
              <span>Imagem ilustrativa</span>
            </figcaption>
          </figure>
        </section>

        <section className="conversion-section conversion-benefits" id="beneficios">
          <div className="conversion-benefits-panel">
            <header className="conversion-benefits-heading">
              <DemoLabel>Estrutura demonstrativa</DemoLabel>
              <p className="conversion-section-kicker">Uma jornada objetiva</p>
              <h2>O que ajuda a tomar uma decisão.</h2>
              <p className="conversion-benefits-intro">
                Uma proposta bem apresentada deixa espaço para entender o contexto e avaliar os próximos passos.
              </p>
            </header>
            <ol aria-label="Pontos de uma proposta clara" className="conversion-benefits-list">
              {benefits.map((benefit, index) => (
                <li className="conversion-benefit-item" key={benefit.title}>
                  <span aria-hidden="true" className="conversion-benefit-index">0{index + 1}</span>
                  <div>
                    <h3 className="conversion-benefit-title">{benefit.title}</h3>
                    <p className="conversion-benefit-description">{benefit.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section
          className="conversion-proof min-w-0"
          id="prova"
          style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
        >
          <figure className="conversion-proof-visual">
            <img
              alt="Pequena equipe colaborando em torno de um computador."
              className="conversion-proof-image block w-full rounded-2xl object-cover"
              loading="lazy"
              src={altaConversaoImages.context}
            />
            <figcaption className="conversion-image-caption">
              <span>Imagem ilustrativa</span>
            </figcaption>
          </figure>
          <div className="conversion-proof-copy flex min-w-0 flex-col justify-center">
            <DemoLabel>Exemplo fictício para demonstração</DemoLabel>
            <p className="conversion-proof-kicker">Uma conversa possível</p>
            <blockquote className="conversion-proof-quote mt-5 text-xl font-medium leading-8 @sm:text-2xl">
              “Entendi cada etapa e pude avaliar a proposta com tranquilidade.”
            </blockquote>
            <p className="mt-4 text-xs leading-5 opacity-60">
              Texto ilustrativo, sem cliente ou resultado real associado.
            </p>
          </div>
        </section>

        <section
          className="conversion-section conversion-offer min-w-0"
          id="oferta"
          style={{ borderColor: 'var(--border)' }}
        >
          <div className="conversion-offer-copy min-w-0">
            <DemoLabel>Serviço demonstrativo</DemoLabel>
            <p className="conversion-offer-kicker">O próximo passo</p>
            <h2 className="mt-4 text-2xl font-semibold tracking-tight @sm:text-3xl">Sessão de planejamento.</h2>
            <p className="mt-3 max-w-xl text-sm leading-7 opacity-75">
              Um exemplo de como apresentar escopo, formato e próximos passos sem prometer resultados específicos.
            </p>
            <p className="mt-4 text-sm font-medium">Condições definidas pelo negócio responsável.</p>
            <a
              className="conversion-button conversion-offer-button mt-6 inline-flex min-h-11 items-center justify-center rounded-full px-5 py-3 text-sm font-semibold"
              href="#contato"
              style={{ backgroundColor: 'var(--on-secondary)', color: 'var(--secondary)' }}
            >
              Conversar sobre o serviço
            </a>
          </div>
          <figure className="conversion-offer-visual">
            <img
              alt="Sala de reunião contemporânea em um escritório."
              className="conversion-offer-image block w-full rounded-3xl object-cover"
              loading="lazy"
              src={altaConversaoImages.planning}
            />
            <figcaption className="conversion-image-caption">
              <span>Imagem ilustrativa</span>
            </figcaption>
          </figure>
        </section>

        <section className="conversion-section conversion-faq border-t py-12 @sm:py-16" id="faq" style={{ borderColor: 'var(--border)' }}>
          <div className="conversion-section-heading max-w-2xl">
            <DemoLabel>Perguntas frequentes</DemoLabel>
            <h2 className="mt-4 text-2xl font-semibold tracking-tight @sm:text-3xl">O que você precisa saber.</h2>
          </div>
          <div className="conversion-faq-list mt-6 divide-y border-y" style={{ borderColor: 'var(--border)' }}>
            {questions.map(({ answer, question }) => (
              <details className="conversion-faq-item group py-4" key={question}>
                <summary className="conversion-faq-question flex cursor-pointer list-none items-center justify-between gap-4 py-1 font-semibold">
                  <span>{question}</span>
                  <span aria-hidden="true" className="conversion-faq-icon shrink-0 text-lg" style={{ color: 'var(--primary)' }}>
                    +
                  </span>
                </summary>
                <p className="conversion-faq-answer max-w-3xl pb-2 pt-3 text-sm leading-6 opacity-70">{answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section
          className="conversion-contact min-w-0"
          id="contato"
          style={{ backgroundColor: 'var(--secondary)', color: 'var(--on-secondary)' }}
        >
          <div>
            <p className="conversion-contact-kicker text-xs font-bold uppercase tracking-[0.18em]">
              Próximo passo
            </p>
            <h2 className="conversion-contact-title mt-2 text-2xl font-semibold tracking-tight">Converse com a equipe.</h2>
            <p className="mt-2 text-sm opacity-70">Sem urgência artificial: entenda a proposta e avalie com calma.</p>
          </div>
          <a
            className="conversion-button conversion-contact-button"
            href={buildWhatsAppUrl('Impulso')}
            rel="noreferrer"
            style={{ backgroundColor: 'var(--on-secondary)', color: 'var(--secondary)' }}
            target="_blank"
          >
            Fale conosco
          </a>
        </section>
      </main>
    </TemplateFrame>
  )
}
