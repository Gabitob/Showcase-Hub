import { ArrowDown, ArrowUpRight, Blocks, CheckCircle2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { TemplateCard } from './TemplateCard'
import { templates } from '../../config/templates'

export function HubPage() {
  return (
    <div className="min-h-screen overflow-hidden bg-slate-50 text-slate-900">
      <header className="relative isolate">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,_rgba(191,219,254,0.65),_transparent_48%)]"
        />
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8 lg:px-10">
          <Link aria-label="Showcase Hub - início" className="flex items-center gap-2.5" to="/">
            <span className="flex size-10 items-center justify-center rounded-xl bg-slate-950 text-white">
              <Blocks aria-hidden="true" size={20} />
            </span>
            <span className="text-base font-bold tracking-tight text-slate-950">
              showcase<span className="text-blue-600">hub</span>
            </span>
          </Link>
          <a
            className="hidden items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-blue-200 hover:text-blue-700 sm:inline-flex"
            href="#modelos"
          >
            Explorar modelos
            <ArrowDown aria-hidden="true" size={15} />
          </a>
        </nav>

        <div className="mx-auto grid max-w-7xl gap-10 px-5 pb-16 pt-12 sm:px-8 sm:pb-20 sm:pt-16 lg:grid-cols-[1fr_0.7fr] lg:items-end lg:px-10 lg:pb-24 lg:pt-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white/80 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-blue-700 shadow-sm">
              <span className="size-1.5 rounded-full bg-blue-600" />
              VITRINE DE MODELOS DIGITAIS
            </div>
            <h1 className="mt-6 max-w-3xl text-4xl font-semibold leading-[1.08] tracking-[-0.045em] text-slate-950 sm:text-5xl lg:text-6xl">
              Um site que combina com o próximo passo do seu negócio.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
              Explore modelos criados para diferentes objetivos, veja cada
              proposta em ação e encontre a presença digital ideal para sua
              marca.
            </p>
            <a
              className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-slate-900 transition hover:text-blue-700"
              href="#modelos"
            >
              Conheça os modelos
              <ArrowUpRight aria-hidden="true" size={17} />
            </a>
          </div>

          <aside className="rounded-3xl border border-white/80 bg-white/75 p-6 shadow-xl shadow-slate-900/5 backdrop-blur sm:p-7">
            <p className="text-sm font-medium text-slate-500">
              Escolha com confiança
            </p>
            <p className="mt-2 text-xl font-semibold tracking-tight text-slate-950">
              Uma ideia clara. Uma experiência para explorar.
            </p>
            <ul className="mt-5 space-y-3">
              {[
                'Demonstrações interativas',
                'Opções para diferentes segmentos',
                'Atendimento direto pelo WhatsApp',
              ].map((item) => (
                <li className="flex items-center gap-2.5 text-sm text-slate-600" key={item}>
                  <CheckCircle2 aria-hidden="true" className="shrink-0 text-emerald-600" size={17} />
                  {item}
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </header>

      <main
        className="mx-auto max-w-7xl scroll-mt-8 px-5 pb-20 sm:px-8 lg:px-10 lg:pb-28"
        id="modelos"
      >
        <div className="mb-8 flex flex-col justify-between gap-3 sm:mb-10 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-700">
              Encontre sua direção
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">
              Modelos para tirar sua ideia do papel
            </h2>
          </div>
          <p className="text-sm text-slate-500">
            {templates.length} propostas para explorar
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {templates.map((template, index) => (
            <TemplateCard index={index} key={template.slug} template={template} />
          ))}
        </div>
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-6 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10">
          <span>
            <span className="font-semibold text-slate-700">showcasehub</span>
            {' '}— modelos digitais para negócios reais.
          </span>
          <span>Explore. Compare. Escolha.</span>
        </div>
      </footer>
    </div>
  )
}
