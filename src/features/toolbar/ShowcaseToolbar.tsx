import { ArrowLeft, ArrowUpRight, Blocks, Check, Laptop, MessageCircle, Smartphone, Tablet, Moon, Sun } from 'lucide-react'
import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import type { TemplateConfig, ThemeId, ThemePalette } from '../../config/templates'
import { getThemesForTemplate, templates } from '../../config/templates'
import { buildWhatsAppUrl } from '../../config/whatsapp'
import './Showcase.css'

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
    <header className="showcase-toolbar">
      <div className="showcase-toolbar-inner">
        <div className="showcase-toolbar-top">
          <div className="showcase-brandline">
            <Link
              aria-label="Voltar ao catálogo"
              className="showcase-back-link"
              to="/"
            >
              <ArrowLeft aria-hidden="true" size={18} />
            </Link>
            <span aria-hidden="true" className="showcase-brand-mark">
              <Blocks aria-hidden="true" size={17} />
            </span>
            <div className="showcase-template-identity">
              <p className="showcase-overline">
                Motta Labs <span>/</span> Showcase
              </p>
              <p className="showcase-active-template">
                {activeTemplate.name}
              </p>
            </div>
          </div>

          <a
            className="showcase-whatsapp"
            href={buildWhatsAppUrl(activeTemplate.name, activeTheme.name)}
            rel="noreferrer"
            target="_blank"
          >
            <MessageCircle aria-hidden="true" size={16} />
            <span className="showcase-whatsapp-long">Quero este modelo</span>
            <span className="showcase-whatsapp-short">Quero este</span>
            <ArrowUpRight aria-hidden="true" className="showcase-whatsapp-arrow" size={14} />
          </a>
        </div>

        <div className="showcase-controls">
          <label className="showcase-model-control">
            <span className="showcase-control-label">Modelo</span>
            <select
              aria-label="Selecionar modelo"
              className="showcase-model-select"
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

          <fieldset className="showcase-palette-control">
            <legend className="showcase-visually-hidden">Selecionar paleta</legend>
            <span className="showcase-control-label">Paleta</span>
            <div className="showcase-palette-list">
              {activeThemes.map((theme) => (
                <button
                  aria-label={theme.name}
                  aria-pressed={theme.id === activeTheme.id}
                  className={`showcase-palette-swatch ${
                    theme.id === activeTheme.id
                      ? 'is-selected'
                      : ''
                  }`}
                  key={theme.id}
                  onClick={() => onThemeChange(theme.id)}
                  style={{
                    background: `linear-gradient(135deg, ${theme.primary} 0 50%, ${theme.secondary} 50% 100%)`,
                    '--swatch-primary': theme.primary,
                  } as CSSProperties & Record<string, string>}
                  title={theme.name}
                  type="button"
                >
                  {theme.id === activeTheme.id && (
                    <Check aria-hidden="true" size={14} strokeWidth={3} />
                  )}
                </button>
              ))}
            </div>
            <span aria-live="polite" className="showcase-active-theme">
              {activeTheme.name}
            </span>
          </fieldset>

          <fieldset className="showcase-viewport-control">
            <legend className="showcase-visually-hidden">Simular tamanho de tela</legend>
            {viewports.map(({ id, label, icon: Icon }) => (
              <button
                aria-label={label}
                aria-pressed={viewport === id}
                className={`showcase-viewport-button ${
                  viewport === id
                    ? 'is-selected'
                    : ''
                }`}
                key={id}
                onClick={() => onViewportChange(id)}
                title={label}
                type="button"
              >
                <Icon aria-hidden="true" size={17} />
                <span>{label}</span>
              </button>
            ))}
          </fieldset>
          <button
            aria-pressed={document.documentElement.classList.contains('dark')}
            onClick={() => {
              document.documentElement.classList.toggle('dark')
              const isDark = document.documentElement.classList.contains('dark')
              localStorage.setItem('dark-mode', isDark.toString())
            }}
            className="showcase-dark-mode-toggle"
            title="Alternar modo escuro"
          >
            <Moon aria-hidden="true" size={17} className="hidden dark:inline"/>
            <Sun aria-hidden="true" size={17} className="inline hidden"/>
          </button>
        </div>
      </div>
    </header>
  )
}
