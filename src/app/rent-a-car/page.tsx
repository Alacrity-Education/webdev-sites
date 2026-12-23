import type { Metadata } from 'next'

import { cars } from '@content/photos'
import { CallButton, Confirm, Gap, Mail, PageHead, Picture } from '@/components/Bits'

export const metadata: Metadata = {
  title: 'Rent a car',
  description: 'Închirieri auto Kargo Express: Dacia Logan, Ford Tourneo Connect, Mercedes A Class, Opel Astra și Skoda Octavia. Ridicare de la sediul firmei sau livrare la sediul clientului.',
}

export default function RentACar() {
  return (
    <>
      <PageHead title="Rent a car" lead="Închiriați autoturismul potrivit pentru afacerea sau evenimentul dumneavoastră." />
      <section className="wrap section">
        <h2>Autoturisme</h2>
        <Confirm>Modelele sunt cele din 2011.</Confirm>
        <ul className="cars">
          {cars.map((c) => (
            <li key={c.name}>
              <Picture photo={c.photo} />
              <h3>{c.name}</h3>
              <ul>{c.features.map((f) => <li key={f}>{f}</li>)}</ul>
            </li>
          ))}
          <li><Gap>Tarifele, garanția și condițiile de închiriere.</Gap></li>
        </ul>
      </section>
      <div className="band">
        <div className="wrap section offices">
          <section>
            <h2>Unde primiți mașina</h2>
            <ul>
              <li>La sediul firmei, cu ridicare imediată</li>
              <li>La sediul dumneavoastră, după comunicarea adresei</li>
              <li>Pick-up de la aeroporturi interne sau internaționale</li>
            </ul>
          </section>
          <section>
            <h2>Cum rezervați</h2>
            <p>Sunați sau scrieți la <Mail subject="Rent a car" />. Spuneți modelul dorit, data, numele, compania și un număr de telefon.</p>
            <p className="buttons"><CallButton /></p>
          </section>
        </div>
      </div>
    </>
  )
}
