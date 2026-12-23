import { meta } from '@/site/lang'
import { Contact } from '@/views/Contact'

export const metadata = meta('ro', 'contact', 'Contact', 'Telefoanele directe Manolo pentru transport, service și piese, magazinele din Arad și Deva, hartă și datele firmei.')

export default function Page() {
  return <Contact lang="ro" />
}
