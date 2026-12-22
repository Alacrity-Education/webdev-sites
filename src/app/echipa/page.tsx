import React from 'react'
import { pageMeta } from '@/site/meta'
import { OFFICIAL, READ } from '@/site/nav'
import { Ext, PageHead, Section } from '@/site/parts'
import { ACTORS, COLLABORATORS, DIRECTORS, STAFF, type Person } from './data'

export const metadata = pageMeta(
  '/echipa',
  'Echipa',
  'Actorii, regizorii, artiștii colaboratori și echipa administrativă și tehnică a Teatrului „Tudor Vianu” din Giurgiu.',
)

const small = (id: string, w: number) => `https://static.wixstatic.com/media/${id}/v1/fit/w_${w},h_3000,al_c,q_80/${id}`
const People = ({ items }: { items: Person[] }) => (
  <ul className="people">
    {items.map((p) => (
      <li key={p.name}>
        {p.img ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={small(p.img[0], Math.min(400, p.img[1]))}
            width={Math.min(400, p.img[1])}
            height={Math.round((Math.min(400, p.img[1]) * p.img[2]) / p.img[1])}
            alt={`Portret: ${p.name}`}
            loading="lazy"
          />
        ) : (
          <div className="no-photo" aria-hidden="true">
            {p.name
              .split(' ')
              .map((n) => n[0])
              .join('')
              .slice(0, 2)}
          </div>
        )}
        <h3>{p.name}</h3>
        <p>{p.role}</p>
        {p.page && (
          <p>
            <Ext href={OFFICIAL + p.page}>
              Biografie<span className="sr"> {p.name}</span>
            </Ext>
          </p>
        )}
      </li>
    ))}
  </ul>
)

export default function Page() {
  return (
    <>
      <PageHead title="Echipa">
        <p className="jump">
          <a href="#actori">Actori</a>
          <a href="#regizori">Regizori</a>
          <a href="#colaboratori">Artiști colaboratori</a>
          <a href="#administrativ">Echipa administrativă și tehnică</a>
        </p>
      </PageHead>
      <Section title="Actori" id="actori">
        <People items={ACTORS} />
        <p className="soft" style={{ marginTop: '1.5rem' }}>
          Pagina echipei o prezintă pe Ana Sivu-Daponte ca manager. Afișele din toamna anului 2026 scriu „Manager interimar”.
        </p>
      </Section>
      <Section title="Regizori" id="regizori" tint>
        <People items={DIRECTORS} />
      </Section>
      <Section title="Artiști colaboratori" id="colaboratori">
        <People items={COLLABORATORS} />
      </Section>
      <Section title="Echipa administrativă și tehnică" id="administrativ" tint>
        {STAFF.map(([title, rows]) => (
          <React.Fragment key={title}>
            <h3>{title}</h3>
            <dl className="credits">
              {rows.map(([name, role]) => (
                <div key={name}>
                  <dt>{role}</dt>
                  <dd>{name}</dd>
                </div>
              ))}
            </dl>
          </React.Fragment>
        ))}
        <p className="soft">
          Lista de pe site-{'\u2060'}ul oficial, citită la {READ}. Teatrul avea atunci concurs în desfășurare pentru postul de
          contabil-{'\u2060'}șef.
        </p>
      </Section>
    </>
  )
}
