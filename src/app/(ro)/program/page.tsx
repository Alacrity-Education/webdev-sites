import React from 'react'
import { getProgram } from '@/site/content'
import { pageMeta } from '@/site/meta'
import { FACEBOOK, OFFICIAL, TICKETS } from '@/site/nav'
import { Ext, PageHead, Section } from '@/site/parts'
import { Past, Upcoming } from '@/site/Program'

export const metadata = pageMeta('/program', 'Program', 'Programul spectacolelor Teatrului de Păpuși „Prichindel” Alba Iulia: date, ore și locuri.')

export default async function Programme() {
  const { events, checked } = await getProgram()
  return (
    <>
      <PageHead title="Program" />
      <Section title="Urmează">
        <Upcoming events={events} checked={checked} />
        <p>
          Datele noi apar în <Ext href={`${OFFICIAL}evenimente/`}>calendarul teatrului</Ext> și pe{' '}
          <Ext href={FACEBOOK}>Facebook</Ext>. Programul poate suferi modificări.
        </p>
        <p className="buttons">
          <Ext className="btn" href={TICKETS}>
            Bilete pe Eventim
          </Ext>
          <a className="btn ghost" href="/spectacole">
            Alege un spectacol
          </a>
        </p>
      </Section>
      <Section title="Din programul de toamnă" tint>
        <p>
          Date anunțate din octombrie până în decembrie 2026. „Public organizat” înseamnă o reprezentație pentru grupuri
          de la școli și grădinițe.
        </p>
        <Past events={events} />
      </Section>
    </>
  )
}
