import type { ReactNode } from 'react'

/** Tarjeta oscura centrada (la misma de stats-user) */
export function Container({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <section className="m-4">
      <div className={`mx-auto mt-4 w-full max-w-3xl rounded-lg bg-surface p-6 text-white sm:p-8 ${className}`}>
        {children}
      </div>
    </section>
  )
}

export function SectionTitle({ children }: { children: ReactNode }) {
  return <h2 className="pb-4 text-xl font-bold text-brand">{children}</h2>
}

export function EmptyState({ children }: { children: ReactNode }) {
  return <p className="py-6 text-center text-sm text-white/60">{children}</p>
}
