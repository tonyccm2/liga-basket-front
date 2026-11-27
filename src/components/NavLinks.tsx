'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const LINKS = [
  { href: '/noticias/', label: 'Noticias' },
  { href: '/calendario/', label: 'Calendario' },
  { href: '/ligas/', label: 'Ligas' },
  { href: '/torneos/', label: 'Torneos' },
  { href: '/equipos/', label: 'Equipos' },
  { href: '/deportistas/', label: 'Deportistas' },
]

export function NavLinks() {
  const pathname = usePathname()
  return (
    <nav aria-label="Principal">
      <ul className="flex flex-wrap gap-6">
        {LINKS.map((l) => {
          const active = pathname.startsWith(l.href.replace(/\/$/, ''))
          return (
            <li key={l.href}>
              <Link
                href={l.href}
                aria-current={active ? 'page' : undefined}
                className={`font-medium transition hover:opacity-100 ${active ? 'text-brand opacity-100' : 'opacity-75'}`}
              >
                {l.label}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
