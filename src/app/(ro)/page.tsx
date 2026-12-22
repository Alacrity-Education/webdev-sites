import React from 'react'
import { CurrentProjects } from '@/site/components/CurrentProjects'
import { Hero } from '@/site/components/Hero'
import { Card, NewsCard, Pic } from '@/site/components/ui'
import { news, photo, species } from '@/site/content'
import { CENTRE, HELP } from '@/site/facts'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  '/',
  null,
  'Protejăm urșii, lupii, râșii și alte specii sălbatice din România și îngrijim animale rănite la Centrul pentru Reabilitarea Faunei Sălbatice de la Petrești, Vrancea.',
)

export default async function Home() {
  const all = await species()
  const pick = ['lupul', 'rasul', 'ursul', 'vidra'].map((k) => all.find((s) => s.slug.startsWith(k))!)
  const latest = (await news()).filter((n) => n.photo && (n.cat === 'centru' || n.cat === 'noutati')).slice(0, 3)
  return (
    <>
      <Hero photo={await photo(1)} title="Acțiune pentru fauna sălbatică">
        <p>
          Protejăm urșii, lupii, râșii și locurile în care trăiesc. Din 2007, îngrijim animale rănite la Centrul de la
          Petrești, lângă Focșani, și le redăm naturii.
        </p>
        <p className="actions">
          <a className="btn btn-lime" href={HELP}>
            Am găsit un animal rănit
          </a>
          <a className="btn btn-ghost" href="/ce-facem">
            Ce facem
          </a>
        </p>
      </Hero>

      <section className="band">
        <div className="wrap split">
          <Pic className="shot" photo={await photo(51)} />
          <div>
            <h2>Centrul pentru Reabilitarea Faunei Sălbatice</h2>
            <p>
              Multe animale sălbatice sunt rănite din cauza activităților omenești. O parte ajung la noi, la Petrești.
              Medicii veterinari, biologii și voluntarii le tratează, iar când sunt pregătite, le eliberează.
            </p>
            <blockquote>
              <p>
                „În centre precum cel al Asociației pentru Conservarea Diversității Biologice, de la Petrești,
                profesioniști și voluntari îngrijesc animale rănite sau rămase orfane, cu perspectiva întoarcerii în
                natură atunci când aceasta este posibilă.”
              </p>
              <footer>
                Din mesajul Președintelui României la Climate Change Summit, 14 octombrie 2026
              </footer>
            </blockquote>
            <p className="actions">
              <a className="btn" href={CENTRE}>
                Despre Centru
              </a>
              <a className="btn btn-line" href={`${CENTRE}/povesti-de-succes`}>
                Povești de succes
              </a>
            </p>
          </div>
        </div>
      </section>

      <section className="band tint">
        <div className="wrap">
          <h2>Specii cheie</h2>
          <ul className="cards four pair">
            {pick.map((s) => (
              <Card href={`/specii-cheie/${s.slug}`} key={s.slug} photo={s.photo} sub={<i>{s.latin}</i>} title={s.name} />
            ))}
          </ul>
          <p className="more">
            <a href="/specii-cheie">Toate cele {all.length} specii</a>
          </p>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <h2>Proiecte în desfășurare</h2>
          <CurrentProjects lang="ro" />
          <p className="more">
            <a href="/proiecte">Toate proiectele</a>
            <a href="/arii-protejate">Ariile protejate în care lucrăm</a>
          </p>
        </div>
      </section>

      <section className="give">
        <div className="wrap">
          <h2>Ajută un animal să se întoarcă acasă</h2>
          <ul className="ways">
            <li>
              <h3>Donează</h3>
              <p>Cu cardul, prin transfer bancar sau cu PAGO.</p>
              <a href="/sustine#card">Alege cum donezi</a>
            </li>
            <li>
              <h3>Redirecționează 3,5%</h3>
              <p>Din impozitul pe venit, printr-⁠un formular online.</p>
              <a href="/sustine#impozit-venit">Vezi pașii</a>
            </li>
            <li>
              <h3>Fii voluntar</h3>
              <p>La Centru, în teren sau în comunicare.</p>
              <a href="/sustine#voluntariat">Cum te înscrii</a>
            </li>
          </ul>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <h2>Noutăți</h2>
          <ul className="cards three">
            {latest.map((n) => (
              <NewsCard key={n.path} n={n} />
            ))}
          </ul>
          <p className="more">
            <a href="/stiri">Toate noutățile</a>
          </p>
        </div>
      </section>
    </>
  )
}
