import { useState, useEffect, type CSSProperties, type ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { themes, type TemplateConfig, type ThemePalette } from '../config/templates'
import { ShowcaseToolbar, type ViewportMode } from '../features/toolbar/ShowcaseToolbar'
import './ShowcaseLayout.css'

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

function getDarkAdjustedColor(lightColor: string, darkColor: string, isDark: boolean): string {
  return isDark ? darkColor : lightColor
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

  // Sync dark mode state from documentElement classList
  useEffect(() => {
    const handleDarkModeChange = () => {
      setThemeSelection((prev) => ({
        ...prev,
        themeId: prev.themeId,
      }))
    }

    // Check initial state and listen for changes
    const observer = new MutationObserver(() => {
      handleDarkModeChange()
    })
    observer.observe(document.documentElement, {
      attributes: true,
      childList: true,
      subtree: true,
    })

    // Cleanup
    return () => observer.disconnect()
  }, [template.slug])

  const isDarkMode = document.documentElement.classList.contains('dark')

  const themeStyles = {
    '--primary': getDarkAdjustedColor(activeTheme.primary, '#1e40af', isDarkMode),
    '--secondary': getDarkAdjustedColor(activeTheme.secondary, '#0f172a', isDarkMode),
    '--bg': getDarkAdjustedColor(activeTheme.bg, '#0f172a', isDarkMode),
    '--surface': getDarkAdjustedColor(activeTheme.surface, '#1e293b', isDarkMode),
    '--text': getDarkAdjustedColor(activeTheme.text, '#f8fafc', isDarkMode),
    '--border': getDarkAdjustedColor(activeTheme.border, '#475569', isDarkMode),
    '--on-primary': getDarkAdjustedColor(activeTheme.onPrimary, '#ffffff', isDarkMode),
    '--on-secondary': getDarkAdjustedColor(activeTheme.onSecondary, '#ffffff', isDarkMode),
    ...(activeTheme.accent ? {
      '--accent': getDarkAdjustedColor(activeTheme.accent, '#c4b5fd', isDarkMode),
    } : {}),
    ...(activeTheme.onAccent ? {
      '--on-accent': getDarkAdjustedColor(activeTheme.onAccent, '#a78bfa', isDarkMode),
    } : {}),
    ...(activeTheme.gradient ? { '--theme-gradient': activeTheme.gradient } : {}),
  } as CSSProperties & Record<string, string>

  const maxWidth = {
    desktop: '100%',
    tablet: '768px',
    mobile: '375px',
  }[viewport]

  return (
    <div className="showcase-shell">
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
      <main className="showcase-stage">
        <div
          className={`@container showcase-viewport showcase-viewport--${viewport}`}
          id="template-viewport"
          style={{ ...themeStyles, maxWidth, width: '100%' }}
        >
          {children}
        </div>
      </main>
    </div>
  )
}