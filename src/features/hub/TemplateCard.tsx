import { ArrowUpRight, Check, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { TemplateConfig } from '../../config/templates'
import { buildWhatsAppUrl } from '../../config/whatsapp'

type TemplateCardProps = {
  template: TemplateConfig
  index: number
}

export function TemplateCard({ template, index }: TemplateCardProps) {
  return (
    <article className="group flex h-full flex-col rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-slate-900/5 sm:p-7">
      <div className="mb-7 flex items-center justify-between">
        <span className="flex size-11 items-center justify-center rounded-2xl bg-slate-100 text-sm font-semibold text-slate-600">
          {String(index + 1).padStart(2, '0')}
        </span>
        <span className="flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1.5 text-xs font-medium text-blue-700">
          <Sparkles aria-hidden="true" size={14} />
          Modelo de site
        </span>
      </div>

      <h2 className="text-xl font-semibold tracking-tight text-slate-950">
        {template.name}
      </h2>
      <p className="mt-2 text-sm leading-6 text-slate-500">
        Uma presença digital pensada para destacar seu negócio e facilitar o
        contato com seus clientes.
      </p>

      <div className="mt-6">
        <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-400">
          Ideal para
        </h3>
        <ul className="mt-3 flex flex-wrap gap-2">
          {template.niches.map((niche) => (
            <li
              className="rounded-full border border-slate-200 px-3 py-1 text-xs text-slate-600"
              key={niche}
            >
              {niche}
            </li>
          ))}
        </ul>
      </div>

      <ul className="mt-6 space-y-3">
        {template.features.map((feature) => (
          <li className="flex items-start gap-2.5 text-sm text-slate-600" key={feature}>
            <Check aria-hidden="true" className="mt-0.5 shrink-0 text-emerald-600" size={16} />
            {feature}
          </li>
        ))}
      </ul>

      <div className="mt-auto grid gap-3 pt-8">
        <Link
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-slate-950 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          to={`/modelos/${template.slug}`}
        >
          Ver Demonstração
          <ArrowUpRight aria-hidden="true" size={16} />
        </Link>
        <a
          className="inline-flex min-h-11 items-center justify-center rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
          href={buildWhatsAppUrl(template.name)}
          rel="noreferrer"
          target="_blank"
        >
          Solicitar Orçamento
        </a>
      </div>
    </article>
  )
}
