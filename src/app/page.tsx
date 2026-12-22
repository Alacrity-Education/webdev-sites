import React from 'react'
import { AgencyHours, AgencyStatus } from '@/site/Agency'
import { getPhoto, getProgramme } from '@/site/content'
import { pageMeta } from '@/site/meta'
import { READ, TICKETS } from '@/site/nav'
import { Ext, Section } from '@/site/parts'
import { Pic } from '@/site/Pic'
import { NextUp, Soon } from '@/site/Programme'

export const metadata = pageMeta(
  '/',
  null,
  'Programul, repertoriul și biletele Teatrului „Alexandru Davila” din Pitești: teatru, revistă și spectacole pentru copii.',
)

export default async function Home() {
  const [items, hall, stairs] = await Promise.all([getProgramme(), getPhoto(1), getPhoto(5)])
  return (
    <>
      <section className="hero">
        <Pic photo={hall} sizes="100vw" eager />
        <div className="hero-band">
          <div className="wrap">
            <div>
              <h1>Teatrul Alexandru Davila</h1>
              <p className="motto">„Teatru de calitate pentru comunitate”, la Pitești din 1948.</p>
              <p className="buttons">
                <a className="btn gold" href="/program">
                  Vezi programul
                </a>
                <a className="btn line" href="/bilete">
                  Cum cumperi bilete
                </a>
              </p>
            </div>
            <NextUp items={items} />
          </div>
        </div>
      </section>

      <Section title="În curând pe scenă">
        <Soon items={items} max={6} />
        <p className="more">
          <a href="/program">Tot programul</a>
          <a href="/program#copii">Doar spectacole pentru copii</a>
        </p>
      </Section>

      <Section title="Agenția de bilete" tint>
        <div className="two">
          <div>
            <AgencyStatus />
            <AgencyHours />
            <p className="note">Program citit pe site-{'\u2060'}ul oficial la {READ}.</p>
          </div>
          <div>
            <p>
              Agenția este la teatru, pe strada Victoriei nr.&nbsp;9. Online, biletele se cumpără de pe mystage.ro.
            </p>
            <p>Copiii au nevoie de bilet, indiferent de vârstă. După începerea spectacolului se mai intră în sală doar în
              pauză, dacă spectacolul are pauză.</p>
            <p className="buttons">
              <Ext className="btn" href={TICKETS}>
                Bilete online
              </Ext>
              <a className="btn ghost" href="/regulament">
                Regulamentul pentru public
              </a>
            </p>
          </div>
        </div>
      </Section>

      <Section>
        <div className="split">
          <div className="portal">
            <Pic photo={stairs} sizes="(min-width: 768px) 50vw, 100vw" />
          </div>
          <div>
            <h2>Trei secții, două săli</h2>
            <p>
              Secția Dramă „Liviu Ciulei”, Secția Revistă „Constantin Zărnescu” și Secția pentru Copii și Tineret
              „Așchiuță” joacă în Sala Mare și în Sala Studio „Liviu Ciulei”.
            </p>
            <p>
              Teatrul poartă numele dramaturgului Alexandru Davila, fiul cel mare al doctorului Carol Davila și al Anicăi
              Racoviță.
            </p>
            <p className="more">
              <a href="/despre">Despre teatru</a>
              <a href="/istoric">Scurt istoric</a>
              <a href="/echipa">Echipa</a>
            </p>
          </div>
        </div>
      </Section>

      <Section title="Festivalurile teatrului" tint>
        <div className="two">
          <div>
            <h3>
              <a href="/festivalul-de-studio">Festivalul Internațional al Teatrului de Studio</a>
            </h3>
            <p>În luna mai, în Sala Studio. Ediția a 29-a, cu tema „Însingurare”, a avut loc între 14 și 24 mai 2026.</p>
          </div>
          <div>
            <h3>
              <a href="/festivalul-liviu-ciulei">Festivalul Internațional de Teatru „Liviu Ciulei”</a>
            </h3>
            <p>
              Toamna, în Sala Mare. Ediția a V-a, cu tema „Prezentul clasic”, a avut loc între 31 octombrie și 29 noiembrie
              2026.
            </p>
          </div>
        </div>
      </Section>
    </>
  )
}
