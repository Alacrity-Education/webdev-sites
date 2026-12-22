import React from 'react'
import { getPhotos } from '@/site/content'
import { Desk } from '@/site/Desk'
import { pageMeta } from '@/site/meta'
import { ADDRESS, doc, READ, RESERVATIONS, TICKETS } from '@/site/nav'
import { Ext, PageHead, Section } from '@/site/parts'
import { PHOTO } from '@/site/photos'
import { Pic } from '@/site/Pic'

export const metadata = pageMeta(
  '/bilete',
  'Bilete',
  'Prețurile biletelor, casa de bilete, rezervări și schemele sălilor la Teatrul „Tudor Vianu” din Giurgiu.',
)

const PRICES: [string, [string, string][]][] = [
  ['Spectacole pentru adulți și tineri', [['Bilet întreg', '35 lei'], ['Elev sau student', '15 lei'], ['Pensionar', '20 lei']]],
  ['Spectacole pentru copii', [['Copil', '12 lei'], ['Adult', '15 lei']]],
  ['Premiere și evenimente', [['Premieră', '40 lei'], ['Spectacol eveniment', '50 lei']]],
]

export default async function Page() {
  const [dem, radu] = await getPhotos([PHOTO.dem, PHOTO.radu])
  return (
    <>
      <PageHead title="Bilete">
        <p>Cumperi de la casa de bilete a teatrului sau online, de pe bilete.ro.</p>
        <p className="buttons">
          <a className="btn" href={RESERVATIONS.href}>
            Rezervări: {RESERVATIONS.label}
          </a>
          <Ext className="btn ghost" href={TICKETS}>
            bilete.ro
          </Ext>
          <a className="btn ghost" href="/program">
            Vezi programul
          </a>
        </p>
      </PageHead>
      <Section title="Prețuri" id="preturi">
        <div className="two">
          {PRICES.map(([title, rows]) => (
            <table className="hours" key={title}>
              <caption>{title}</caption>
              <tbody>
                {rows.map(([k, v]) => (
                  <tr key={k}>
                    <th scope="row">{k}</th>
                    <td>{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ))}
          <div>
            <p>
              Copiii preșcolari de peste 3 ani au reducere ca elevii. Persoanele cu handicap grav sau accentuat și însoțitorii
              lor intră gratuit, cu bilet onorific, în limita locurilor.
            </p>
            <p className="soft">
              Prețuri de pe pagina „Bilete” a teatrului, citită la {READ}. Unele evenimente au preț propriu, scris în program.
            </p>
            <p>
              <Ext href={doc('9c8cad8f12db42a2b4b0179bf3f26776')}>Lista oficială de prețuri (PDF)</Ext>
            </p>
          </div>
        </div>
      </Section>
      <Section title="Casa de bilete" id="casa" tint>
        <div className="two">
          <div>
            <Desk />
          </div>
          <div>
            <p>
              {ADDRESS}. <a href="/contact">Cum ajungi</a>
            </p>
            <p>
              Rezervări prin telefon: <a href={RESERVATIONS.href}>{RESERVATIONS.label}</a>, luni–vineri,{' '}
              <span className="nw">08:00–16:30</span>.
            </p>
            <ul className="list">
              <li>Biletele rezervate se ridică cu cel puțin 15 minute înainte de spectacol. Altfel, rezervarea se anulează.</li>
              <li>Biletele cu reducere se vând doar la casa de bilete, cu un document justificativ.</li>
              <li>Regulamentul prevede plata în numerar la casa de bilete.</li>
              <li>După ora de începere nu se mai intră în sală, decât în pauză, dacă spectacolul are pauză.</li>
              <li>Copiii sub 3 ani nu au acces în sălile de spectacol.</li>
            </ul>
            <p>
              <a href="/regulament">Regulamentul pentru spectatori</a>
            </p>
          </div>
        </div>
      </Section>
      <Section title="Sălile noastre" id="sali">
        <div className="two">
          <div>
            <h3>Sala „Dem Rădulescu”</h3>
            <p>Sala mare, 400 de locuri.</p>
            <a href={dem!.url} className="plan">
              <Pic photo={dem!} sizes="(min-width: 900px) 570px, 90vw" />
              <span>Mărește schema</span>
            </a>
          </div>
          <div>
            <h3>Sala „Radu Panamarenco”</h3>
            <p>Sala mică, 78 de locuri.</p>
            <a href={radu!.url} className="plan">
              <Pic photo={radu!} sizes="(min-width: 900px) 570px, 90vw" />
              <span>Mărește schema</span>
            </a>
          </div>
        </div>
        <p style={{ marginTop: '1.5rem' }}>
          Teatrul mai are Sala Atelier, cu 80 de locuri. Schema ei nu este publicată.
        </p>
      </Section>
    </>
  )
}
