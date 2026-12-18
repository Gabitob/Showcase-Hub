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

  // Dark mode state synchronized with documentElement class
  const [isDarkMode, setIsDarkMode] = useState(() =>
    document.documentElement.classList.contains('dark')
  )

  const handleDarkModeToggle = () => {
    const nextIsDarkMode = !isDarkMode
    document.documentElement.classList.toggle('dark', nextIsDarkMode)
    setIsDarkMode(nextIsDarkMode)

    try {
      localStorage.setItem('dark-mode', nextIsDarkMode.toString())
    } catch {
      // localStorage may be unavailable (e.g., private browsing mode)
    }
  }

  // Sync dark mode state when the class changes via MutationObserver
  useEffect(() => {
    const observer = new MutationObserver((mutations) => {
      if (mutations.some((m) => m.target.isSameNode(document.documentElement))) {
        setIsDarkMode(document.documentElement.classList.contains('dark'))
      }
    })

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    })

    return () => observer.disconnect()
  }, [])

  // Build theme styles applying dark mode variants when available
  const themeStyles: CSSProperties & Record<string, string> = {
    '--primary':
      isDarkMode && 'primaryDark' in activeTheme && activeTheme.primaryDark
        ? activeTheme.primaryDark
        : activeTheme.primary,
    '--secondary':
      isDarkMode && 'secondaryDark' in activeTheme && activeTheme.secondaryDark
        ? activeTheme.secondaryDark
        : activeTheme.secondary,
    '--bg':
      isDarkMode && 'bgDark' in activeTheme && activeTheme.bgDark
        ? activeTheme.bgDark
        : activeTheme.bg,
    '--surface':
      isDarkMode && 'surfaceDark' in activeTheme && activeTheme.surfaceDark
        ? activeTheme.surfaceDark
        : activeTheme.surface,
    '--text':
      isDarkMode && 'textDark' in activeTheme && activeTheme.textDark
        ? activeTheme.textDark
        : activeTheme.text,
    '--border':
      isDarkMode && 'borderDark' in activeTheme && activeTheme.borderDark
        ? activeTheme.borderDark
        : activeTheme.border,
    '--on-primary':
      isDarkMode && 'onPrimaryDark' in activeTheme && activeTheme.onPrimaryDark
        ? activeTheme.onPrimaryDark
        : activeTheme.onPrimary,
    '--on-secondary':
      isDarkMode && 'onSecondaryDark' in activeTheme && activeTheme.onSecondaryDark
        ? activeTheme.onSecondaryDark
        : activeTheme.onSecondary,
    ...(activeTheme.accent ? {
      '--accent':
        isDarkMode && 'accentDark' in activeTheme && activeTheme.accentDark
          ? activeTheme.accentDark
          : activeTheme.accent,
    } : {}),
    ...(activeTheme.onAccent ? {
      '--on-accent':
        isDarkMode && 'onAccentDark' in activeTheme && activeTheme.onAccentDark
          ? activeTheme.onAccentDark
          : activeTheme.onAccent,
    } : {}),
    ...(activeTheme.gradient ? {
      '--theme-gradient':
        isDarkMode && 'gradientDark' in activeTheme && activeTheme.gradientDark
          ? activeTheme.gradientDark
          : activeTheme.gradient,
    } : {}),
  }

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
        isDarkMode={isDarkMode}
        onDarkModeToggle={handleDarkModeToggle}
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