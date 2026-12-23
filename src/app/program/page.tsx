import React from 'react'
import { getProgramme } from '@/site/content'
import { pageMeta } from '@/site/meta'
import { OFFICIAL } from '@/site/nav'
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
        <p>Date, ore, săli și spectacole epuizate.</p>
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
          <Month items={items.filter((i) => i.date.startsWith(ym))} />
        </Section>
      ))}
      <Section title="Înainte să vii">
        <p>
          Teatrul poate modifica programul. Confirmă ora și sala la rezervări,{' '}
          <a href="tel:+40760262906">0760{'\u00a0'}262{'\u00a0'}906</a>.
        </p>
        <p className="more">
          <Ext href={`${OFFICIAL}/evenimente-viitoare`}>Evenimente viitoare, pe site-{'\u2060'}ul oficial</Ext>
          <Ext href={`${OFFICIAL}/arhiva`}>Arhiva programelor</Ext>
        </p>
      </Section>
    </>
  )
}
