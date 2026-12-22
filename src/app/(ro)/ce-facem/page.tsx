import React from 'react'
import { PageHead, Pic } from '@/site/components/ui'
import { photo } from '@/site/content'
import { CENTRE } from '@/site/facts'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta('/ce-facem', 'Ce facem', 'Domeniile în care lucrează ACDB: carnivore, arii protejate, reabilitarea faunei, agricultură, ecoturism și educație.')

const WORK: { title: string; photo: number; text: string; links: [string, string][] }[] = [
  {
    title: 'Conservarea speciilor de carnivore',
    photo: 28,
    text: 'Lucrăm pentru populații sănătoase de carnivore în mediul sălbatic. Colectăm și analizăm date despre starea lor de conservare, promovăm soluții pentru o mai bună coexistență cu oamenii și informăm publicul despre rolul lor în ecosisteme.',
    links: [['Specii cheie', '/specii-cheie']],
  },
  {
    title: 'Prezervarea ariilor protejate',
    photo: 14,
    text: 'Derulăm inițiative pentru ariile protejate cheie, atât pentru specii, cât și pentru comunitățile locale. Ariile protejate sunt cel mai bun instrument pentru protecția resurselor biologice de care depinde și prosperitatea oamenilor din jur.',
    links: [['Arii protejate', '/arii-protejate']],
  },
  {
    title: 'Centrul pentru Reabilitarea Faunei Sălbatice',
    photo: 57,
    text: 'Înființat de ACDB în 2007, în Pădurea Petrești, lângă Focșani. Aici sunt adăpostite, tratate și reabilitate animale sălbatice aflate în dificultate, ca să fie apoi eliberate în mediul lor natural.',
    links: [['Despre Centru', CENTRE]],
  },
  {
    title: 'Menținerea biodiversității pe terenurile agricole',
    photo: 23,
    text: 'Avem nevoie de agricultură și de produse sănătoase, iar cel mai bun barometru pentru sănătatea lor este biodiversitatea de pe terenurile cultivate.',
    links: [
      ['Biodiversitatea și agricultura', '/proiecte/biodiversitatea-si-agricultura'],
      ['Agricultură bazată pe natură', '/proiecte/agricultura-bazata-pe-natura-in-arii-naturale-protejate'],
    ],
  },
  {
    title: 'Dezvoltarea ecoturismului',
    photo: 12,
    text: 'Sprijinim comunitățile din Munții Carpați prin promovarea unui turism responsabil, bazat pe valorile naturale, care contribuie la conservarea naturii și a faunei sălbatice.',
    links: [
      ['Wild Carpathia Adventure', '/proiecte/wild-carpathia-adventure'],
      ['Traseele de bicicletă din Putna-Vrancea', '/proiecte/biciclete-comunitati-si-natura-in-putna-vrancea-vizitare-responsabila-si-educatie-pentru-conservare'],
    ],
  },
  {
    title: 'Educație și conștientizare',
    photo: 26,
    text: 'Prin inițiativele de educație și conștientizare vrem să contribuim la atitudini și comportamente pro-natură în comunitățile locale și în rândul publicului larg.',
    links: [['Recomandări', '/stiri/recomandari']],
  },
]

export default async function Page() {
  const items = await Promise.all(WORK.map(async (w) => ({ ...w, pic: await photo(w.photo) })))
  return (
    <>
      <PageHead lead="Lucrăm în șase domenii, de la monitorizarea carnivorelor mari la educație." title="Ce facem">
        <p className="actions">
          <a className="btn" href="/proiecte">
            Vezi proiectele
          </a>
        </p>
      </PageHead>
      <div className="band">
        <div className="wrap stack">
          {items.map((w) => (
            <section className="split" key={w.title}>
              <Pic className="shot" photo={w.pic} sizes="(min-width: 900px) 36rem, 100vw" />
              <div>
                <h2>{w.title}</h2>
                <p>{w.text}</p>
                <p className="more">
                  {w.links.map(([l, h]) => (
                    <a href={h} key={h}>
                      {l}
                    </a>
                  ))}
                </p>
              </div>
            </section>
          ))}
        </div>
      </div>
    </>
  )
}
