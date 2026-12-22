import type { Metadata } from 'next'

import { Head } from '@/components/Bits'

export const metadata: Metadata = { title: 'Pagina nu există', description: 'Pagina căutată nu există pe acest site.' }

export default function NotFound() {
  return (
    <Head title="Pagina nu există" lead="Adresa este greșită sau pagina a fost mutată.">
      <p className="buttons"><a className="btn" href="/transport-local">Orarul autobuzelor</a> <a className="btn btn-line" href="/#contact">Contact</a></p>
    </Head>
  )
}
