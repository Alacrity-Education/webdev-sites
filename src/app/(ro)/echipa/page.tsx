import React from 'react'
import { pageMeta } from '@/site/meta'
import { OFFICIAL } from '@/site/nav'
import { Docs, PageHead, Section } from '@/site/parts'
import { STAFF } from '@/site/people'

export const metadata = pageMeta('/echipa', 'Echipa', 'Echipa Teatrului de Păpuși „Prichindel” Alba Iulia, pe compartimente.')

export default function Team() {
  return (
    <>
      <PageHead title="Echipa">
        <p>
          Oamenii din culise. Pentru cei de pe scenă, vezi <a href="/actori">actorii</a>.
        </p>
      </PageHead>
      <Section>
        <div className="staff">
          {STAFF.map(([group, people]) => (
            <section key={group}>
              <h2>{group}</h2>
              <ul>
                {people.map(([name, role]) => (
                  <li key={name}>
                    <strong>{name}</strong>, {role}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </Section>
      <Section title="Documente" tint>
        <Docs
          items={[
            { label: 'Declarații de avere și interese', href: `${OFFICIAL}echipa/` },
            { label: 'Organigrama', href: `${OFFICIAL}organigrama/` },
            { label: 'Transparența veniturilor', href: `${OFFICIAL}transparenta-veniturilor/` },
          ]}
        />
      </Section>
    </>
  )
}
