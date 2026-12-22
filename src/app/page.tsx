import React from 'react'
import { getPhoto, getShows } from '@/site/content'
import { DateList, Status } from '@/site/Dates'
import { pageMeta } from '@/site/meta'
import { FACEBOOK, OFFICIAL, PHONE, REPORT_2025, TICKETS } from '@/site/nav'
import { Ext, Section } from '@/site/parts'
import { Pic } from '@/site/Pic'
import { ShowCard } from '@/site/ShowCard'

export const metadata = pageMeta(
  '/',
  null,
  'Teatrul pentru Copii și Tineret „Vasilache” din Botoșani: spectacole cu păpuși și actori, vârste recomandate, bilete, program și istoric.',
)

const LATEST = 'elefantelul-curios'
const PICKED = ['intamplari-din-padurea-vesela', 'danila-prepeleac', 'micul-print', 'vasilache-si-marioara']

export default async function Home() {
  const shows = await getShows()
  const building = await getPhoto(40)
  const latest = shows.find((s) => s.slug === LATEST)!
  const picked = PICKED.map((p) => shows.find((s) => s.slug === p)!)
  return (
    <>
      <section className="hero">
        <div className="hero-text">
          <h1>Teatrul pentru Copii și Tineret „Vasilache”</h1>
          <p>Povești cu păpuși și actori, pe strada Victoriei din Botoșani.</p>
          <p className="buttons">
            <a className="btn yellow" href="/spectacole">
              Alege un spectacol
            </a>
            <a className="btn line" href="/bilete">
              Cumpără bilet
            </a>
          </p>
        </div>
        <Pic photo={building} sizes="50vw" eager />
      </section>

      <Section>
        <div className="split">
          <a className="split-img" href={`/spectacole/${latest.slug}`} tabIndex={-1} aria-hidden="true">
            <Pic photo={latest.poster!} sizes="(min-width: 768px) 420px, 90vw" alt="" />
          </a>
          <div>
            <h2>Ultimul spectacol anunțat: „{latest.title}”</h2>
            <DateList sessions={latest.sessions!} />
            <p>
              <Status sessions={latest.sessions!} />
            </p>
            <p>
              Povestea lui Dodo, un pui de elefant care vrea să știe tot. Spectacol muzical și interactiv de
              Valentin Dobrescu, după o idee de Rudyard Kipling, pentru copii de {latest.age}. Prețul
              biletului: 20 de lei.
            </p>
            <p className="note">
              La 22 decembrie 2026 nu era publicată o dată
              următoare; anunțurile noi apar pe <Ext href={FACEBOOK}>pagina de Facebook</Ext> și se pot
              afla la <a href={PHONE.href}>{PHONE.label}</a>.
            </p>
            <p className="buttons">
              <a className="btn" href={`/spectacole/${latest.slug}`}>
                Despre spectacol
              </a>
            </p>
          </div>
        </div>
      </Section>

      <Section title="Din repertoriu" tint>
        <div className="cards">
          {picked.map((s) => (
            <ShowCard key={s.slug} show={s} level={3} />
          ))}
        </div>
        <p className="more">
          <a href="/spectacole">Toate cele {shows.length} de spectacole, după vârstă</a>
        </p>
      </Section>

      <Section title="Cum cumperi bilet">
        <dl className="facts">
          <div>
            <dt>Online</dt>
            <dd>
              Pe <Ext href={TICKETS}>Entertix</Ext>, pagina teatrului.
            </dd>
          </div>
          <div>
            <dt>La agenția teatrului</dt>
            <dd>Strada Victoriei nr. 13, de marți până vineri, între 10:30 și 12:30.</dd>
          </div>
          <div>
            <dt>Înainte de spectacol</dt>
            <dd>La intrare, în limita locurilor disponibile.</dd>
          </div>
        </dl>
      </Section>

      <section className="section brand">
        <div className="wrap history">
          <h2>Din 1953, aproape de copii</h2>
          <p>
            Teatrul a fost înființat la 1 mai 1953 și poartă din 1973 numele păpușii Vasilache. A pus în
            scenă peste 238 de premiere și a primit peste 60 de premii și distincții. În ianuarie 2024 a
            fost decorat cu Ordinul „Meritul Cultural” în grad de Ofițer.
          </p>
          <p>
            Surse: <Ext href={REPORT_2025}>raportul de activitate pe 2025</Ext> pentru premiere și ordin,{' '}
            <Ext href={`${OFFICIAL}/istoric.html`}>istoricul teatrului</Ext> pentru premii.
          </p>
          <p className="buttons">
            <a className="btn yellow" href="/istoric">
              Citește istoricul
            </a>
          </p>
        </div>
      </section>
    </>
  )
}
