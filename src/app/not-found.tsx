import type { Metadata } from 'next'

import { Head } from '@/components/Bits'

export const metadata: Metadata = { title: 'Pagina nu există', description: 'Pagina căutată nu există pe acest site.' }

export default function NotFound() {
  return (
    <>
      <Head title="Pagina nu există"><p>Adresa este greșită sau pagina a fost mutată.</p></Head>
      <p className="wrap section buttons"><a className="btn" href="/">Pagina principală</a> <a className="btn btn-line" href="/contact">Contact</a></p>
    </>
  )
}
