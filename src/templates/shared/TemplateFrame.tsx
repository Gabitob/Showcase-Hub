import { useEffect, useState, type ReactNode } from 'react'

export type TemplateNavigationLink = {
  label: string
  href: string
}

type TemplateFrameProps = {
  brand: string
  navigation: TemplateNavigationLink[]
  children: ReactNode
}

export function TemplateFrame({ brand, navigation, children }: TemplateFrameProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    if (!mobileMenuOpen) {
      return
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [mobileMenuOpen])

  return (
    <div
      className="template-frame min-h-[700px] min-w-0"
      style={{ backgroundColor: 'var(--bg)', color: 'var(--text)' }}
    >
      <a className="template-skip-link" href="#inicio">
        Pular para o conteúdo
      </a>
      <header className="border-b px-4 py-4 @sm:px-8" style={{ borderColor: 'var(--border)' }}>
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          <a
            className="min-w-0 break-words text-sm font-bold tracking-tight @sm:text-base"
            href="#inicio"
            onClick={() => setMobileMenuOpen(false)}
          >
            {brand}
          </a>
          <nav aria-label={`${brand} - navegação`} className="hidden items-center gap-6 @2xl:flex">
            {navigation.map(({ href, label }) => (
              <a className="text-xs font-medium transition-colors hover:underline hover:underline-offset-4" href={href} key={href}>
                {label}
              </a>
            ))}
          </nav>
          <button
            aria-controls="template-mobile-menu"
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            className="flex size-11 shrink-0 items-center justify-center rounded-full @2xl:hidden"
            onClick={() => setMobileMenuOpen((isOpen) => !isOpen)}
            style={{ backgroundColor: 'var(--surface)', minHeight: 44, minWidth: 44 }}
            type="button"
          >
            <span aria-hidden="true" className="text-lg leading-none">
              {mobileMenuOpen ? '×' : '☰'}
            </span>
          </button>
        </div>
        {mobileMenuOpen && (
          <nav
            aria-label={`${brand} - navegação`}
            className="mx-auto mt-4 flex max-w-7xl flex-col gap-1 border-t pt-3 @2xl:hidden"
            id="template-mobile-menu"
            style={{ borderColor: 'var(--border)' }}
          >
            {navigation.map(({ href, label }) => (
              <a
                className="flex min-h-11 items-center py-2 text-sm"
                href={href}
                key={href}
                onClick={() => setMobileMenuOpen(false)}
              >
                {label}
              </a>
            ))}
          </nav>
        )}
      </header>
      {children}
    </div>
  )
}
