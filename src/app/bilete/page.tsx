import React from 'react'
import { pageMeta } from '@/site/meta'
import { MAP, PHONE, TICKETS } from '@/site/nav'
import { Ext, PageHead, Section, Todo } from '@/site/parts'

export const metadata = pageMeta(
  '/bilete',
  'Cumpără bilet',
  'Bilete la Teatrul „Vasilache” din Botoșani: online pe Entertix, la agenția teatrului sau înainte de spectacol.',
)

export default function Tickets() {
  return (
    <>
      <PageHead title="Cumpără bilet">
        <p>Online, la agenția teatrului sau la intrare, înainte de fiecare spectacol.</p>
        <p className="buttons">
          <Ext className="btn" href={TICKETS}>
            Cumpără online pe Entertix
          </Ext>
        </p>
      </PageHead>
      <Section>
        <dl className="facts">
          <div>
            <dt>Agenția teatrului</dt>
            <dd>
              De marți până vineri, între 10:30 și 12:30, în{' '}
              <Ext href={MAP}>strada Victoriei nr. 13</Ext>.
            </dd>
          </div>
          <div>
            <dt>Înainte de spectacol</dt>
            <dd>La sediul teatrului, în limita locurilor disponibile.</dd>
          </div>
          <div>
            <dt>Întrebări</dt>
            <dd>
              La telefon, <a href={PHONE.href}>{PHONE.label}</a>.
            </dd>
          </div>
        </dl>
      </Section>
      <Section title="Prețuri" tint>
        <p>
          <strong>20 de lei</strong> a costat biletul la spectacolele anunțate de teatru în martie și în
          decembrie 2026.
        </p>
        <Todo>lista completă de prețuri, reduceri și condițiile pentru grupuri de la grădinițe și școli.</Todo>
      </Section>
      <Section title="Înainte să vii">
        <p>
          Fiecare spectacol are o vârstă recomandată. O găsești în <a href="/spectacole">repertoriu</a>,
          unde poți alege după vârsta copilului.
        </p>
        <Todo>numărul de locuri, accesul cu scaun rulant sau cărucior și parcarea.</Todo>
      </Section>
    </>
  )
}
