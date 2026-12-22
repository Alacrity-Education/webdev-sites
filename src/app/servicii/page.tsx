import type { Metadata } from 'next'
import React from 'react'
import { PageHead, Tel } from '@/components/Bits'
import { company } from '@/site/company'
import { services } from '@/site/services'

export const metadata: Metadata = {
  title: 'Servicii',
  description:
    'Diagnosticare electronică, întreținere, mecanică, tinichigerie și vopsitorie, electrică și măsurători de caroserie la Imaxim, în Ploiești.',
}

const List = ({ items }: { items: string[] }) => (
  <ul className="dots">
    {items.map((i) => (
      <li key={i}>{i}</li>
    ))}
  </ul>
)

const content: Record<string, React.ReactNode> = {
  diagnosticare: (
    <>
      <p>Se realizează diagnosticarea, reglarea și verificarea:</p>
      <List
        items={[
          'sistemelor de gestiune electronică a autovehiculelor',
          'aparatelor de comandă',
          'injecției motorului',
          'sistemelor ABS și ESP',
        ]}
      />
    </>
  ),
  intretinere: (
    <>
      <p>O bună întreținere ajută mașina să funcționeze la parametri optimi. La service puteți beneficia de:</p>
      <List
        items={[
          'Schimb de ulei',
          'Schimb de filtre: ulei, benzină, aer și polen',
          'Schimb de lichid și plăcuțe de frână',
          'Încărcare climă și service pentru instalații A/C',
          'Echipament electronic complet automat pentru instalații de aer condiționat',
        ]}
      />
    </>
  ),
  mecanica: (
    <>
      <p>Echipa Imaxim vă oferă consultanță și soluții pe loc pentru o gamă largă de probleme de mecanică.</p>
      <List
        items={[
          'Geometrie roți',
          'Motor, cutie, admisie aer',
          'Sistem de evacuare',
          'Sistem de frânare',
          'Sistem de suspensii, articulații și transmisie',
          'Articulații și rulmenți',
          'Transmisie, ambreiaj',
          'Sistem de alimentare',
          'Sistem de răcire a motorului',
          'Casetă de direcție (lichidul pentru servodirecție și reglajul geometriei nu sunt incluse în preț)',
          'Mecanism de distribuție',
          'Înlocuire kit de distribuție (curele, role întinzătoare și de ghidaj, pompă de apă)',
        ]}
      />
    </>
  ),
  tinichigerie: (
    <>
      <p>Imaxim execută lucrări de mecanică, tinichigerie și vopsitorie cu materiale profesionale de calitate.</p>
      <h3>Dotări</h3>
      <List
        items={[
          'Cabină de vopsitorie',
          'Banc de redresat caroserii',
          'Aparat de sudură în puncte și cu argon',
          'Elevatoare',
        ]}
      />
      <h3>Cum se vopsește</h3>
      <p>
        Mașina se pregătește pentru vopsire în stații speciale, cu filtre și grup de aspirație, ca să rămână curată și
        protejată.
      </p>
      <p>Echipamentele pneumatice de șlefuit sunt legate la grupul central de aspirație.</p>
      <p>Chitul și fullerul se usucă rapid și în profunzime, cu lămpi cu infraroșii.</p>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img alt="Element de caroserie vopsit albastru metalizat, lucios" height={255} loading="lazy" src="/foto/vopsitorie.webp" width={320} />
    </>
  ),
  electrica: (
    <List
      items={[
        'Diagnoza aparatului de comandă electrică generală',
        'Repararea instalației electrice',
        'Reparații de electromotoare',
        'Reparații de alternatoare',
      ]}
    />
  ),
  masuratori: (
    <>
      <p>Sistemul de măsurare a caroseriei:</p>
      <List
        items={[
          'este un sistem independent, cu precizie de măsurare mare',
          'permite măsurarea a 6 puncte simultan',
          'poate fi folosit cu orice echipament de îndreptare Blackhawk',
          'măsoară și punctele superioare ale caroseriei, prin rigle telescopice mobile',
          'are o trusă de accesorii pentru toate tipurile de puncte tehnologice',
          'are un set de calibre de măsurare',
        ]}
      />
    </>
  ),
}

export default function Services() {
  return (
    <>
      <PageHead title="Servicii">
        <p>Pentru orice marcă de mașină. Pentru o programare sau un preț, sunați la recepție.</p>
        <Tel className="button" to={company.booking}>
          Programări:{' '}
        </Tel>
      </PageHead>
      <div className="wrap sections">
        {services.map((s) => (
          <section id={s.id} key={s.id}>
            <h2>{s.title}</h2>
            <div>{content[s.id]}</div>
          </section>
        ))}
        <section>
          <h2>Inspecție tehnică periodică</h2>
          <div>
            <p>Stația ITP are program și tarife separate.</p>
            <a className="more" href="/itp">
              Program și tarife ITP
            </a>
          </div>
        </section>
      </div>
    </>
  )
}
