import React from 'react'
import { PageHead, Pic } from '@/site/components/ui'
import { photo, team } from '@/site/content'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta('/echipa-noastra', 'Echipa noastră', 'Oamenii care fac lucrurile să se întâmple la ACDB.')

export default async function Page() {
  return (
    <>
      <PageHead lead="Cine sunt oamenii care fac lucrurile să se întâmple." title="Echipa noastră" />
      <section className="band">
        <div className="wrap">
          <ul className="people">
            {(await team()).map((m) => (
              <li key={m.name}>
                <strong>{m.name}</strong>
                <span>{m.role}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="band tint">
        <div className="wrap split">
          <Pic className="shot" photo={await photo(45)} />
          <div>
            <h2>Voluntarii ACDB</h2>
            <p>
              Unde sunt mulți, puterea crește. Dacă ești pasionat de natură sau urmezi studii în domeniul mediului sau al
              conservării naturii și vrei să capeți experiență, aplică pentru a fi voluntar ACDB.
            </p>
            <p className="actions">
              <a className="btn" href="/sustine#voluntariat">
                Cum devii voluntar
              </a>
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
