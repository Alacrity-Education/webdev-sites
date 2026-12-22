import React from 'react'
import { getPhotos } from '@/site/content'
import { pageMeta } from '@/site/meta'
import { OFFICIAL, READ } from '@/site/nav'
import { Ext, Facts, PageHead, Section, Todo } from '@/site/parts'
import { PHOTO } from '@/site/photos'
import { Gallery, Pic } from '@/site/Pic'
import { Edition } from '@/site/Programme'

export const metadata = pageMeta(
  '/play-giurgiu',
  'Play Giurgiu',
  'Play Giurgiu, festival de film și animație pentru publicul tânăr: edițiile din 2026, 2025 și 2024.',
)

export default async function Page() {
  const [art, ...photos] = await getPhotos([
    PHOTO.play26, PHOTO.play1, PHOTO.play2, PHOTO.play4, PHOTO.play3, PHOTO.play5, PHOTO.play6,
  ])
  return (
    <>
      <PageHead title="Play Giurgiu">
        <p>Festival de film și animație pentru publicul tânăr, organizat de Asociația Animest și Teatrul „Tudor Vianu”.</p>
        <p className="more">
          <a href="#editia-2026">2026</a>
          <a href="#editia-2025">2025</a>
          <a href="#editia-2024">2024</a>
          <Ext href="https://playgiurgiu.ro/">playgiurgiu.ro</Ext>
        </p>
      </PageHead>
      <Section title="Play Giurgiu 2026, ediția a treia" id="editia-2026">
        <div className="split" style={{ alignItems: 'start' }}>
          <Pic photo={art!} sizes="(min-width: 900px) 570px, 90vw" eager />
          <div>
            <p>
              <Edition from="2026-06-26" to="2026-06-28" />
            </p>
            <Facts
              items={[
                ['Când', 'Anunțată pentru 26–28 iunie 2026'],
                ['Unde', 'Sala Mică a teatrului și Esplanada'],
                ['Acces', 'În sală, cu bilet de pe eventbook.ro. Pe Esplanadă, gratuit'],
                ['Program', 'Filme, ateliere, discuții, standul Cărturești'],
                ['Telefon festival', <a key="t" href="tel:+40722595638">0722 595 638</a>],
              ]}
            />
          </div>
        </div>
        <p style={{ marginTop: '1.5rem' }}>
          Finanțat de Centrul Național al Cinematografiei, sponsor principal Groupama, sprijinit de Consiliul Județean Giurgiu și
          Primăria Giurgiu.
        </p>
        <Todo>programul ediției din 2026 și un bilanț. La {READ}, pagina teatrului avea doar anunțul dinainte de festival.</Todo>
      </Section>
      <Section title="Play Giurgiu 2025, ediția a doua" id="editia-2025" tint>
        <p>
          <Edition from="2025-06-27" to="2025-06-29" /> 27–29 iunie 2025
        </p>
        <p>
          Trei zile de producții noi, românești și străine, scurtmetraje, ateliere de animație și întâlniri cu artiști și
          realizatori de film, pe esplanada, în sălile și în foaierul teatrului.
        </p>
        <Gallery photos={photos} />
        <p className="more">
          <Ext href={`${OFFICIAL}/play-giurgiu-2025`}>Pagina ediției, cu toate fotografiile</Ext>
        </p>
      </Section>
      <Section title="Play Giurgiu 2024, prima ediție" id="editia-2024">
        <p>
          <Edition from="2024-09-13" to="2024-09-15" /> 13–15 septembrie 2024
        </p>
        <ul className="list">
          <li>Producții noi, cu bilete de la 12 lei.</li>
          <li>Scurtmetraje în aer liber, cu intrare gratuită.</li>
          <li>Ateliere de animație pentru copii de 6–14 ani.</li>
          <li>„Teatrul Altfel”, spectacol-concurs interactiv de improvizație.</li>
        </ul>
        <p className="more">
          <Ext href={`${OFFICIAL}/post/program-play-giurgiu`}>Programul ediției din 2024</Ext>
          <Ext href={`${OFFICIAL}/play-giurgiu`}>Pagina ediției</Ext>
        </p>
      </Section>
    </>
  )
}
