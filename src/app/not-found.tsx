import type { Metadata } from 'next'

import { company, menu } from '@/data'

export const metadata: Metadata = {
  title: `Pagina nu există | ${company.name}`,
  description: 'Adresa nu duce la nicio pagină. Alegeți una din listă sau sunați-ne.',
}

export default function NotFound() {
  return (
    <>
      <div className="head"><div className="wrap"><h1>Pagina nu există</h1><p className="lead">Alegeți una dintre paginile de mai jos.</p></div></div>
      <section className="section">
        <ul className="wrap plain">
          {[{ label: 'Prima pagină', href: '/' }, ...menu.items, menu.cta].map((l) => <li key={l.label}><a href={l.href}>{l.label}</a></li>)}
        </ul>
      </section>
    </>
  )
}
