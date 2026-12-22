import type { Metadata } from 'next'
import React from 'react'

import { OpenCalls } from '@/components/CallStatus'
import { TerritoryMap } from '@/components/TerritoryMap'
import { A, DocList, tie } from '@/components/ui'
import { Calendar } from '@/components/views'
import { CHECKED, euro, getCommunes, getInterventions, getNews, getPages, getProjects } from '@/lib/content'
import { formatDate } from '@/lib/dates'
import { pageMeta } from '@/lib/meta'
import { EMAIL, PHONE } from '@/lib/site'

const TASKS = [
  ['/ghiduri-de-finantare', 'Ghiduri și formulare', 'Ghidul solicitantului, cererea de finanțare și anexele ultimei sesiuni.'],
  ['/cum-depui-un-proiect', 'Cum depui un proiect', 'Șapte pași, de la alegerea intervenției la raportul final.'],
  ['/apeluri-de-selectie', 'Apelurile din 2025 și 2026', 'Termene, sume, praguri și documente pentru fiecare sesiune.'],
  ['/rapoarte-evaluare-contestatii', 'Rezultate', 'Rapoartele de selecție și proiectele alese.'],
]

export default async function Home() {
  const [communes, interventions, news, projects] = await Promise.all([getCommunes(), getInterventions(), getNews(), getProjects()])
  const calls = interventions.flatMap((i) => i.sessions.map((s) => ({ title: i.title, href: `/finantari/${i.slug}#sesiuni`, start: s.start, end: s.end, closes: s.closes })))
  return (
    <>
      <div className="hero">
        <div className="wrap hero__grid">
          <div>
            <h1>Finanțări LEADER în Terasa Brăilei</h1>
            <p className="lead">
              Grupul de Acțiune Locală selectează pentru fonduri europene proiecte ale primăriilor și ale firmelor mici din opt comune și orașul Ianca.
            </p>
            <div className="plate">
              <OpenCalls calls={calls}>
                <p className="plate__title">Niciun apel deschis</p>
                <p>
                  Situația la {formatDate(CHECKED)}. Următoarele cinci apeluri sunt estimate pentru <b>trimestrul I 2027</b>.
                </p>
              </OpenCalls>
              <p className="buttons">
                <a className="button" href="/calendar-apeluri">
                  Calendar apeluri
                </a>
                <a className="button button--line" href="/finantari">
                  Vezi finanțările
                </a>
              </p>
            </div>
          </div>
          <TerritoryMap communes={communes} />
        </div>
      </div>

      <section className="wrap section">
        <h2>Următoarele apeluri</h2>
        <Calendar compact />
      </section>

      <section className="section section--tint">
        <div className="wrap">
          <h2>Pregătiți un proiect</h2>
          <ul className="cards cards--four">
            {TASKS.map(([href, title, text]) => (
              <li key={href} className="card">
                <h3>
                  <a href={href}>{title}</a>
                </h3>
                <p>{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="wrap section">
        <div className="two">
          <div>
            <h2>Proiecte selectate recent</h2>
            <ul className="rows">
              {projects.slice(0, 4).map((p) => (
                <li key={p.title}>
                  <b>{tie(p.title)}</b>
                  <span>
                    {p.beneficiary}, {euro(p.value)}
                  </span>
                </li>
              ))}
            </ul>
            <p className="source">Sursa: rapoartele de selecție din 5 și 25 noiembrie 2026.</p>
            <p>
              <a href="/rapoarte-evaluare-contestatii">Toate cele nouă proiecte din 2026</a>
            </p>
          </div>
          <div>
            <h2>Noutăți</h2>
            <DocList docs={news.slice(0, 4)} />
            <p>
              <a href="/noutati">Toate noutățile</a>
            </p>
          </div>
        </div>
      </section>

      <section className="section section--dark">
        <div className="wrap ask">
          <div>
            <h2>Aveți o întrebare despre un apel?</h2>
            <p>Sediul administrativ este la Cazasu, str. Florilor nr. 14. Program cu publicul: luni–vineri, 07:00–15:00.</p>
          </div>
          <p>
            <a className="ask__phone" href={PHONE.href}>
              {PHONE.label}
            </a>
            <br />
            <A href={`mailto:${EMAIL}`}>{EMAIL}</A>
          </p>
        </div>
      </section>
    </>
  )
}

export async function generateMetadata(): Promise<Metadata> {
  const page = (await getPages()).find((p) => p.slug === 'home')!
  return pageMeta('/', page.meta.title, page.meta.description)
}
