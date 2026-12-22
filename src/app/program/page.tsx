import React from 'react'
import { getProgramme } from '@/site/content'
import { pageMeta } from '@/site/meta'
import { OFFICIAL, READ } from '@/site/nav'
import { Ext, PageHead, Section } from '@/site/parts'
import { Month, Upcoming } from '@/site/Programme'

export const metadata = pageMeta(
  '/program',
  'Program',
  'Programul Teatrului „Tudor Vianu” din Giurgiu: date, ore, săli, premiere și spectacole epuizate.',
)

const MONTHS = [
  ['2026-12', 'Decembrie 2026', 'decembrie-2026'],
  ['2026-11', 'Noiembrie 2026', 'noiembrie-2026'],
  ['2026-10', 'Octombrie 2026', 'octombrie-2026'],
  ['2026-09', 'Septembrie 2026', 'septembrie-2026'],
] as const

export default async function Page() {
  const items = (await getProgramme()).filter((i) => i.date >= '2026-09-01')
  return (
    <>
      <PageHead title="Program">
        <p>Datele publicate de teatru, cu ora, sala și spectacolele epuizate. Citite la {READ}.</p>
        <p className="jump">
          {MONTHS.map(([, label, id]) => (
            <a key={id} href={`#${id}`}>
              {label}
            </a>
          ))}
          <a href="/spectacole#deplasare">Spectacole în deplasare</a>
        </p>
      </PageHead>
      <Section title="Evenimente viitoare">
        <Upcoming items={items} />
      </Section>
      {MONTHS.map(([ym, label, id], n) => (
        <Section key={id} id={id} title={label} tint={n % 2 === 0}>
          {n === 0 && (
            <p>„Epuizat” înseamnă că pe afișul lunii spectacolul este marcat „Sold out”. „Anulat” înseamnă că așa este marcat în calendarul de evenimente al teatrului.</p>
          )}
          <Month items={items.filter((i) => i.date.startsWith(ym))} />
        </Section>
      ))}
      <Section title="De unde vin datele">
        <p>
          Decembrie: afișul lunii de pe prima pagină a teatrului. Septembrie–noiembrie: calendarul de evenimente și paginile
          spectacolelor, unde sala nu este trecută. Sunt date anunțate; teatrul poate modifica programul.
        </p>
        <p className="more">
          <Ext href={`${OFFICIAL}/evenimente-viitoare`}>Evenimente viitoare, pe site-{'\u2060'}ul oficial</Ext>
          <Ext href={`${OFFICIAL}/arhiva`}>Arhiva programelor</Ext>
        </p>
      </Section>
    </>
  )
}
