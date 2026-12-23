import React from 'react'
import { Out, PageHead, Tel } from '@/components/Bits'
import { company } from '@/site/company'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta('Parteneri', 'Partenerii Auto-Dom Luduș pentru asigurări și colaboratorii: AD Garage, Autototal, Augsburg International, Materom și alții.')

const insurers = [
  ['Allianz-Țiriac', 'https://www.allianztiriac.ro/'],
  ['Groupama', 'https://www.groupama.ro/'],
  ['Uniqa', 'https://www.uniqa.ro/'],
  ['Asirom', 'https://asirom.ro/'],
  ['Avus', 'https://www.avus-group.com/'],
]
const suppliers = [
  ['AD Garage', 'https://adgarage.ro/'],
  ['AD Autototal', 'https://www.autototal.ro/'],
  ['Augsburg International', 'https://www.augsburg.ro/'],
  ['Materom', 'https://www.materom.ro/'],
  ['Bardi Auto', 'https://www.bardiauto.ro/'],
  ['Unix', 'https://www.unixauto.ro/'],
  ['Elit', 'https://www.elit.ro/'],
  ['NCD Blue', ''],
]
const List = ({ of }: { of: string[][] }) => (
  <ul className="names">
    {of.map(([name, href]) => (
      <li key={name}>{href ? <Out href={href}>{name}</Out> : name}</li>
    ))}
  </ul>
)

export default function Partners() {
  return (
    <>
      <PageHead title="Parteneri" />
      <div className="wrap two block">
        <section>
          <h2>Asigurări</h2>
          <List of={insurers} />
          <p>
            Pentru o reparație prin asigurare, întrebați întâi la service: <Tel to={company.service} />.
          </p>
        </section>
        <section>
          <h2>Colaboratori</h2>
          <List of={suppliers} />
        </section>
      </div>
    </>
  )
}
