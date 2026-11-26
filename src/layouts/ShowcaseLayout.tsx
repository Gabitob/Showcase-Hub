import { useState, type CSSProperties, type ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { themes, type TemplateConfig, type ThemePalette } from '../config/templates'
import { ShowcaseToolbar, type ViewportMode } from '../features/toolbar/ShowcaseToolbar'

type ShowcaseLayoutProps = {
  template: TemplateConfig
  children: ReactNode
}

function getThemeById(themeId: string): ThemePalette {
  const theme = themes.find((item) => item.id === themeId)

  if (!theme) {
    throw new Error(`Unknown theme palette: ${themeId}`)
  }

  return theme
}

export function ShowcaseLayout({ template, children }: ShowcaseLayoutProps) {
  const navigate = useNavigate()
  const [themeSelection, setThemeSelection] = useState(() => ({
    templateSlug: template.slug,
    themeId: template.defaultThemeId,
  }))
  const [viewport, setViewport] = useState<ViewportMode>('desktop')
  const activeTheme = getThemeById(
    themeSelection.templateSlug === template.slug
      ? themeSelection.themeId
      : template.defaultThemeId,
  )

  const themeStyles = {
    '--primary': activeTheme.primary,
    '--secondary': activeTheme.secondary,
    '--bg': activeTheme.bg,
    '--surface': activeTheme.surface,
    '--text': activeTheme.text,
    '--border': activeTheme.border,
    '--on-primary': activeTheme.onPrimary,
    '--on-secondary': activeTheme.onSecondary,
  } as CSSProperties & Record<string, string>

  const maxWidth = {
    desktop: '100%',
    tablet: '768px',
    mobile: '375px',
  }[viewport]

  return (
    <div className="min-h-screen bg-slate-100">
      <ShowcaseToolbar
        activeTemplate={template}
        activeTheme={activeTheme}
        onModelChange={(slug) => navigate(`/modelos/${slug}`)}
        onThemeChange={(themeId) =>
          setThemeSelection({ templateSlug: template.slug, themeId })
        }
        onViewportChange={setViewport}
        viewport={viewport}
      />
      <main className="min-h-[calc(100vh-118px)] px-0 py-5 sm:px-5 sm:py-8">
        <div
          className={`@container mx-auto min-w-0 transition-[max-width] duration-300 ${
            viewport === 'desktop'
              ? ''
              : 'rounded-2xl border border-slate-200 shadow-2xl shadow-slate-900/10'
          }`}
          id="template-viewport"
          style={{
            ...themeStyles,
            maxWidth,
            width: '100%',
          }}
        >
          {children}
        </div>
      </main>
    </div>
  )
}
