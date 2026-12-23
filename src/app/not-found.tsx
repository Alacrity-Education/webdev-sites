import type { Metadata } from 'next'
import { RenderPage } from '@/components/RenderPage'

const title = 'Pagina nu a fost găsită | Hermes Contact Baia Mare'
const lead = 'Adresa nu există sau a fost schimbată.'
export const metadata: Metadata = { title, description: lead }

export default function NotFound() {
  const actions = [
    { label: 'Pagina de început', href: '/' },
    { label: 'Contact', href: '/contact' },
  ]
  return (
    <RenderPage
      page={{ id: 0, slug: '404', title, hero: { title: 'Pagina nu a fost găsită', lead, actions }, layout: [], meta: { description: lead } }}
    />
  )
}
