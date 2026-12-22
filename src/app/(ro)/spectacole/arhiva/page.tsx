import React from 'react'
import { pageMeta } from '@/site/meta'
import { OFFICIAL } from '@/site/nav'
import { Ext, PageHead, Section } from '@/site/parts'

export const metadata = pageMeta('/spectacole/arhiva', 'Arhivă', 'Spectacole din trecut ale Teatrului de Păpuși „Prichindel” Alba Iulia.')

const SHOWS = [
  ['Povești în parc', 'Decebal Marin', '5+', '50 min', 'povesti-in-parc', 'Spectacol non-verbal cu marionete, despre întâlnirile dintr-un parc.'],
  ['Pasărea Măiastră', 'Gabriel Apostol', '5+', '50 min', 'pasarea-maiastra', 'După Petre Ispirescu, cu măști și păpuși de tip wayang.'],
  ['Cine va păzi clopoțeii?', 'Teodora Popa', '3+', '55 min', 'cine-va-pazi-clopoteii', 'Adaptare după Viorica Huber Rogoz, cu muzică și multă culoare.'],
  ['După melci', 'Cristian Pepino', '7+', '40 min', 'dupa-melci', 'Un spectacol în care imaginea și muzica spun mai mult decât cuvintele.'],
  ['Prințesa Zulufina', 'Cristian Pepino', '4+', '45 min', 'printesa-zulufina', 'Inspirat dintr-o poveste a baronesei d’Aulnay.'],
  ['Universul din lanterna magică', 'Radu Dinulescu', '8+', '45 min', 'universul-din-laterna-magica', 'Spectacol non-verbal cu actori, păpuși și mașinării.'],
  ['Zulenka', 'Cristian Pepino', '4+', '55 min', 'zulenka', 'O istorie fără violență, inspirată de creația baronesei Orczy.'],
]

export default function Archive() {
  return (
    <>
      <PageHead title="Arhivă">
        <p>Spectacole care nu mai sunt în repertoriul curent.</p>
      </PageHead>
      <Section>
        <ul className="rows">
          {SHOWS.map(([title, director, age, time, slug, text]) => (
            <li key={slug}>
              <h2>
                <Ext href={`${OFFICIAL}spectacol/${slug}/`}>{title}</Ext>
              </h2>
              <p>{text}</p>
              <p className="note">
                Regia: {director}. {age}, {time}.
              </p>
            </li>
          ))}
        </ul>
        <p className="more">
          <a href="/spectacole">Repertoriu curent</a>
        </p>
      </Section>
    </>
  )
}
