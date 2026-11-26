import { ArrowLeft, Blocks, Laptop, MessageCircle, Smartphone, Tablet } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { TemplateConfig, ThemeId, ThemePalette } from '../../config/templates'
import { getThemesForTemplate, templates } from '../../config/templates'
import { buildWhatsAppUrl } from '../../config/whatsapp'

export type ViewportMode = 'desktop' | 'tablet' | 'mobile'

type ShowcaseToolbarProps = {
  activeTemplate: TemplateConfig
  activeTheme: ThemePalette
  viewport: ViewportMode
  onModelChange: (slug: string) => void
  onThemeChange: (themeId: ThemeId) => void
  onViewportChange: (viewport: ViewportMode) => void
}

const viewports: { id: ViewportMode; label: string; icon: typeof Laptop }[] = [
  { id: 'desktop', label: 'Desktop', icon: Laptop },
  { id: 'tablet', label: 'Tablet', icon: Tablet },
  { id: 'mobile', label: 'Mobile', icon: Smartphone },
]

export function ShowcaseToolbar({
  activeTemplate,
  activeTheme,
  viewport,
  onModelChange,
  onThemeChange,
  onViewportChange,
}: ShowcaseToolbarProps) {
  const activeThemes = getThemesForTemplate(activeTemplate)

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur">
      <div className="mx-auto max-w-[1600px] px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <Link
              aria-label="Voltar ao catálogo"
              className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition hover:border-slate-300 hover:bg-slate-50 hover:text-slate-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              to="/"
            >
              <ArrowLeft aria-hidden="true" size={18} />
            </Link>
            <span className="hidden size-9 shrink-0 items-center justify-center rounded-xl bg-slate-950 text-white sm:flex">
              <Blocks aria-hidden="true" size={17} />
            </span>
            <div className="min-w-0">
              <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                Showcase Hub
              </p>
              <p className="truncate text-sm font-semibold text-slate-900">
                {activeTemplate.name}
              </p>
            </div>
          </div>

          <a
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-emerald-600 px-3.5 py-2.5 text-xs font-semibold text-white transition hover:bg-emerald-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 sm:px-4 sm:text-sm"
            href={buildWhatsAppUrl(activeTemplate.name, activeTheme.name)}
            rel="noreferrer"
            target="_blank"
          >
            <MessageCircle aria-hidden="true" size={16} />
            <span className="hidden sm:inline">Quero este modelo</span>
            <span className="sm:hidden">Quero este</span>
          </a>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-slate-100 pt-3">
          <label className="flex items-center gap-2 text-xs font-medium text-slate-500">
            Modelo
            <select
              aria-label="Selecionar modelo"
              className="max-w-[155px] rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-xs font-semibold text-slate-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 sm:max-w-none sm:text-sm"
              onChange={(event) => onModelChange(event.target.value)}
              value={activeTemplate.slug}
            >
              {templates.map((template) => (
                <option key={template.slug} value={template.slug}>
                  {template.name}
                </option>
              ))}
            </select>
          </label>

          <fieldset className="flex items-center gap-2">
            <legend className="sr-only">Selecionar paleta</legend>
            <span className="text-xs font-medium text-slate-500">Paleta</span>
            <div className="flex items-center gap-1.5">
              {activeThemes.map((theme) => (
                <button
                  aria-label={theme.name}
                  aria-pressed={theme.id === activeTheme.id}
                  className={`flex size-7 items-center justify-center rounded-full border transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                    theme.id === activeTheme.id
                      ? 'border-slate-900 ring-2 ring-slate-200 ring-offset-1'
                      : 'border-slate-200 hover:scale-110'
                  }`}
                  key={theme.id}
                  onClick={() => onThemeChange(theme.id)}
                  style={{ backgroundColor: theme.primary }}
                  title={theme.name}
                  type="button"
                >
                  {theme.id === activeTheme.id && (
                    <span className="size-1.5 rounded-full bg-white shadow" />
                  )}
                </button>
              ))}
            </div>
            <span className="hidden text-xs text-slate-500 lg:inline">
              {activeTheme.name}
            </span>
          </fieldset>

          <fieldset className="ml-auto flex items-center gap-1">
            <legend className="sr-only">Simular tamanho de tela</legend>
            {viewports.map(({ id, label, icon: Icon }) => (
              <button
                aria-label={label}
                aria-pressed={viewport === id}
                className={`inline-flex size-9 items-center justify-center rounded-lg transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 sm:w-auto sm:gap-2 sm:px-3 ${
                  viewport === id
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900'
                }`}
                key={id}
                onClick={() => onViewportChange(id)}
                title={label}
                type="button"
              >
                <Icon aria-hidden="true" size={16} />
                <span className="hidden text-xs font-medium sm:inline">{label}</span>
              </button>
            ))}
          </fieldset>
        </div>
      </div>
    </header>
  )
}
