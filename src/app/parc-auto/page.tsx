import type { Metadata } from 'next'

import { photos } from '@content/photos'
import { Gap, Head, Order, Picture } from '@/components/Bits'

export const metadata: Metadata = {
  title: 'Parc auto',
  description: 'Camioane proprii de 24 de tone, cu GPS: frigorifice, mega, cu prelată, agabaritice și ADR.',
}

export default function Fleet() {
  return (
    <>
      <Head title="Parc auto" lead="Avem un parc auto propriu, modern și bine echipat, cu camioane de 24 de tone." />
      <div className="wrap strip">
        <Picture photo={photos.yard} eager />
        <Picture photo={photos.row} eager />
        <Picture photo={photos.large} eager />
        <Picture photo={photos.small} eager />
      </div>
      <section className="section wrap split">
        <h2>Ce camioane avem</h2>
        <div>
          <ul>
            <li>frigorifice</li>
            <li>mega</li>
            <li>cu prelată</li>
            <li>pentru transport agabaritic</li>
            <li>pentru mărfuri ADR</li>
          </ul>
          <p>Le folosim pentru orice fel de transport, dar mai ales pentru confecții. Sunați înainte ca să aflați ce camion este liber.</p>
          <Gap>numărul de vehicule, modelele și dimensiunile de încărcare.</Gap>
        </div>
      </section>
      <section className="section band">
        <div className="wrap split">
          <h2>Siguranța transportului</h2>
          <dl className="cargo">
            <div><dt>GPS</dt><dd>Știm în orice moment unde se află fiecare camion.</dd></div>
            <div><dt>Revizii și asigurări</dt><dd>Departamentul tehnic urmărește ca reviziile să se facă la timp și asigurările să fie valabile.</dd></div>
            <div><dt>Șoferi</dt><dd>Primesc periodic avize medicale și psihologice, verificate internațional, și au asigurare medicală.</dd></div>
          </dl>
        </div>
      </section>
      <Order />
    </>
  )
}
