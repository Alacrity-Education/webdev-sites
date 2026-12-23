import type { Metadata } from 'next'

import { TRUCK } from '@content/photos'
import { PROMISES, TRUCKS } from '@content/transport'
import { Ask, PageHead, Picture } from '@/components/Bits'
import { Departures } from '@/components/Departures'

export const metadata: Metadata = {
  title: 'Transport național și internațional',
  description: 'Transport rutier de marfă către toate țările UE: încărcări complete, parțiale și groupage între Italia și România, camioane cu prelată, frigo și dube fagure.',
}

export default function Transport() {
  return (
    <>
      <PageHead title="Transport național și internațional" lead="Ferest SRL este o companie specializată în transportul rutier de mărfuri, orientată către toate țările UE, în special către cele din Europa de Est." />
      <section className="wrap section">
        <h2>Tipuri de încărcări</h2>
        <Departures />
      </section>
      <section className="band">
        <div className="wrap section">
          <h2>Tipuri de camioane</h2>
          <div className="split trucks">
            <dl className="facts">{TRUCKS.map((t) => <div key={t.name}><dt>{t.name}</dt><dd>{t.text}</dd></div>)}</dl>
            <Picture p={TRUCK} className="slant truck" />
          </div>
        </div>
      </section>
      <section className="wrap section split top">
        <div className="stack">
          <h2>Ce garantăm</h2>
          <p>Pentru toate destinațiile internaționale, prin personalul din birourile active:</p>
          <ul>{PROMISES.map((p) => <li key={p}>{p}</li>)}</ul>
        </div>
        <div className="stack">
          <h2>Cu cine lucrăm</h2>
          <p>Colaborăm cu numeroase companii și transportatori mici și mijlocii, atent selecționați, pentru un nivel excelent de calitate a serviciului solicitat.</p>
          <Ask />
        </div>
      </section>
    </>
  )
}
