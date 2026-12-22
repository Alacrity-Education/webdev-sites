import React from 'react'
import { getPhoto, getShows } from '@/site/content'
import { pageMeta } from '@/site/meta'
import { EMAIL_MARKETING, OFFICIAL, PHONES } from '@/site/nav'
import { Ext, PageHead, Section, Todo } from '@/site/parts'
import { Pic } from '@/site/Pic'
import { ageRo } from '@/site/text'

export const metadata = pageMeta(
  '/grupuri',
  'Spectacole pentru grupuri',
  'Pentru educatoare și profesori: reprezentații pentru școli și grădinițe, Caravana cu Păpuși și lecții de teatru în județul Alba.',
)

export default async function Groups() {
  const [shows, visit, lesson] = await Promise.all([getShows(), getPhoto(4), getPhoto(3)])
  const outdoor = shows.filter((s) => s.place === 'exterior')
  return (
    <>
      <PageHead title="Spectacole pentru grupuri">
        <p>Pentru grădinițe și școli: la teatru, în timpul săptămânii, sau chiar la voi, în județul Alba.</p>
      </PageHead>
      <Section title="La teatru">
        <p>
          Reprezentațiile cu public organizat din școli și grădinițe apar în program ca atare. În toamna anului 2026 au
          fost anunțate în zile de lucru, de la 10:00 sau 11:00. Sala are 135 de locuri fixe și 20 mobile.
        </p>
        <p>
          O oră la teatru este și o lecție: copiii descoperă scena, cortina și reflectoarele, apoi cum se poartă un bun
          spectator. Teatrul numește acest proiect „Ora de teatru”.
        </p>
        <p className="buttons">
          <a className="btn" href="/spectacole">
            Alege după vârstă și durată
          </a>
          <a className="btn ghost" href="/program">
            Vezi programul
          </a>
        </p>
      </Section>
      <Section title="Caravana cu Păpuși" tint>
        <div className="split top-align">
          <div>
            <Pic photo={visit} sizes="(min-width: 768px) 50vw, 90vw" />
            <h3>Vin artiștii!</h3>
            <p>
              Anumite spectacole și scenete din repertoriu pot fi jucate în cămine și centre culturale, săli de clasă,
              curți de școli și grădinițe sau piațete din județ.
            </p>
          </div>
          <div>
            <Pic photo={lesson} sizes="(min-width: 768px) 50vw, 90vw" />
            <h3>Lecția de teatru</h3>
            <p>
              Actorii vin cu păpușile lor în grădinițe și școli din Alba Iulia și din județ. Copiii le văd de aproape,
              se joacă împreună cu actorii și află cum se face un spectacol.
            </p>
          </div>
        </div>
        <p>
          În 2025, prin Caravana cu Păpuși, teatrul a raportat 47 de spectacole și 46 de lecții (
          <Ext href={`${OFFICIAL}informari-legislatie/`}>raportul de activitate pe 2025</Ext>).
        </p>
      </Section>
      <Section title="Spectacole care se pot juca și în aer liber">
        <p>După prezentările în engleză de pe site-{'\u2060'}ul teatrului:</p>
        <ul className="list">
          {outdoor.map((s) => (
            <li key={s.slug}>
              <a href={`/spectacole/${s.slug}`}>{s.title}</a>, {ageRo(s)}, {`${s.minutes}\u00a0min`}
            </li>
          ))}
        </ul>
      </Section>
      <Section title="Cum faceți o programare" tint>
        <Todo>
          pașii de rezervare pentru grupuri, prețul de grup, numărul minim de copii și persoana de contact. Teatrul nu
          le publică.
        </Todo>
        <p>
          Până la confirmarea teatrului, propunem compartimentul Marketing Cultural:{' '}
          <a href={PHONES[0]!.href}>{PHONES[0]!.label}</a>, <a href={PHONES[1]!.href}>{PHONES[1]!.label}</a>,{' '}
          <a href={`mailto:${EMAIL_MARKETING}`}>{EMAIL_MARKETING}</a>. E util să spuneți vârsta și numărul copiilor,
          localitatea și câteva zile potrivite.
        </p>
      </Section>
    </>
  )
}
