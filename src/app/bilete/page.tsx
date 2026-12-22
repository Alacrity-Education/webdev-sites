import React from 'react'
import { AgencyHours, AgencyStatus } from '@/site/Agency'
import { getPhoto } from '@/site/content'
import { pageMeta } from '@/site/meta'
import { MAP, READ, TICKETS } from '@/site/nav'
import { Ext, PageHead, Section, Todo } from '@/site/parts'
import { Pic } from '@/site/Pic'

export const metadata = pageMeta(
  '/bilete',
  'Bilete',
  'Bilete la Teatrul „Alexandru Davila” Pitești: online pe mystage.ro sau la agenția din strada Victoriei nr. 9. Program și prețuri.',
)

export default async function Page() {
  const seats = await getPhoto(3)
  return (
    <>
      <PageHead title="Bilete">
        <p>Biletele se cumpără online, de pe mystage.ro, sau de la Agenția de bilete a teatrului.</p>
        <p className="buttons">
          <Ext className="btn" href={TICKETS}>
            Bilete online
          </Ext>
          <a className="btn ghost" href="/program">
            Alege din program
          </a>
        </p>
      </PageHead>
      <Section title="Agenția de bilete">
        <div className="two">
          <div>
            <AgencyStatus />
            <AgencyHours />
            <p className="note">Program publicat pe pagina de contact a teatrului, citit la {READ}.</p>
            <Todo>programul agenției de sărbători.</Todo>
          </div>
          <div>
            <p>
              Strada Victoriei nr.&nbsp;9, Pitești. <Ext href={MAP}>Vezi pe hartă</Ext>
            </p>
            <Pic photo={seats} sizes="(min-width: 768px) 50vw, 100vw" />
          </div>
        </div>
      </Section>
      <Section title="Prețuri" tint>
        <p>
          La spectacolele anunțate pentru ianuarie și februarie 2027, biletul costă 20 de lei la spectacolele pentru copii și
          de la 26 de lei la celelalte. Prețul fiecărei reprezentații este în <a href="/program">program</a>.
        </p>
        <Todo>prețurile întregi pe categorii de locuri și reducerile, dacă există.</Todo>
      </Section>
      <Section title="Bine de știut">
        <ul className="list">
          <li>Fiecare persoană are nevoie de bilet, indiferent de vârstă.</li>
          <li>
            După începerea spectacolului nu se mai intră în sală, iar biletul își pierde valabilitatea. La spectacolele cu
            pauză se poate intra în pauză.
          </li>
          <li>Garderoba este gratuită.</li>
          <li>
            Copiii cu handicap și adulții cu handicap grav și accentuat intră gratuit, cu bilet onorific de la casierie, pe
            baza documentelor, în limita locurilor disponibile.
          </li>
          <li>
            Biletele cumpărate de pe mystage.ro se returnează acolo, nu la agenție.{' '}
            <a href="/regulament#retur">Când se poate returna un bilet</a>
          </li>
        </ul>
      </Section>
    </>
  )
}
