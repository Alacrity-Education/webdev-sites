import type { Metadata } from 'next'
import React from 'react'
import { PageHead, Tel } from '@/components/Bits'
import { PartsList } from '@/components/PartsList'
import { company } from '@/site/company'

export const metadata: Metadata = {
  title: 'Vânzări piese',
  description: 'Liste de piese Volvo FH 12 și Volvo FL 618, cu denumire și cod. Pentru preț și stoc, sunați la 0264 403 112.',
}
const pdf = 'https://www.automobileviena.ro/wp-content/uploads/2012/05/'

export default function Parts() {
  return (
    <>
      <PageHead title="Vânzări piese">
        <p>
          Listele de mai jos sunt cele publicate de firmă în mai 2012, pentru Volvo FH 12 și Volvo FL 618. Nu conțin prețuri.
          Pentru preț, stoc sau alte piese, sunați și spuneți codul.
        </p>
        <Tel className="button" to={company.office}>
          Atelier:{' '}
        </Tel>
      </PageHead>
      <div className="wrap block">
        <PartsList />
        <p className="source">
          În liste, „stg” înseamnă stânga și „drt” înseamnă dreapta. Documentele originale:{' '}
          <a href={`${pdf}Piese-Volvo-FH-121.pdf`}>Piese Volvo FH 12 (PDF, 72 KB)</a>,{' '}
          <a href={`${pdf}Piese-Volvo-FL-6181.pdf`}>Piese Volvo FL 618 (PDF, 62 KB)</a>.
        </p>
      </div>
    </>
  )
}
