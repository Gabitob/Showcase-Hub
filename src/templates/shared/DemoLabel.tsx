import type { ReactNode } from 'react'

type DemoLabelProps = {
  children: ReactNode
}

export function DemoLabel({ children }: DemoLabelProps) {
  return (
    <span
      className="inline-flex max-w-full items-center rounded-full border px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.12em]"
      style={{
        backgroundColor: 'var(--surface)',
        borderColor: 'var(--border)',
        color: 'var(--primary)',
      }}
    >
      {children}
    </span>
  )
}
