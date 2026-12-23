import React from 'react'
import { Missing, Page } from '@/components/Bits'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  'Tarife ITP',
  'ITP la M&V Auto, Cluj-Napoca: de la 180 lei, TVA inclus. Confirmați tariful la telefon.',
)

export default function Prices() {
  return (
    <Page title="Tarife ITP">
      <p className="price">
        de la <strong>180 lei</strong>
      </p>
      <p>TVA inclus. Confirmați tariful pentru mașina dumneavoastră la telefon, când vă programați.</p>
      <h2>Revenirile</h2>
      <p>
        Revenirile sunt gratuite. Dacă mașina este respinsă, aveți dreptul ca în <span className="nb">30 de zile</span>, după
        reparații, să reveniți la aceeași stație pentru <a href="/itp-cluj#respinsa">re-{'⁠'}verificarea sistemelor reparate</a>.
        Confirmați la telefon când vă programați din nou.
      </p>
      <Missing>tariful pentru fiecare tip de vehicul, data de la care este valabil și modalitățile de plată.</Missing>
    </Page>
  )
}
