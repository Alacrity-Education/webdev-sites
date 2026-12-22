import React from 'react'
import { getPhoto } from '@/site/content'
import { pageMeta } from '@/site/meta'
import { PageHead, Section } from '@/site/parts'
import { ACTORS } from '@/site/people'
import { Pic } from '@/site/Pic'

export const metadata = pageMeta('/en/team', 'Team', 'The actors of “Prichindel” Puppet Theatre Alba Iulia.', 'en')

export default async function Team() {
  const people = await Promise.all(ACTORS.map(async (a) => ({ ...a, photo: await getPhoto(a.photo) })))
  return (
    <>
      <PageHead title="Team">
        <p>The actors who bring the puppets to life.</p>
      </PageHead>
      <Section>
        <ul className="people">
          {people.map((p) => (
            <li key={p.name}>
              <Pic photo={p.photo} sizes="(min-width: 1024px) 220px, 50vw" alt={`Portrait: ${p.name}`} />
              <h2>{p.name}</h2>
              <p>{p.roleEn}</p>
            </li>
          ))}
        </ul>
      </Section>
    </>
  )
}
