import React from 'react'
import { getPhoto } from '@/site/content'
import { pageMeta } from '@/site/meta'
import { OFFICIAL } from '@/site/nav'
import { Ext, Facts, PageHead, Section } from '@/site/parts'
import { PHOTO } from '@/site/photos'
import { Pic } from '@/site/Pic'

export const metadata = pageMeta(
  '/istoric',
  'Istoric',
  'Istoria teatrului din Giurgiu: Casa de Cultură din 1966, Teatrul „Ion Vasilescu”, Teatrul Valah și Teatrul „Tudor Vianu”.',
)

export default async function Page() {
  const building = await getPhoto(PHOTO.building)
  return (
    <>
      <PageHead title="Istoric">
        <p>De la Casa de Cultură, la „Ion Vasilescu”, la Teatrul Valah și la numele de azi.</p>
      </PageHead>
      <Section>
        <div className="split" style={{ alignItems: 'start' }}>
          <div>
            <h2>1966: Casa de Cultură</h2>
            <p>
              Actuala clădire a teatrului a fost inaugurată în 1966, ridicată în principal prin contribuția financiară și cu
              forța de muncă a Șantierului Naval. Aici veneau lunar trupe din București: Teatrul Național, Bulandra,
              Nottara, Teatrul de Revistă, Opereta, Opera Română. Sala mare avea atunci 600 de locuri.
            </p>
            <h2>1981: Teatrul „Ion Vasilescu”</h2>
            <p>
              După înființarea județului Giurgiu, teatrul bucureștean „Ion Vasilescu”, condus de Radu Boroianu, a fost
              transferat aici. Pe afișe au fost nume mari ale scenei românești, în frunte cu Dem Rădulescu. Teatrul avea și
              secții de folclor și de revistă.
            </p>
          </div>
          <figure>
            <Pic photo={building} sizes="(min-width: 900px) 570px, 90vw" eager />
            <figcaption className="soft">Clădirea teatrului în 2023</figcaption>
          </figure>
        </div>
        <h2 style={{ marginTop: '2rem' }}>1993: Teatrul Valah</h2>
        <p>
          Mircea Crețu, numit director în 1991, a reorganizat teatrul și repertoriul. În 1993, instituția a primit numele
          „Teatrul Valah”. Un an mai târziu, sala de la etaj, unde fusese biblioteca orășenească, a devenit sală de
          spectacole: actuala Sală mică.
        </p>
        <p>
          Tot el a organizat Festivalul internațional al teatrelor din orașele dunărene, ajuns în 2016 la ediția a XIX-
          {'\u2060'}a. La începutul lui 2009, teatrul a trecut de la statutul de instituție de repertoriu la cel de instituție de
          proiecte.
        </p>
        <h2 style={{ marginTop: '2rem' }}>Teatrul „Tudor Vianu”</h2>
        <p>
          Stagiunea 2010–2011 a adus o orientare spre dramaturgia românească, sub conducerea dramaturgului Mircea M. Ionescu.
          Un an mai târziu, la inițiativa lui, teatrul a luat numele „Tudor Vianu”.
        </p>
        <p>
          În 2016, clădirea a fost reabilitată și modernizată, cu finanțare de la Consiliul Județean Giurgiu. Are trei spații
          de spectacol: Sala mare (400 de locuri), Sala mică (78) și Sala Atelier (80).
        </p>
      </Section>
      <Section title="Directori și manageri" tint>
        <Facts
          items={[
            ['Mircea Crețu', '1991–1997 și 2005–2008'],
            ['Livius Rus', '1997–2000 și 2003–2005'],
            ['Violeta Teașcă', '2000–2003'],
            ['Cosmin Crețu', '2008–2010 și 2016–2021'],
            ['Mircea M. Ionescu', '2010–2016'],
            ['Florin Antoniu', 'aprilie–august 2021, manager interimar'],
            ['Oana-Maria Dragne', 'august 2021 – martie 2023'],
            ['Ana Sivu-Daponte', 'din martie 2023, manager interimar'],
          ]}
        />
        <p className="more">
          <Ext href={`${OFFICIAL}/istoric`}>Istoricul complet, cu fotografii de epocă</Ext>
        </p>
      </Section>
    </>
  )
}
