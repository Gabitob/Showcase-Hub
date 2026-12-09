import { buildWhatsAppUrl } from '../../config/whatsapp'
import { DemoLabel } from '../shared/DemoLabel'
import { TemplateFrame } from '../shared/TemplateFrame'
import './AltaConversaoTemplate.css'

const altaConversaoImages = {
  hero: new URL('../../assets/showcase/optimized/alta-conversao/hero.webp', import.meta.url).href,
  campaign: new URL('../../assets/showcase/optimized/alta-conversao/card-1.webp', import.meta.url).href,
  offer: new URL('../../assets/showcase/optimized/alta-conversao/card-2.webp', import.meta.url).href,
} as const

export function AltaConversaoTemplate() {
  const navigation = [
    { href: '#inicio', label: 'Início' },
    { href: '#beneficios', label: 'A proposta' },
    { href: '#prova', label: 'Aplicação' },
    { href: '#oferta', label: 'Escopo' },
    { href: '#faq', label: 'Dúvidas' },
  ]
  const benefits = [
    { title: 'Proposta em primeiro plano', description: 'O visitante entende o que está sendo apresentado antes de escolher o próximo passo.' },
    { title: 'Escopo sem suposições', description: 'O exemplo separa o que esta página demonstra das condições de um serviço real.' },
    { title: 'Contato sem pressão', description: 'Um destino funcional permite iniciar uma conversa, sem urgência ou formulário fictício.' },
  ]
  const offerDetails = [
    'Apresentação objetiva de uma proposta demonstrativa',
    'Escopo e próximos passos descritos sem condições inventadas',
    'Acesso a um canal real para conversar sobre uma oferta verdadeira',
  ]
  const questions = [
    {
      question: 'O que esta página demonstra?',
      answer: 'Um exemplo de apresentação de oferta, com escopo demonstrativo e caminho para contato. A marca e o serviço exibidos não representam uma empresa ou oferta real.',
    },
    {
      question: 'Esta demonstração define preço ou condições?',
      answer: 'Não. Ela não estabelece preço, prazo, garantia ou condição comercial. Esses detalhes devem ser definidos pelo negócio responsável por uma proposta real.',
    },
    {
      question: 'Como posso iniciar uma conversa?',
      answer: 'Use o botão de contato para abrir o WhatsApp configurado. A mensagem inicia uma conversa sobre uma proposta real, sem envio de formulário nesta página.',
    },
  ]

  return (
    <TemplateFrame brand="Impulso" navigation={navigation}>
      <main className="conversion-template mx-auto min-w-0 max-w-6xl px-4 pb-12 @sm:px-8 @sm:pb-16">
        <section className="conversion-hero min-w-0" id="inicio">
          <figure className="conversion-hero-visual">
            <img
              alt="Pessoas interagem durante um atendimento em um estabelecimento comercial; fotografia ilustrativa."
              className="conversion-hero-image block w-full object-cover"
              src={altaConversaoImages.hero}
            />
            <figcaption className="conversion-image-caption">
              <span>Imagem ilustrativa</span>
            </figcaption>
          </figure>
          <div className="conversion-hero-copy min-w-0">
            <DemoLabel>Campanha demonstrativa</DemoLabel>
            <p className="conversion-eyebrow">Uma proposta, um próximo passo</p>
            <h1 className="conversion-hero-title">
              A ideia merece <span>um plano à altura.</span>
            </h1>
            <p className="conversion-hero-description">
              Conheça uma página-exemplo que apresenta uma proposta, esclarece seu escopo e convida ao contato.
            </p>
            <div className="conversion-hero-actions">
              <a
                className="conversion-button conversion-hero-button"
                href="#oferta"
                style={{ backgroundColor: 'var(--primary)', color: 'var(--on-primary)' }}
              >
                Explore a proposta
              </a>
              <a className="conversion-hero-secondary" href="#beneficios">
                Como esta página se organiza
              </a>
            </div>
          </div>
        </section>

        <section aria-labelledby="conversion-problem-title" className="conversion-problem" id="problema">
          <div className="conversion-problem-heading">
            <DemoLabel>O desafio</DemoLabel>
            <h2 id="conversion-problem-title">Uma boa ideia não precisa de uma página confusa.</h2>
          </div>
          <div className="conversion-problem-copy">
            <p>
              Quando a proposta, o escopo e o próximo passo aparecem sem hierarquia, fica mais difícil entender o que está sendo apresentado.
            </p>
            <p>
              Esta demonstração organiza essas informações para que a oferta possa ser compreendida antes do contato.
            </p>
            <a href="#beneficios">Conheça a estrutura <span aria-hidden="true">→</span></a>
          </div>
        </section>

        <section aria-labelledby="conversion-benefits-title" className="conversion-benefits" id="beneficios">
          <header className="conversion-benefits-heading">
            <div>
              <DemoLabel>Estrutura demonstrativa</DemoLabel>
              <p className="conversion-section-kicker">Uma proposta clara</p>
              <h2 id="conversion-benefits-title">O que a página deixa à vista.</h2>
            </div>
            <p className="conversion-benefits-intro">
              Em vez de prometer resultados, a demonstração evidencia as informações que ajudam a avaliar uma oferta.
            </p>
          </header>
          <ol aria-label="Aspectos apresentados nesta demonstração" className="conversion-benefits-list">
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
        </section>

        <section aria-labelledby="conversion-application-title" className="conversion-application min-w-0" id="prova">
          <figure className="conversion-application-visual">
            <img
              alt="Grupo conversa ao redor de computadores em um espaço de trabalho; fotografia ilustrativa, sem vínculo com a marca demonstrativa."
              className="conversion-application-image block w-full object-cover"
              loading="lazy"
              src={altaConversaoImages.campaign}
            />
            <figcaption className="conversion-image-caption">
              <span>Cena ilustrativa</span>
            </figcaption>
          </figure>
          <div className="conversion-application-copy">
            <DemoLabel>Aplicação demonstrativa</DemoLabel>
            <p className="conversion-application-kicker">A proposta em contexto</p>
            <h2 id="conversion-application-title">Uma campanha organiza a conversa.</h2>
            <p>
              A fotografia compõe a linguagem visual do exemplo. Ela não representa cliente, equipe ou resultado associado à marca Impulso.
            </p>
          </div>
          <span aria-hidden="true" className="conversion-application-index">Impulso <span>/ demonstração</span></span>
        </section>

        <section aria-labelledby="conversion-offer-title" className="conversion-offer min-w-0" id="oferta">
          <div className="conversion-offer-copy min-w-0">
            <DemoLabel>Escopo de demonstração</DemoLabel>
            <p className="conversion-offer-kicker">O que esta página-exemplo apresenta</p>
            <h2 id="conversion-offer-title">Uma proposta, do contexto ao contato.</h2>
            <p className="conversion-offer-description">
              A oferta é apresentada como exemplo de conteúdo. Não define um serviço real, preço, prazo ou condição comercial.
            </p>
            <ul className="conversion-offer-list">
              {offerDetails.map((detail) => (
                <li key={detail}>{detail}</li>
              ))}
            </ul>
            <a
              className="conversion-button conversion-offer-button"
              href="#contato"
              style={{ backgroundColor: 'var(--on-secondary)', color: 'var(--secondary)' }}
            >
              Conversar sobre uma proposta
            </a>
          </div>
          <figure className="conversion-offer-visual">
            <img
              alt="Sala de reunião contemporânea em um escritório; imagem ilustrativa."
              className="conversion-offer-image block w-full object-cover"
              loading="lazy"
              src={altaConversaoImages.offer}
            />
            <figcaption className="conversion-image-caption">
              <span>Imagem ilustrativa</span>
            </figcaption>
          </figure>
        </section>

        <section aria-labelledby="conversion-faq-title" className="conversion-faq" id="faq">
          <div className="conversion-faq-heading">
            <div>
              <DemoLabel>Perguntas frequentes</DemoLabel>
              <h2 id="conversion-faq-title">Informação antes da decisão.</h2>
            </div>
            <p>Respostas para entender o caráter demonstrativo desta página e seu próximo passo.</p>
          </div>
          <div className="conversion-faq-list">
            {questions.map(({ answer, question }) => (
              <details className="conversion-faq-item" key={question}>
                <summary className="conversion-faq-question">
                  <span>{question}</span>
                  <span aria-hidden="true" className="conversion-faq-icon">+</span>
                </summary>
                <p className="conversion-faq-answer">{answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section
          aria-labelledby="conversion-contact-title"
          className="conversion-contact min-w-0"
          id="contato"
          style={{ backgroundColor: 'var(--secondary)', color: 'var(--on-secondary)' }}
        >
          <div>
            <p className="conversion-contact-kicker">Próximo passo</p>
            <h2 className="conversion-contact-title" id="conversion-contact-title">Vamos conversar sobre uma proposta real?</h2>
            <p className="conversion-contact-description">
              Impulso e o serviço exibido nesta página são demonstrativos. Use o contato para conversar sobre uma oferta verdadeira.
            </p>
          </div>
          <a
            className="conversion-button conversion-contact-button"
            href={buildWhatsAppUrl('Impulso')}
            rel="noreferrer"
            style={{ backgroundColor: 'var(--on-secondary)', color: 'var(--secondary)' }}
            target="_blank"
          >
            Abrir conversa no WhatsApp
          </a>
        </section>
      </main>
    </TemplateFrame>
  )
}
