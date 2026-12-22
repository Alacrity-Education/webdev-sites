import type { Metadata } from 'next'
import React from 'react'
import { Address, Hours, MapLink, Missing, Out, PageHead, Photo, Tel } from '@/components/Bits'
import { company, pages } from '@/site/company'

export const metadata: Metadata = {
  title: 'Programare la service și ITP',
  description: 'Programări la AD Paneuro Pitești: service 0747 054 530, ITP 0740 222 240, sau prin formularul online al firmei.',
}

export default function Booking() {
  return (
    <>
      <PageHead title="Programare la service și ITP">
        <p>Cel mai simplu este să sunați. Service-⁠ul și stația ITP au numere diferite.</p>
      </PageHead>

      <section className="wrap calls">
        <div>
          <h2>Service</h2>
          <p>Reparații, revizii, diagnoză, roți, tinichigerie și vopsitorie.</p>
          <Tel className="big" to={company.service} />
        </div>
        <div>
          <h2>ITP</h2>
          <p>Inspecție tehnică periodică.</p>
          <Tel className="big" to={company.itp} />
        </div>
      </section>

      <section className="wrap split block">
        <div>
          <h2>Prin formular</h2>
          <p>Formularul este pe site-⁠ul firmei. După ce îl completați, un reprezentant al service-⁠ului vă contactează pentru confirmare.</p>
          <p>Pregătiți:</p>
          <ul className="dots">
            <li>numele, telefonul și adresa de e-⁠mail</li>
            <li>data la care vreți să veniți</li>
            <li>marca, modelul, submodelul și anul de fabricație</li>
            <li>ce lucrare cereți sau ce problemă are mașina</li>
          </ul>
          <Out className="button" href={pages.booking}>
            Formularul de programare
          </Out>
        </div>
        <Photo name="itp" />
      </section>

      <section className="tint">
        <div className="wrap two">
          <div>
            <h2>Unde veniți</h2>
            <Address />
            <MapLink />
          </div>
          <div>
            <h2>Program</h2>
            <Hours />
            <Missing>tarifele, inclusiv pentru ITP, și categoriile de vehicule acceptate la ITP.</Missing>
          </div>
        </div>
      </section>
    </>
  )
}
