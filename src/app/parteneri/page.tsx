import type { Metadata } from 'next'

import { partners } from '@content/partners'
import { Head } from '@/components/Bits'

export const metadata: Metadata = {
  title: 'Parteneri',
  description: 'Lista partenerilor GRIGMAN Spedition, publicată în 2012.',
}

export default function Page() {
  return (
    <>
      <Head title="Parteneri"><p>Lista publicată în 2012.</p></Head>
      <ul className="wrap section partners">
        {partners.map((p) => (
          <li key={p.id}>
            <span><img src={`/images/parteneri/${p.id}.webp`} width={p.width} height={p.height} alt="" loading="lazy" /></span>
            {p.name}
          </li>
        ))}
      </ul>
    </>
  )
}
