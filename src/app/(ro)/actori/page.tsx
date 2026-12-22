import React from 'react'
import { ACTORS } from '@/site/people'
import { getPhoto } from '@/site/content'
import { pageMeta } from '@/site/meta'
import { OFFICIAL } from '@/site/nav'
import { Ext, PageHead, Section } from '@/site/parts'
import { Pic } from '@/site/Pic'

export const metadata = pageMeta('/actori', 'Actori', 'Actorii Teatrului de Păpuși „Prichindel” Alba Iulia.')

export default async function Actors() {
  const people = await Promise.all(ACTORS.map(async (a) => ({ ...a, photo: await getPhoto(a.photo) })))
  return (
    <>
      <PageHead title="Actori">
        <p>Ei dau viață păpușilor.</p>
      </PageHead>
      <Section>
        <ul className="people">
          {people.map((p) => (
            <li key={p.name}>
              <Pic photo={p.photo} sizes="(min-width: 1024px) 220px, 50vw" alt={`Portret: ${p.name}`} />
              <h2>{p.name}</h2>
              <p>{p.role}</p>
            </li>
          ))}
        </ul>
        <p className="more">
          <Ext href={`${OFFICIAL}actori/`}>Studii, roluri și premii pe site-{'\u2060'}ul teatrului</Ext>
        </p>
      </Section>
    </>
  )
}
