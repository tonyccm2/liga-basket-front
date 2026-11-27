import Link from 'next/link'
import { Container } from '@/components/Container'

export default function NotFound() {
  return (
    <Container className="text-center">
      <p className="text-6xl font-bold text-brand">404</p>
      <h1 className="py-2 text-2xl font-bold">No encontramos esta página</h1>
      <p className="text-white/70">Puede que el enlace haya cambiado o que el registro ya no exista.</p>
      <Link href="/" className="mt-6 inline-block rounded-full bg-white/80 px-4 py-1 font-medium text-black hover:bg-white">
        Volver al inicio
      </Link>
    </Container>
  )
}
