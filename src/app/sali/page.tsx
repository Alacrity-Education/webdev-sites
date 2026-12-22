import React from 'react'
import { getPhoto } from '@/site/content'
import { pageMeta } from '@/site/meta'
import { OFFICIAL } from '@/site/nav'
import { Docs, Ext, PageHead, Section, Todo } from '@/site/parts'
import { Pic } from '@/site/Pic'

export const metadata = pageMeta(
  '/sali',
  'Sălile teatrului',
  'Sala Mare și Sala Studio „Liviu Ciulei” ale Teatrului „Alexandru Davila” Pitești, cu dotările tehnice publicate.',
)

const TECH: [string, string][] = [
  ['Sunet', 'mixer Midas PRO1, boxe Electro-Voice RX-212 și RX-218, putere totală 2 x 1600 W RMS, până la 8 monitoare de scenă'],
  ['Microfoane', '6 Sennheiser EW100 G3 și 2 Shure Beta 58 fără fir, 9 headset Shure BLX 14, 5 AKG C1000, set pentru tobe'],
  ['Lumini', 'consolă ETC GIO, proiectoare PC, ETC și PAR LED pe avanscenă, balcoane, arlechini, pasarelă și ștăngi'],
  ['Proiecție', 'videoproiector de 10.000 de lumeni, două ciclorame de 10 x 6 m (gri antracit și albă)'],
  ['Scenă', 'cortină tip ghilotină cu acționare electrică; ștăngi electrice, printre care nr. 3, 6, 9, 12 și 17'],
]

export default async function Page() {
  const [hall, seats, stage] = await Promise.all([getPhoto(2), getPhoto(3), getPhoto(4)])
  return (
    <>
      <PageHead title="Sălile teatrului">
        <p>Ambele săli sunt în clădirea de pe strada Victoriei nr.&nbsp;9.</p>
      </PageHead>
      <Section id="sala-mare" title="Sala Mare">
        <figure className="wide portal-wide">
          <Pic photo={hall} sizes="(min-width: 1180px) 1180px, 100vw" />
        </figure>
        <h3>Dotări tehnice</h3>
        <dl className="credits">
          {TECH.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
        <Todo>numărul de locuri și accesul cu scaun rulant.</Todo>
        <p className="more">
          <Ext href={`${OFFICIAL}/sala-mare/`}>Fișa tehnică întreagă și releveele</Ext>
        </p>
      </Section>
      <Section id="sala-studio" title="Sala Studio „Liviu Ciulei”" tint>
        <div className="split top-align">
          <div>
            <p>
              Inaugurată la 13 mai 1975 ca Studioul 125, sala este gândită pentru spectacole experimentale, ca un laborator
              al creației teatrale.
            </p>
            <p>
              Poartă numele regizorului și actorului Liviu Ciulei, care avea studii de arhitectură și a desenat schițele
              sălii. Aici are loc Festivalul Internațional al Teatrului de Studio.
            </p>
            <Docs items={[['Releveul scenei, al ștăngilor și al luminilor (PDF)', '2025/03/schema-sala-studio.pdf']]} />
            <Todo>dimensiunile scenei, dotările tehnice, numărul de locuri și accesul cu scaun rulant.</Todo>
          </div>
          <div className="stack">
            <Pic photo={seats} sizes="(min-width: 768px) 50vw, 100vw" />
            <Pic photo={stage} sizes="(min-width: 768px) 50vw, 100vw" />
          </div>
        </div>
      </Section>
    </>
  )
}
