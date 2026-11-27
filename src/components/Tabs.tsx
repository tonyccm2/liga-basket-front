'use client'

import { useState, type ReactNode } from 'react'

/**
 * Pestañas de categorías (antes CategoriesList y Categorys, duplicados).
 * El contenido de cada pestaña llega ya renderizado desde el servidor.
 */
export function Tabs({ items, label }: { items: { id: string; label: string; content: ReactNode }[]; label: string }) {
  const [active, setActive] = useState(items[0]?.id)
  const current = items.find((i) => i.id === active)

  if (items.length === 0) return null

  return (
    <div>
      <div role="tablist" aria-label={label} className="flex flex-nowrap gap-1 overflow-x-auto pb-4 text-sm font-bold">
        {items.map((i) => (
          <button
            key={i.id}
            role="tab"
            type="button"
            aria-selected={i.id === active}
            onClick={() => setActive(i.id)}
            className={`whitespace-nowrap rounded-lg p-3 ${
              i.id === active ? 'bg-brand text-white' : 'text-white/60 hover:bg-brand hover:text-white'
            }`}
          >
            {i.label}
          </button>
        ))}
      </div>
      <div role="tabpanel">{current?.content}</div>
    </div>
  )
}
