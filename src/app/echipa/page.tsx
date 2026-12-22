import React from 'react'
import { getPhoto } from '@/site/content'
import { pageMeta } from '@/site/meta'
import { PageHead, Section } from '@/site/parts'
import { Pic } from '@/site/Pic'

export const metadata = pageMeta(
  '/echipa',
  'Echipa',
  'Actorii, păpușarii și echipa tehnică și administrativă a Teatrului „Vasilache” din Botoșani.',
)

const PUPPETS = 'actor mânuitor păpuși'
const ACTORS: [number, string, string][] = [
  [51, 'Marius Rusu', 'actor'],
  [52, 'Florin Iftode', PUPPETS],
  [53, 'Anamaria Chelaru', PUPPETS],
  [54, 'Alin Gheorghiu', PUPPETS],
  [55, 'Andrei Iurescu', PUPPETS],
  [56, 'Cosmin Tanasă', PUPPETS],
  [57, 'Adelina Cojocariu', PUPPETS],
  [58, 'Pavel Petrași', PUPPETS],
  [59, 'Renata Voloșcu', PUPPETS],
  [60, 'Andrei Bordianu', 'actor'],
  [61, 'Ana-Maria Apetrei', 'actriță'],
  [62, 'Oana-Marilena Asofiei', PUPPETS],
  [65, 'Mihaela Ștempel', PUPPETS],
  [63, 'Aurica Dobrescu', 'actriță (colaborator)'],
  [64, 'Ibica Leonte', 'actriță (colaborator)'],
]
const STAFF: [string, [string, string][]][] = [
  [
    'Administrație',
    [
      ['Nicoleta Macsim', 'contabil-șef'],
      ['Daniela Rădulescu', 'șef serviciu tehnic, administrativ, resurse umane'],
      ['Mariana Bucataru', 'secretar PR'],
      ['Valentin Mintianschi', 'impresar artistic'],
    ],
  ],
  [
    'Scenă și atelier',
    [
      ['Virgil Corodeanu', 'maestru lumini sunet'],
      ['Valentin-Ionuț Balan', 'maestru lumini sunet'],
      ['Aurel Achiței', 'recuziter'],
      ['Cristian Fluerariu', 'recuziter'],
      ['Dan Strătianu', 'recuziter'],
      ['Maricel Urieșu', 'croitor'],
      ['Eduard Șröder', 'lăcătuș montator'],
      ['Alina Mirabela Tcaciuc', 'plasator sală'],
      ['Ioan Gheorghe Andronic', 'conducător auto'],
    ],
  ],
]

const Person = async ({ id, name, role }: { id: number; name: string; role: string }) => (
  <li className="person">
    <Pic photo={await getPhoto(id)} sizes="(min-width: 1024px) 220px, 45vw" />
    <h3>{name}</h3>
    <p>{role}</p>
  </li>
)

export default function Team() {
  return (
    <>
      <PageHead title="Echipa">
        <p>Oamenii care dau viață păpușilor și cei care fac spectacolul posibil.</p>
      </PageHead>
      <Section title="Conducerea">
        <ul className="people">
          <Person id={50} name="Marius-Petru Rogojinschi" role="manager" />
        </ul>
      </Section>
      <Section title="Actorii" tint>
        <ul className="people">
          {ACTORS.map(([id, name, role]) => (
            <Person key={id} id={id} name={name} role={role} />
          ))}
        </ul>
      </Section>
      <Section>
        <div className="two">
          {STAFF.map(([title, people]) => (
            <div key={title}>
              <h2>{title}</h2>
              <dl className="credits">
                {people.map(([name, role]) => (
                  <div key={name}>
                    <dt>{name}</dt>
                    <dd>{role}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      </Section>
    </>
  )
}
