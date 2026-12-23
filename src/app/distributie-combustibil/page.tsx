import type { Metadata } from 'next'

import { depts } from '@content/company'
import { photos } from '@content/photos'
import { Gap, Head, Picture, Reach } from '@/components/Bits'

export const metadata: Metadata = {
  title: 'Distribuție combustibil',
  description: 'Labirint Com livrează carburanți auto en-gros cu cisterne proprii și are o stație mobilă în Frătăuți, județul Suceava.',
}

export default function Page() {
  return (
    <>
      <Head title="Distribuție combustibil" lead="Livrăm carburanți auto en-gros, cu cisternele noastre." aside={<Reach dept={depts.office} />} />
      <div className="wrap section two">
        <div className="prose">
          <h2>Livrare en-gros</h2>
          <p>Cisternele au rezervoare mari și respectă normele europene de siguranță și de poluare. Comanda ajunge la destinație rapid, economic și sigur.</p>
          <h2>Stația mobilă</h2>
          <p>Avem și o stație mobilă de distribuție a carburanților în Frătăuți, județul Suceava.</p>
          <p>Confirmați la telefon dacă serviciul mai funcționează, prețul zilei și cantitatea minimă.</p>
          <Gap>numărul pentru comenzi, adresa exactă și programul stației mobile.</Gap>
        </div>
        <div className="own-size"><Picture photo={photos.fuel} /></div>
      </div>
    </>
  )
}
