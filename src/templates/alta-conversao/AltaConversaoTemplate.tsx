import card1Image from '../../assets/showcase/optimized/alta-conversao/card-1.webp'
import card2Image from '../../assets/showcase/optimized/alta-conversao/card-2.webp'
import heroImage from '../../assets/showcase/optimized/alta-conversao/hero.webp'
import { buildWhatsAppUrl } from '../../config/whatsapp'
import { DemoLabel } from '../shared/DemoLabel'
import { TemplateFrame } from '../shared/TemplateFrame'

export function AltaConversaoTemplate() {
  const navigation = [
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
      <main className="mx-auto min-w-0 max-w-6xl px-4 pb-16 @sm:px-8 @sm:pb-24">
        <section
          className="grid min-w-0 gap-7 py-8 @sm:py-14 @4xl:grid-cols-[1.05fr_0.95fr] @4xl:items-center @4xl:gap-12"
          id="inicio"
        >
          <div className="min-w-0">
            <DemoLabel>Apresentação demonstrativa</DemoLabel>
            <p className="mt-5 text-xs font-bold uppercase tracking-[0.16em]" style={{ color: 'var(--primary)' }}>
              Um caminho para avançar
            </p>
            <h1 className="mt-3 break-words text-4xl font-semibold leading-[1.04] tracking-[-0.045em] @sm:text-5xl">
              Transforme sua ideia em movimento.
            </h1>
            <p className="mt-5 max-w-xl text-sm leading-7 opacity-75 @sm:text-base">
              Conheça uma proposta de serviço clara, com etapas apresentadas para facilitar a próxima decisão.
            </p>
            <a
              className="mt-7 inline-flex min-h-11 w-full items-center justify-center rounded-full px-5 py-3 text-sm font-semibold @sm:w-auto"
              href="#oferta"
              style={{ backgroundColor: 'var(--primary)', color: 'var(--on-primary)' }}
            >
              Conheça o serviço
            </a>
          </div>
          <img
            alt="Profissional sorrindo enquanto atende uma cliente em ambiente comercial."
            className="block w-full rounded-3xl object-cover"
            src={heroImage}
            style={{ aspectRatio: '16 / 9', objectPosition: 'center 35%' }}
          />
        </section>

        <section className="border-t py-12 @sm:py-16" id="beneficios" style={{ borderColor: 'var(--border)' }}>
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em]" style={{ color: 'var(--primary)' }}>
              Uma jornada objetiva
            </p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight @sm:text-3xl">
              O que ajuda a tomar uma decisão.
            </h2>
          </div>
          <div className="mt-7 grid min-w-0 gap-4 @2xl:grid-cols-3">
            {benefits.map((benefit, index) => (
              <article
                className="min-w-0 rounded-2xl border p-5 @sm:p-6"
                key={benefit.title}
                style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
              >
                <span
                  aria-hidden="true"
                  className="flex size-9 items-center justify-center rounded-xl text-sm font-semibold"
                  style={{ backgroundColor: 'var(--primary)', color: 'var(--on-primary)' }}
                >
                  0{index + 1}
                </span>
                <h3 className="mt-5 font-semibold">{benefit.title}</h3>
                <p className="mt-2 text-sm leading-6 opacity-70">{benefit.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section
          className="grid min-w-0 gap-6 rounded-3xl border p-5 @2xl:grid-cols-[0.9fr_1.1fr] @sm:p-8"
          id="prova"
          style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
        >
          <img
            alt="Pequena equipe colaborando em torno de um computador."
            className="block w-full rounded-2xl object-cover"
            loading="lazy"
            src={card1Image}
            style={{ aspectRatio: '3 / 2' }}
          />
          <div className="flex min-w-0 flex-col justify-center">
            <DemoLabel>Exemplo fictício para demonstração</DemoLabel>
            <blockquote className="mt-5 text-xl font-medium leading-8 @sm:text-2xl">
              “Entendi cada etapa e pude avaliar a proposta com tranquilidade.”
            </blockquote>
            <p className="mt-4 text-xs leading-5 opacity-60">
              Texto ilustrativo, sem cliente ou resultado real associado.
            </p>
          </div>
        </section>

        <section
          className="grid min-w-0 gap-7 border-t py-12 @2xl:grid-cols-[1fr_1fr] @2xl:items-center @sm:py-16"
          id="oferta"
          style={{ borderColor: 'var(--border)' }}
        >
          <div className="min-w-0">
            <DemoLabel>Serviço demonstrativo</DemoLabel>
            <h2 className="mt-4 text-2xl font-semibold tracking-tight @sm:text-3xl">Sessão de planejamento.</h2>
            <p className="mt-3 max-w-xl text-sm leading-7 opacity-75">
              Um exemplo de como apresentar escopo, formato e próximos passos sem prometer resultados específicos.
            </p>
            <p className="mt-4 text-sm font-medium">Condições definidas pelo negócio responsável.</p>
            <a
              className="mt-6 inline-flex min-h-11 items-center justify-center rounded-full px-5 py-3 text-sm font-semibold"
              href="#contato"
              style={{ backgroundColor: 'var(--primary)', color: 'var(--on-primary)' }}
            >
              Conversar sobre o serviço
            </a>
          </div>
          <img
            alt="Sala de reunião contemporânea em um escritório."
            className="block w-full rounded-3xl object-cover"
            loading="lazy"
            src={card2Image}
            style={{ aspectRatio: '3 / 2' }}
          />
        </section>

        <section className="border-t py-12 @sm:py-16" id="faq" style={{ borderColor: 'var(--border)' }}>
          <div className="max-w-2xl">
            <DemoLabel>Perguntas frequentes</DemoLabel>
            <h2 className="mt-4 text-2xl font-semibold tracking-tight @sm:text-3xl">O que você precisa saber.</h2>
          </div>
          <div className="mt-6 divide-y border-y" style={{ borderColor: 'var(--border)' }}>
            {questions.map(({ answer, question }) => (
              <details className="group py-4" key={question}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-1 font-semibold">
                  <span>{question}</span>
                  <span aria-hidden="true" className="shrink-0 text-lg" style={{ color: 'var(--primary)' }}>
                    +
                  </span>
                </summary>
                <p className="max-w-3xl pb-2 pt-3 text-sm leading-6 opacity-70">{answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section
          className="flex min-w-0 flex-col gap-5 rounded-3xl p-6 @sm:flex-row @sm:items-center @sm:justify-between @sm:p-9"
          id="contato"
          style={{ backgroundColor: 'var(--surface)' }}
        >
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em]" style={{ color: 'var(--primary)' }}>
              Próximo passo
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight">Converse com a equipe.</h2>
            <p className="mt-2 text-sm opacity-70">Sem urgência artificial: entenda a proposta e avalie com calma.</p>
          </div>
          <a
            className="inline-flex min-h-11 w-full items-center justify-center rounded-full px-5 py-3 text-sm font-semibold @sm:w-auto"
            href={buildWhatsAppUrl('Impulso')}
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
