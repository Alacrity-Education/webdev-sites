import React from 'react'
import { getPhoto } from '@/site/content'
import { Desk } from '@/site/Desk'
import { pageMeta } from '@/site/meta'
import { ADDRESS, EMAIL, ESCAPE, FACEBOOK, INSTAGRAM, MAP, PHONE, RESERVATIONS, YOUTUBE } from '@/site/nav'
import { Ext, Facts, PageHead, Section } from '@/site/parts'
import { PHOTO } from '@/site/photos'
import { Pic } from '@/site/Pic'

export const metadata = pageMeta(
  '/contact',
  'Contact',
  'Adresa, telefoanele, e-mailul și programul casieriei și secretariatului Teatrului „Tudor Vianu” din Giurgiu.',
)

export default async function Page() {
  const building = await getPhoto(PHOTO.building)
  return (
    <>
      <PageHead title="Contact" />
      <Section>
        <div className="split" style={{ alignItems: 'start' }}>
          <div>
            <h2>Teatrul „Tudor Vianu”</h2>
            <Facts
              items={[
                ['Adresa', ADDRESS],
                ['Rezervări bilete', <><a href={RESERVATIONS.href}>{RESERVATIONS.label}</a>, luni–vineri, 08:00–16:30</>],
                ['Telefon și fax', <a key="t" href={PHONE.href}>{PHONE.label}</a>],
                ['E-mail', <a key="e" href={`mailto:${EMAIL}`}>{EMAIL}</a>],
                ['Escape Room', <><a href={ESCAPE.href}>{ESCAPE.label}</a>, WhatsApp sau SMS. În subsolul site-{'\u2060'}ului oficial, numărul este trecut și pentru rezervări și organizări.</>],
              ]}
            />
            <p className="buttons">
              <Ext className="btn" href={MAP}>
                Vezi teatrul pe hartă
              </Ext>
            </p>
          </div>
          <Pic photo={building} sizes="(min-width: 900px) 570px, 90vw" eager />
        </div>
      </Section>
      <Section title="Program" tint>
        <div className="two">
          <div>
            <Desk />
          </div>
          <table className="hours">
            <caption>Secretariat, program obișnuit</caption>
            <tbody>
              <tr>
                <th scope="row">Luni–joi</th>
                <td>8:30–16:00</td>
              </tr>
              <tr>
                <th scope="row">Vineri</th>
                <td>8:30–13:30</td>
              </tr>
              <tr>
                <th scope="row">Audiențe la manager</th>
                <td>luni, 8:30–10:30, cu programare la secretariat</td>
              </tr>
            </tbody>
          </table>
        </div>
      </Section>
      <Section title="Urmărește teatrul">
        <p className="more" style={{ marginTop: 0 }}>
          <Ext href={FACEBOOK}>Facebook</Ext>
          <Ext href={INSTAGRAM}>Instagram</Ext>
          <Ext href={YOUTUBE}>YouTube</Ext>
        </p>
      </Section>
    </>
  )
}
