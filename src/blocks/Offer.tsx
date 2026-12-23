import React from 'react'
import { Buttons } from '@/components/Md'
import { getContact } from '@/data/site'
import { type Lang, T } from '@/i18n'

const WORDS = {
  ro: {
    title: 'Cum cereți o ofertă',
    steps: ['Deschideți produsul și bifați codul de articol care vă trebuie.', 'Bifați oricâte coduri, din orice categorie. Lista rămâne în josul ecranului.', 'Trimiteți lista pe e-mail sau sunați-ne și spuneți codurile.'],
    questions: ['Produsul sau codul', 'Cantitatea', 'Telefonul dumneavoastră'],
  },
  de: {
    title: 'So fragen Sie an',
    steps: ['Produkt öffnen und die gewünschte Artikelnummer ankreuzen.', 'Beliebig viele Nummern aus allen Kategorien ankreuzen. Die Liste bleibt am unteren Bildschirmrand.', 'Die Liste per E-Mail senden oder anrufen und die Nummern nennen.'],
    questions: ['Produkt oder Artikelnummer', 'Menge', 'Ihre Telefonnummer'],
  },
}

/** How to ask for an offer: the one large flat area of a page. */
export async function Offer({ lang, subject }: { lang: Lang; subject?: string }) {
  const c = await getContact()
  const w = WORDS[lang]
  const mail = `mailto:${c.email}?subject=${encodeURIComponent(T[lang].list.subject + (subject ? `: ${subject}` : ''))}&body=${encodeURIComponent(w.questions.map((q) => `${q}: `).join('\r\n'))}`
  return (
    <section className="offer" id="oferta">
      <div className="wrap">
        <h2>{w.title}</h2>
        <ol>
          {w.steps.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
        <Buttons
          actions={[
            { label: `${T[lang].call} ${c.phone}`, href: c.phoneHref },
            { label: T[lang].writeMail, href: mail },
          ]}
        />
      </div>
    </section>
  )
}
