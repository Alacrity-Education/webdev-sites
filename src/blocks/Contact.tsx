import React from 'react'
import { A } from '@/components/Md'
import { MapFrame } from '@/components/MapFrame'
import { WeekHours } from '@/components/WeekHours'
import { getLab } from '@/data/site'
import { tel } from '@/utilities/phone'
import { Section, Source } from './Section'
import { Address, directions, Phones } from './Visit'

/** Every published number, with what it is for. */
export const PhonesBlock: React.FC<{ title?: string; text?: string[] }> = async (section) => {
  const lab = await getLab()
  return (
    <Section {...section}>
      <PhoneList />
      <Source>
        Numerele sunt cele de pe <A href={lab.official.contact}>pagina oficială de contact</A>, citită la {lab.checked}.
      </Source>
    </Section>
  )
}

const PhoneList: React.FC = async () => {
  const lab = await getLab()
  return (
    <dl className="facts">
      <div>
        <dt>Centrul medical</dt>
        <dd className="big">
          <Phones lab={lab} />
        </dd>
      </div>
      {lab.contact.special.map((s) => (
        <div key={s.label}>
          <dt>{s.label}</dt>
          <dd>
            <a className="phone" href={tel(s.phone)}>
              {s.phone}
            </a>
          </dd>
        </div>
      ))}
      <div>
        <dt>E-mail</dt>
        <dd>
          <a href={`mailto:${lab.contact.email}`}>{lab.contact.email}</a>
        </dd>
      </div>
    </dl>
  )
}

/** Phones, address with map, hours. The form stays on the official website. */
export const Contact: React.FC<{ hoursNote: string }> = async ({ hoursNote }) => {
  const lab = await getLab()
  return (
    <>
      <Section>
        <div className="split">
          <PhoneList />
          <div className="stack" id="harta">
            <h2>Adresă</h2>
            <p>
              <Address lab={lab} />
            </p>
            <p className="actions">
              <A className="btn" href={directions(lab)}>
                Traseu
              </A>
              <MapFrame lat={lab.lat} lng={lab.lng} title={lab.name} />
            </p>
            <p>
              Pentru mesaje scrise, folosiți <A href={lab.official.form}>formularul de pe site-ul{'\u00a0'}oficial</A>.
            </p>
            <p>
              Societatea: {lab.legalName}. La aceeași adresă, pagina oficială trece și {lab.alsoListed.join(' și ')}.
            </p>
          </div>
        </div>
      </Section>
      <Section id="program" title="Program de lucru" tone="pale">
        <div className="split">
          <div>
            <WeekHours hours={lab.hours} unknown={lab.unknown} />
          </div>
          <p>{hoursNote}</p>
        </div>
        <Source>
          Date de pe paginile oficiale <A href={lab.official.contact}>Date de contact</A>, <A href={lab.official.hours}>Program de lucru</A> și{' '}
          <A href={lab.official.map}>Localizare pe hartă</A>, citite la {lab.checked}.
        </Source>
      </Section>
    </>
  )
}
