import React from 'react'
import { PageHead, Pic } from '@/site/components/ui'
import { photo } from '@/site/content'
import { CENTRE } from '@/site/facts'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(`${CENTRE}/povesti-de-succes`, 'Povești de succes', 'Animale sălbatice îngrijite la Centrul ACDB și întoarse în natură.')

const STORIES: [string, string][] = [
  ['Pistrui, primul pui de râs reabilitat din România', 'A ajuns la Centru și a fost eliberat în zona montană a Vrancei. Potrivit ACDB, este și primul caz de acest fel din Europa pentru care există date de reușită.'],
  ['Tihuța și Fulger, doi pui orfani de râs', 'După doi ani de reabilitare, au fost eliberați în Munții Vrancei. Purtau colare cu transmitere satelitară, care arătau zilnic unde sunt și cât se mișcă.'],
  ['Puiul de urs din lanț', 'A stat multe zile legat de stâlpul unui șopron, în soare. L-⁠am preluat și l-⁠am îngrijit la Centru, ca să-⁠și recapete sănătatea.'],
  ['Vidra Lenon', 'Despărțit de părinți de mic, a crescut la Centru, în spații care imită natura.'],
  ['Puiul de jder', 'Găsit într-⁠o pungă, pe marginea unei șosele. Îngrijit mai întâi la Fundația Visul Luanei, a fost eliberat când s-⁠a putut descurca singur.'],
  ['Ursul orfan de la Năruja', 'De la Centru a ajuns la adăpostul pentru pui de urs orfani de la Bălan. A învățat până la 2 ani să se descurce, apoi a fost dus în pădurile din Munții Vrancei.'],
  ['Lebăda de la Ciușlea', 'A sosit epuizată și rănită. Acum este liberă, pe lac, alături de alte lebede.'],
  ['Vulpea crescută în apartament', 'A ajuns la noi cu o formă ușoară de rahitism, deși oamenii din Focșani care o luaseră din natură îi voiau binele. Fără dieta potrivită, un animal sălbatic se îmbolnăvește.'],
]

export default async function Page() {
  return (
    <>
      <PageHead
        lead="Câteva dintre animalele care au trecut prin grija noastră."
        title="Povești de succes"
        up={{ label: 'Centrul pentru Reabilitarea Faunei Sălbatice', href: CENTRE }}
      />
      <div className="band">
        <div className="wrap article flip">
          <aside>
            <Pic className="shot" photo={await photo(55)} />
            <h2 className="h3">Păsări, căprioare, cerbi</h2>
            <p>
              Sunt pacienții noștri obișnuiți. Păsările sunt adesea pui căzuți din cuib, electrocutate pe linii de curent
              sau lovite de mașini. Căprioarele și cerbii au un spațiu generos, la umbra copacilor.
            </p>
          </aside>
          <ul className="stories">
            {STORIES.map(([t, p]) => (
              <li key={t}>
                <h2>{t}</h2>
                <p>{p}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <section className="band tint">
        <div className="wrap">
          <h2>Următoarea poveste are nevoie de tine</h2>
          <p className="actions">
            <a className="btn" href="/sustine">
              Susține ACDB
            </a>
            <a className="btn btn-line" href="/stiri/centru-reabilitare">
              Noutăți de la Centru
            </a>
          </p>
        </div>
      </section>
    </>
  )
}
