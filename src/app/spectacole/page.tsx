import React from 'react'
import { getShows } from '@/site/content'
import { pageMeta } from '@/site/meta'
import { RESERVATIONS } from '@/site/nav'
import { PageHead, Section, Todo } from '@/site/parts'
import { ShowCards } from '@/site/ShowCards'

export const metadata = pageMeta(
  '/spectacole',
  'Spectacole',
  'Spectacolele Teatrului „Tudor Vianu” din Giurgiu: pentru adulți și tineri, pentru copii și în școli.',
)

export default async function Page() {
  const shows = await getShows()
  const of = (f: (s: (typeof shows)[number]) => boolean) => shows.filter(f)
  return (
    <>
      <PageHead title="Spectacole">
        <p>Alege un spectacol pentru prezentare, distribuție, durată, fotografii și date.</p>
        <p className="jump">
          <a href="#adulti">Adulți și tineri</a>
          <a href="#copii">Pentru copii</a>
          <a href="#deplasare">În deplasare, la școală</a>
          <a href="/program">Program</a>
        </p>
      </PageHead>
      <Section title="Pentru adulți și tineri" id="adulti">
        <ShowCards shows={of((s) => s.kind === 'adulti')} />
      </Section>
      <Section title="Pentru copii" id="copii" tint>
        <p>Copiii sub 3 ani nu au acces în sălile de spectacol.</p>
        <ShowCards shows={of((s) => s.kind === 'copii' && !s.school)} />
      </Section>
      <Section title="Spectacole în deplasare" id="deplasare">
        <p>
          Teatru la tine în școală. Teatrul nu a publicat date pentru ele. Pentru detalii, sună la <a href={RESERVATIONS.href}>{RESERVATIONS.label}</a>.
        </p>
        <ShowCards shows={of((s) => !!s.school)} />
        <Todo>
          vârsta recomandată pentru fiecare spectacol și durata. Teatrul publică durata doar pentru „Cifre” (65 de minute).
        </Todo>
      </Section>
    </>
  )
}
