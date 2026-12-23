import type { Metadata } from 'next'

import { Call, PageHead } from '@/components/Bits'

export const metadata: Metadata = { title: 'Echipa', description: 'Echipa de conducere Doral Steel, Bistrița.' }

const team = [
  ['Doru-Călin Ciocan', 'Manager general'],
  ['Andrei-Alexandru Ciocan', 'Manager comercial'],
  ['Corina Creți', 'Manager transport'],
  ['Alina Jigău', 'Manager financiar'],
]

export default function Page() {
  return (
    <>
      <PageHead title="Echipa" />
      <div className="wrap section-tail">
        <ul className="team">{team.map(([name, role]) => <li key={name}><strong>{name}</strong><span>{role}</span></li>)}</ul>
        <p className="after">Pentru a vorbi cu un coleg, sunați la numărul firmei.</p>
        <p className="buttons"><Call /></p>
      </div>
    </>
  )
}
