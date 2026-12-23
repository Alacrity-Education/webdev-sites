import type { Metadata } from 'next'
import React from 'react'
import { Address, Missing, Out, PageHead, Photo, Tel } from '@/components/Bits'
import { phones, places } from '@/site/company'

export const metadata: Metadata = {
  title: 'ITP în Bistrița',
  description: 'Inspecție tehnică periodică pentru autoturisme și autoutilitare până la 3,5 tone, Str. Lucian Blaga nr. 17A. Telefon 0787 651 027.',
}

export default function Itp() {
  return (
    <>
      <PageHead title="ITP">
        <p>Inspecția tehnică periodică se face pe Str. Lucian Blaga, la aceeași adresă cu service-⁠ul.</p>
      </PageHead>
      <section className="wrap split first">
        <div>
          <h2>Ce vehicule verificăm</h2>
          <ul className="list">
            <li>
              autoturisme și autoutilitare până la <span className="nb">3,5 tone</span>
            </li>
            <li>motoare pe benzină, GPL și diesel</li>
            <li>autovehicule cu tracțiune 4×4 permanentă</li>
          </ul>
          <h2>Telefon și adresă</h2>
          <p>
            <Tel className="big" to={phones.itp} />
          </p>
          <Address of="service" />
          <p>
            <Out href={places.service.map}>Vedeți pe Google Maps</Out>
          </p>
          <Missing>programul stației și tariful ITP. Până atunci, întrebați la telefon.</Missing>
        </div>
        <Photo name="itp" />
      </section>
    </>
  )
}
