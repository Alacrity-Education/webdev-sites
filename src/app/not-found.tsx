import type { Metadata } from 'next'
import { Hero } from '@/components/Hero'

export const metadata: Metadata = { title: 'Página no encontrada | La Cabra', description: 'La dirección buscada no existe en este sitio.' }

export default function NotFound() {
  return (
    <Hero
      hero={{
        title: 'Página no encontrada',
        lead: 'La dirección no existe o ha cambiado. Use el menú o vaya a una de estas páginas.',
        actions: [
          { label: 'Inicio', href: '/' },
          { label: 'Revista La Cabra', href: '/revista' },
          { label: 'Contacto', href: '/contacto' },
        ],
      }}
    />
  )
}
