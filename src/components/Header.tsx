import Link from 'next/link'
import { NavLinks } from './NavLinks'

export function Header() {
  return (
    <header className="flex w-full justify-center p-4 text-white">
      <div className="flex w-full max-w-4xl flex-wrap items-center justify-between gap-4">
        <Link href="/" className="text-xl font-bold opacity-85 hover:opacity-100">
          Basket Perú
        </Link>
        <NavLinks />
      </div>
    </header>
  )
}
