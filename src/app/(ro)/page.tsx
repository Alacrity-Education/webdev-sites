import React from 'react'
import { getPhoto, getProgram, getShows } from '@/site/content'
import { pageMeta } from '@/site/meta'
import { FITAB, OFFICIAL, REPORT_2025, TICKETS } from '@/site/nav'
import { Ext, Fact, Section } from '@/site/parts'
import { Pic } from '@/site/Pic'
import { Past, Upcoming } from '@/site/Program'
import { ShowCard } from '@/site/ShowCard'
import { GROUPS } from '@/site/groups'
import { count } from '@/site/text'

export const metadata = pageMeta(
  '/',
  null,
  'Spectacole de păpuși pentru copii, tineri și adulți la Alba Iulia: vârste, durate, program, bilete, spectacole pentru grupuri și Festivalul „Povești”.',
)

export default async function Home() {
  const [shows, program, hero, groups, festival] = await Promise.all([
    getShows(),
    getProgram(),
    getPhoto(1040),
    getPhoto(3),
    getPhoto(7),
  ])
  return (
    <>
      <section className="hero">
        <Pic photo={hero} sizes="(min-width: 900px) 100vw, 150vw" eager />
        <div className="wrap">
          <div className="hero-card">
            <h1>Hai la teatrul de păpuși!</h1>
            <p>Spectacole la Alba Iulia, pentru copii de la 3 ani, dar și pentru adolescenți și adulți.</p>
            <p className="buttons">
              <a className="btn yellow" href="/spectacole">
                Alege un spectacol
              </a>
              <a className="btn line" href="/bilete">
                Bilete și prețuri
              </a>
            </p>
          </div>
        </div>
      </section>

      <Section title="Ce vârstă are copilul?">
        <ul className="ages">
          {GROUPS.slice(1).map((g) => (
            <li key={g.id}>
              <a href={`/spectacole#${g.id}`}>{g.label}</a>
            </li>
          ))}
        </ul>
        <h3>Cele mai noi spectacole</h3>
        <div className="cards">
          {shows.slice(0, 4).map((s) => (
            <ShowCard key={s.slug} show={s} level={3} />
          ))}
        </div>
        <p className="more">
          <a href="/spectacole">Vezi {count(shows.length, 'spectacol', 'spectacole')}, cu vârstă și durată</a>
        </p>
      </Section>

      <Section title="Când jucăm" tint>
        <Upcoming events={program.events} checked={program.checked} />
        <h3>Ultimele date din program</h3>
        <Past events={program.events} limit={3} />
        <p className="more">
          <a href="/program">Tot programul de toamnă</a>
        </p>
      </Section>

      <Section title="Bilete">
        <dl className="prices">
          <Fact title="Copii și elevi">8 lei</Fact>
          <Fact title="Studenți și pensionari">15 lei</Fact>
          <Fact title="Adulți">35 de lei</Fact>
        </dl>
        <p>
          Prețuri publicate de teatru în ianuarie 2026. Biletele se cumpără online, pe Eventim, sau la casieria teatrului, cu numerar, de luni până vineri între 9:00 și 14:00.{' '}
          <a href="/bilete">Reduceri, gratuități și reguli</a>.
        </p>
        <p className="buttons">
          <Ext className="btn" href={TICKETS}>
            Cumpără pe Eventim
          </Ext>
        </p>
      </Section>

      <Section tint>
        <div className="split">
          <Pic photo={groups} sizes="(min-width: 768px) 50vw, 90vw" />
          <div>
            <h2>Pentru grădinițe și școli</h2>
            <p>
              Grupurile vin la teatru în timpul săptămânii sau actorii merg la ele, prin programul Caravana cu
              Păpuși: spectacole în săli de clasă, curți și cămine culturale, plus lecții de teatru.
            </p>
            <p className="buttons">
              <a className="btn" href="/grupuri">
                Spectacole pentru grupuri
              </a>
            </p>
          </div>
        </div>
      </Section>

      <section className="section brand">
        <div className="wrap split">
          <div>
            <h2>Festivalul Internațional de Teatru „Povești”</h2>
            <p>
              Ediția a XIX-⁠a a fost programată între 16 și 22 mai 2026, la Alba Iulia, cu spectacole pentru copii, tineri
              și adulți. Datele ediției din 2027 nu erau publicate la 22 decembrie 2026.
            </p>
            <p className="buttons">
              <a className="btn yellow" href="/festival">
                Despre festival
              </a>
              <Ext className="btn line" href={FITAB}>
                fitab.ro
              </Ext>
            </p>
          </div>
          <Pic photo={festival} sizes="(min-width: 768px) 50vw, 90vw" />
        </div>
      </section>

      <Section title="Teatru de păpuși din 1952">
        <p>
          Teatrul a fost înființat la 1 septembrie 1952 și este astăzi în subordinea Consiliului Județean Alba. În 2025
          a organizat 196 de evenimente, cu 22.568 de beneficiari.
        </p>
        <p className="note">
          Surse: <Ext href={`${OFFICIAL}prezentare/`}>prezentarea teatrului</Ext> și{' '}
          <Ext href={REPORT_2025}>raportul de activitate pe 2025</Ext> (PDF, 80 MB).
        </p>
        <p className="more">
          <a href="/prezentare">Cunoaște teatrul</a>
        </p>
      </Section>
    </>
  )
}
