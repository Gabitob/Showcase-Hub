import { useState, type ReactNode } from 'react'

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

  return (
    <div
      className="min-h-[700px] min-w-0"
      style={{ backgroundColor: 'var(--bg)', color: 'var(--text)' }}
    >
      <header className="border-b px-4 py-4 @sm:px-8" style={{ borderColor: 'var(--border)' }}>
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          <a className="min-w-0 break-words text-sm font-bold tracking-tight @sm:text-base" href="#inicio">
            {brand}
          </a>
          <nav aria-label={`${brand} - navegação`} className="hidden items-center gap-6 @2xl:flex">
            {navigation.map(({ href, label }) => (
              <a className="text-xs opacity-75 transition hover:opacity-100" href={href} key={href}>
                {label}
              </a>
            ))}
          </nav>
          <button
            aria-controls="template-mobile-menu"
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            className="flex size-9 shrink-0 items-center justify-center rounded-full @2xl:hidden"
            onClick={() => setMobileMenuOpen((isOpen) => !isOpen)}
            style={{ backgroundColor: 'var(--surface)' }}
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
            className="mx-auto mt-4 flex max-w-7xl flex-col gap-3 border-t pt-4 @2xl:hidden"
            id="template-mobile-menu"
            style={{ borderColor: 'var(--border)' }}
          >
            {navigation.map(({ href, label }) => (
              <a
                className="py-1 text-sm opacity-80"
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
