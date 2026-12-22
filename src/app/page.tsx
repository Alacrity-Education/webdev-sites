import React from 'react'
import { getPhotos, getProgramme, getShows } from '@/site/content'
import { Desk } from '@/site/Desk'
import { pageMeta } from '@/site/meta'
import { READ, RESERVATIONS } from '@/site/nav'
import { Section } from '@/site/parts'
import { PHOTO } from '@/site/photos'
import { Pic } from '@/site/Pic'
import { Month, NextLine } from '@/site/Programme'
import { ShowCards } from '@/site/ShowCards'

export const metadata = pageMeta(
  '/',
  null,
  'Programul, spectacolele, prețurile biletelor și evenimentele Teatrului „Tudor Vianu” din Giurgiu.',
)

export default async function Home() {
  const [items, shows, [hero, play, house, santa, building]] = await Promise.all([
    getProgramme(),
    getShows(),
    getPhotos([PHOTO.hero, PHOTO.play1, PHOTO.h23a, PHOTO.m23a, PHOTO.building]),
  ])
  const newest = ['oscar-si-tanti-roz', 'bremen-superstar', 'reparati-va-rog-miracolul', 'tartuffe']
  return (
    <>
      <section className="hero">
        <Pic photo={hero!} sizes="(min-width: 900px) 65vw, 100vw" eager />
        <div className="hero-text">
          <h1>Teatrul Tudor Vianu</h1>
          <p className="motto">
            Teatru. Casă de artiști. Viață. Dacă n-{'\u2060'}ai fost pe la noi… vino!
          </p>
          <p className="buttons">
            <a className="btn light" href="/program">
              Vezi programul
            </a>
            <a className="btn line" href="/bilete">
              Bilete și prețuri
            </a>
          </p>
          <NextLine items={items} />
        </div>
      </section>

      <Section title="Programul lunii decembrie 2026">
        <Month items={items.filter((i) => i.date.startsWith('2026-12'))} />
        <p className="soft" style={{ marginTop: '1rem' }}>
          După afișul lunii și calendarul de evenimente de pe site-{'\u2060'}ul oficial, citite la {READ}.
        </p>
        <p className="more">
          <a href="/program">Toate datele din toamnă</a>
        </p>
      </Section>

      <Section title="Cele mai noi premiere" tint>
        <ShowCards shows={newest.map((n) => shows.find((s) => s.slug === n)!)} />
        <p className="more">
          <a href="/spectacole#adulti">Spectacole pentru adulți și tineri</a>
          <a href="/spectacole#copii">Spectacole pentru copii</a>
        </p>
      </Section>

      <Section title="Bilete">
        <div className="two">
          <div>
            <Desk />
            <p>
              Rezervări: <a href={RESERVATIONS.href}>{RESERVATIONS.label}</a>, luni–vineri, 08:00–16:30.
            </p>
          </div>
          <div>
            <table className="hours">
              <caption>Prețuri</caption>
              <tbody>
                <tr>
                  <th scope="row">Adulți și tineri, bilet întreg</th>
                  <td>35 lei</td>
                </tr>
                <tr>
                  <th scope="row">Elevi și studenți</th>
                  <td>15 lei</td>
                </tr>
                <tr>
                  <th scope="row">Pensionari</th>
                  <td>20 lei</td>
                </tr>
                <tr>
                  <th scope="row">Spectacole pentru copii</th>
                  <td>12 lei copilul, 15 lei adultul</td>
                </tr>
                <tr>
                  <th scope="row">Premieră</th>
                  <td>40 lei</td>
                </tr>
              </tbody>
            </table>
            <p className="soft">Sursa: pagina „Bilete” a teatrului, citită la {READ}.</p>
            <p className="more">
              <a href="/bilete">Cum cumperi bilete</a>
              <a href="/regulament">Regulament pentru spectatori</a>
            </p>
          </div>
        </div>
      </Section>

      <Section title="Festival și evenimente" tint>
        <ul className="cards wide">
          <li className="card">
            <Pic photo={play!} sizes="(min-width: 640px) 380px, 90vw" alt="" />
            <h3>
              <a href="/play-giurgiu">Play Giurgiu</a>
            </h3>
            <p>Festival de film și animație pentru publicul tânăr. Ediția a treia a fost anunțată pentru 26–28 iunie 2026.</p>
          </li>
          <li className="card">
            <Pic photo={house!} sizes="(min-width: 640px) 380px, 90vw" alt="" />
            <h3>
              <a href="/halloween">Halloween: Casa Groazei</a>
            </h3>
            <p>În seara de 31 octombrie, teatrul devine casă bântuită. În 2026 a fost anunțată între 17:30 și 20:00, cu bilet de 50 de lei.</p>
          </li>
          <li className="card">
            <Pic photo={santa!} sizes="(min-width: 640px) 380px, 90vw" alt="" />
            <h3>
              <a href="/mos-craciun">Casa lui Moș Crăciun</a>
            </h3>
            <p>Ateliere și scrisori către Moșul, în foaier. În 2026, evenimentul a fost programat pe 18 decembrie.</p>
          </li>
        </ul>
      </Section>

      <Section>
        <div className="split">
          <Pic photo={building!} sizes="(min-width: 900px) 570px, 90vw" />
          <div>
            <h2>Un teatru pentru copii, tineri și adulți</h2>
            <p>
              Teatrul prezintă producții proprii și spectacole invitate: comedie, teatru documentar, adaptări după clasici
              ai literaturii române și texte ale autorilor străini contemporani. Joacă și în stradă, și în școli.
            </p>
            <p>Clădirea de pe strada Mircea cel Bătrân a fost inaugurată în 1966, ca Casă de Cultură a orașului.</p>
            <p className="more">
              <a href="/istoric">Istoric</a>
              <a href="/echipa">Echipa</a>
              <a href="/contact">Contact</a>
            </p>
          </div>
        </div>
      </Section>

      <Section title="Informații publice" tint>
        <ul className="plain more" style={{ marginTop: 0 }}>
          <li>
            <a href="/anunturi">Anunțuri</a>
          </li>
          <li>
            <a href="/posturi-vacante">Posturi vacante</a>
          </li>
          <li>
            <a href="/transparenta">Documente, bugete și rapoarte</a>
          </li>
          <li>
            <a href="/transparenta#formulare">Solicitare în baza Legii 544/2001</a>
          </li>
        </ul>
      </Section>
    </>
  )
}
