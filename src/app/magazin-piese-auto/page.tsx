import React from 'react'
import { Address, Hours, Missing, PageHead, Tel } from '@/components/Bits'
import { company } from '@/site/company'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  'Magazin piese auto',
  'Piese și accesorii auto, anvelope, acumulatori, uleiuri și aditivi la Klass Auto-Moto, Bacău. Telefon 0742 180 355.',
)

export default function Shop() {
  return (
    <>
      <PageHead title="Magazin piese auto">
        <ul className="goods">
          <li>Piese și accesorii auto</li>
          <li>Anvelope</li>
          <li>Acumulatori auto</li>
          <li>Uleiuri și aditivi</li>
        </ul>
      </PageHead>
      <section className="wrap two block">
        <div>
          <h2>Cum aflați prețul</h2>
          <p>
            Sunați sau scrieți la <a href={`mailto:${company.email}`}>{company.email}</a>. Avem contracte cu furnizorii de
            piese auto, anvelope și cosmetice auto din Bacău.
          </p>
          <Tel className="button">Sunați: </Tel>
          <Missing>mărcile de piese, anvelope și uleiuri vândute.</Missing>
        </div>
        <div>
          <h2>Unde și când</h2>
          <Address />
          <Hours />
          <p>
            Pentru montaj, vedeți <a href="/service-rapid">service rapid</a> și{' '}
            <a href="/service-auto">service auto</a>.
          </p>
        </div>
      </section>
    </>
  )
}
