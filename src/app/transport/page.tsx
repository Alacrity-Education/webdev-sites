import type { Metadata } from 'next'

import { COUNTRIES } from '@content/company'
import { AdrPlate, Gap, Mail, PageHead } from '@/components/Bits'

export const metadata: Metadata = {
  title: 'Transport',
  description: 'Transport internațional de mărfuri generale și transport ADR specializat. Țări: România, Slovacia, Austria și Cehia.',
}

const ORDER = ['ro', 'sk', 'at', 'cz']

export default function Transport() {
  return (
    <>
      <PageHead title="Transport de mărfuri" lead="Transport internațional de mărfuri generale și transport ADR specializat." />

      <section className="wrap section-tail">
        <h2>Țări</h2>
        <ul className="countries">
          {ORDER.map((id) => COUNTRIES.find((c) => c.id === id)!).map((c) => (
            <li key={c.id}>
              <svg viewBox={c.box} preserveAspectRatio="xMinYMax meet" aria-hidden="true"><use href={`/brand/tari.svg#${c.id}`} /></svg>
              {c.name}
            </li>
          ))}
        </ul>
      </section>

      <section className="band">
        <div className="wrap section">
          <h2>Servicii</h2>
          <dl className="facts">
            <div>
              <dt>Mărfuri generale</dt>
              <dd>
                <p>Transport internațional de mărfuri generale.</p>
                <p><Gap>Tipuri de vehicule și capacități</Gap></p>
              </dd>
            </div>
            <div>
              <dt>Mărfuri periculoase <AdrPlate /></dt>
              <dd>
                <p>Transport ADR specializat. ADR este acordul european privind transportul rutier internațional al mărfurilor periculoase.</p>
                <p><Gap>Clase ADR transportate</Gap></p>
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="wrap section ask">
        <div>
          <h2>Cereți o ofertă</h2>
          <p>Pentru marfă ADR, treceți în cerere numărul ONU și clasa de pericol.</p>
        </div>
        <div>
          <p className="big"><Mail /></p>
          <p className="more"><a href="/contact#oferta">Ce să cuprindă cererea de ofertă</a></p>
        </div>
      </section>
    </>
  )
}
