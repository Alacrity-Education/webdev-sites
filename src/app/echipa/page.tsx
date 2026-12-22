import React from 'react'
import { pageMeta } from '@/site/meta'
import { UPLOADS } from '@/site/nav'
import { PageHead, Section } from '@/site/parts'
import * as team from './data'

export const metadata = pageMeta(
  '/echipa',
  'Echipa',
  'Conducerea, actorii, soliștii, orchestra, baletul și colaboratorii Teatrului „Alexandru Davila” Pitești.',
)

const People = ({ items }: { items: team.Person[] }) => (
  <ul className="people">
    {items.map(([name, role, photo]) => (
      <li key={name}>
        {photo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={photo.startsWith('/') ? photo : UPLOADS + photo}
            alt=""
            width={615}
            height={640}
            loading="lazy"
          />
        ) : (
          <span className="no-photo" aria-hidden="true">
            {name
              .split(' ')
              .map((w) => w[0])
              .filter((_, i, all) => i === 0 || i === all.length - 1)
              .join('')}
          </span>
        )}
        <h3>{name}</h3>
        {role && <p>{role}</p>}
      </li>
    ))}
  </ul>
)
const JUMP: [string, string][] = [
  ['conducerea', 'Conducerea'],
  ['drama', 'Dramă'],
  ['revista', 'Revistă'],
  ['solisti', 'Soliști'],
  ['orchestra', 'Orchestră'],
  ['balet', 'Balet'],
  ['aschiuta', 'Așchiuță'],
  ['colaboratori', 'Colaboratori'],
]

export default function Page() {
  return (
    <>
      <PageHead title="Echipa">
        <nav className="jump" aria-label="Pe această pagină">
          {JUMP.map(([id, label]) => (
            <a key={id} href={`#${id}`}>
              {label}
            </a>
          ))}
        </nav>
      </PageHead>
      <Section id="conducerea" title="Conducerea">
        <People items={team.conducerea} />
      </Section>
      <Section id="drama" title="Compartimentul Dramă „Liviu Ciulei”" tint>
        <People items={team.drama} />
      </Section>
      <Section id="revista" title="Compartimentul Revistă „Constantin Zărnescu”">
        <p className="intro">
          Soliștii, orchestra și baletul teatrului. Secția a debutat cu „Prima seară, primul cântec” de Mircea Rățescu și
          C. Zărnescu.
        </p>
        <h3 id="solisti" className="sub">
          Soliști
        </h3>
        <People items={team.solisti} />
        <h3 id="orchestra" className="sub">
          Orchestră
        </h3>
        <People items={team.orchestra} />
        <h3 id="balet" className="sub">
          Balet
        </h3>
        <People items={team.balet} />
      </Section>
      <Section id="aschiuta" title="Compartimentul Așchiuță" tint>
        <p className="intro">Actorii Secției pentru Copii și Tineret.</p>
        <People items={team.aschiuta} />
      </Section>
      <Section id="colaboratori" title="Colaboratori">
        <People items={team.colaboratori} />
      </Section>
    </>
  )
}
