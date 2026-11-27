'use client'

import Link from 'next/link'
import { useMemo, useState } from 'react'
import { Avatar } from './Avatar'

type Cell = string | number | null | undefined
export type Row = Record<string, Cell>

export interface Column {
  key: string
  header: string
  align?: 'left' | 'right' | 'center'
}

/**
 * Tabla genérica con columnas explícitas (ya no depende del orden de Object.entries).
 * La columna `titleKey` se pinta con avatar + enlace a `${basePath}/${slug}/`.
 * Todas las props son serializables, así que se puede usar desde Server Components.
 */
export function DataTable({
  rows,
  columns,
  basePath,
  titleKey = 'name',
  slugKey = 'slug',
  imageKey,
  searchable = true,
  searchPlaceholder = 'Buscar',
  emptyText = 'No hay registros.',
}: {
  rows: Row[]
  columns: Column[]
  basePath: string
  titleKey?: string
  slugKey?: string
  imageKey?: string
  searchable?: boolean
  searchPlaceholder?: string
  emptyText?: string
}) {
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return rows
    return rows.filter((r) => columns.some((c) => String(r[c.key] ?? '').toLowerCase().includes(q)))
  }, [rows, columns, query])

  const alignClass = (a?: Column['align']) => (a === 'right' ? 'text-right' : a === 'center' ? 'text-center' : 'text-left')

  return (
    <div>
      {searchable && (
        <div className="relative mb-4 max-w-80">
          <svg className="pointer-events-none absolute inset-y-0 start-3 my-auto h-4 w-4 text-gray-400" aria-hidden="true" fill="none" viewBox="0 0 20 20">
            <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z" />
          </svg>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label={searchPlaceholder}
            placeholder={searchPlaceholder}
            className="w-full rounded-lg border border-gray-200 bg-surface-2 p-2 ps-10 text-sm text-white placeholder-gray-300"
          />
        </div>
      )}
      <div className="relative overflow-x-auto rounded-lg">
        <table className="w-full text-left text-gray-200">
          <thead className="bg-surface-2 text-sm uppercase">
            <tr>
              {columns.map((c) => (
                <th key={c.key} scope="col" className={`px-4 py-3 ${alignClass(c.align)}`}>
                  {c.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="text-sm">
            {filtered.map((r, i) => (
              <tr key={String(r[slugKey] ?? i)} className="border-b border-surface-2 hover:bg-surface-2">
                {columns.map((c) => (
                  <td key={c.key} className={`px-4 py-3 ${alignClass(c.align)}`}>
                    {c.key === titleKey ? (
                      <Link href={`${basePath}/${r[slugKey]}/`} className="flex items-center gap-3 font-medium hover:text-brand">
                        <Avatar name={String(r[titleKey])} imageKey={imageKey ? (r[imageKey] as string | undefined) : undefined} />
                        <span>{r[titleKey]}</span>
                      </Link>
                    ) : (
                      (r[c.key] ?? '—')
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && <p className="py-6 text-center text-sm text-white/60">{query ? 'Sin resultados para la búsqueda.' : emptyText}</p>}
      </div>
    </div>
  )
}
