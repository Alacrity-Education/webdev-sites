import type { Metadata } from 'next'
import React from 'react'
import { PageHead, Photo } from '@/components/Bits'
import { company } from '@/site/company'
import type { PhotoName } from '@/site/photos'

export const metadata: Metadata = {
  title: 'Galerie foto',
  description: 'Fotografii din atelierul Automobile Viena din Gilău: hala, camioane în reparație și clădirea.',
}
const inside: PhotoName[] = ['cap-tractor', 'cabina-rabatata', 'reparatie-cabina', 'hala-semiremorca', 'hala-canal', 'cabina-rabatata-2', 'stivuitor', 'autoutilitara', 'fata-deschisa']
const outside: PhotoName[] = ['atelier-fata', 'atelier-lateral', 'atelier-langa-autostrada', 'indicator-a3']
const Grid = ({ names }: { names: PhotoName[] }) => (
  <ul className="grid">
    {names.map((n) => (
      <li key={n}>
        <Photo name={n} sizes="(min-width: 1000px) 400px, (min-width: 600px) 50vw, 100vw" />
      </li>
    ))}
  </ul>
)

export default function Gallery() {
  return (
    <>
      <PageHead title="Galerie foto">
        <p>Fotografiile sunt ale firmei, din mai 2012.</p>
      </PageHead>
      <section className="wrap block">
        <h2>În atelier</h2>
        <Grid names={inside} />
      </section>
      <section className="wrap block">
        <h2>Clădirea și drumul</h2>
        <Grid names={outside} />
        <p className="source">
          Pe clădire apare alt număr de tractări decât cel de pe site-ul firmei. Pentru tractări, folosiți numărul de pe site:{' '}
          <a className="nb" href={company.towing.href}>{company.towing.show}</a>.
        </p>
      </section>
    </>
  )
}
