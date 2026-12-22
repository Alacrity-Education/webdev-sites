import React from 'react'
import { getPhoto } from '@/site/content'
import { pageMeta } from '@/site/meta'
import { FITAB, OFFICIAL } from '@/site/nav'
import { Docs, Ext, PageHead, Section, Todo } from '@/site/parts'
import { Pic } from '@/site/Pic'

export const metadata = pageMeta(
  '/festival',
  'Festivalul „Povești”',
  'Festivalul Internațional de Teatru „Povești” din Alba Iulia: ediția a XIX-⁠a, 16–22 mai 2026, program pe zile și edițiile din trecut.',
)

/** Theatre, circus, dance and concerts from the festival's own programme. [hour, title, kind, place] */
const DAYS: { day: string; items: [string, string, string, string][] }[] = [
  { day: 'Sâmbătă, 16 mai', items: [
    ['12:00', 'Zaharașka și zăpada uitată', 'pentru întreaga familie', 'Teatrul „Prichindel”'],
    ['17:00', 'Harap Alb', 'pentru întreaga familie', 'Casa de Cultură a Studenților'],
    ['19:00', 'Trei generații', 'teatru', 'Casa de Cultură a Sindicatelor'],
  ] },
  { day: 'Duminică, 17 mai', items: [
    ['11:00', 'Magia păpușilor', 'păpuși și marionete gigant, și la 17:00', 'Alba Mall'],
    ['12:00', 'Bunul Promoroacă', 'pentru întreaga familie', 'Alba Mall'],
    ['13:00', 'Balerina’s Dream', 'spectacol stradal, și la 20:30', 'Alba Mall'],
    ['18:00', 'Strada Baloanelor de Săpun nr. 10', 'baloane de săpun', 'Alba Mall'],
    ['18:30', 'Punguța cu doi bani', 'pentru întreaga familie', 'Alba Mall'],
    ['19:30', 'O gheară de ajutor', 'pentru întreaga familie', 'Alba Mall'],
  ] },
  { day: 'Luni, 18 mai', items: [
    ['11:00', 'Mica sirenă', 'pentru copii', 'Teatrul „Prichindel”'],
    ['11:00', 'Sânziana și Pepelea', 'pentru copii', 'Casa de Cultură a Studenților'],
    ['18:00', 'Fă tu primul pas', 'teatru', 'Casa de Cultură a Studenților'],
    ['19:30', 'Ierbar', 'teatru', 'Casa de Cultură a Sindicatelor'],
  ] },
  { day: 'Marți, 19 mai', items: [
    ['11:00', 'Neghiniță', 'pentru copii', 'Teatrul „Prichindel”'],
    ['17:00', 'Domnișoara Iulia', 'teatru', 'Casa de Cultură a Studenților'],
    ['19:00', 'Spiritul de familie', 'teatru', 'Casa de Cultură a Sindicatelor'],
  ] },
  { day: 'Miercuri, 20 mai', items: [
    ['11:00', 'Katastrofa Rock & Friends', 'non-verbal, pentru copii', 'Teatrul „Prichindel”'],
    ['18:00', 'Omen', 'dans contemporan', 'Teatrul „Prichindel”'],
    ['19:00', 'Mândrie și prejudecată (Un fel de)', 'teatru', 'Casa de Cultură a Sindicatelor'],
  ] },
  { day: 'Joi, 21 mai', items: [
    ['11:00', 'Albă ca Zăpada', 'pentru copii', 'Casa de Cultură a Sindicatelor'],
    ['17:00', 'Deșteptarea', 'pentru adolescenți', 'Teatrul „Prichindel”'],
    ['19:30', 'Don Quijote', 'teatru', 'Casa de Cultură a Studenților'],
  ] },
  { day: 'Vineri, 22 mai', items: [
    ['11:00', 'Cartea junglei', 'pentru copii', 'Casa de Cultură a Studenților'],
    ['11:00', 'Cipi, piticul uriaș', 'pentru copii', 'Teatrul „Prichindel”'],
    ['17:00', 'Tangueando, Călătoria Titei', 'teatru-circ', 'Teatrul „Prichindel”'],
    ['18:30', 'Regina Nopții', 'teatru', 'Casa de Cultură a Sindicatelor'],
    ['21:00', 'Lucian Ban – piano solo', 'concert', 'Depozitul de Ceramică Veche'],
  ] },
]

const yt = (id: string) => `https://www.youtube.com/watch?v=${id}`

export default async function Festival() {
  const [street, hall, banner] = await Promise.all([getPhoto(7), getPhoto(8), getPhoto(9)])
  return (
    <>
      <PageHead title="Festivalul Internațional de Teatru „Povești”">
        <p>O săptămână de teatru la Alba Iulia, pentru copii, tineri și adulți, organizată de teatru în luna mai.</p>
        <p className="buttons">
          <Ext className="btn" href={FITAB}>
            Site-{'\u2060'}ul festivalului
          </Ext>
        </p>
      </PageHead>
      <Section>
        <div className="split">
          <Pic photo={street} sizes="(min-width: 768px) 50vw, 90vw" />
          <div>
            <h2>Ediția următoare</h2>
            <Todo>datele ediției din 2027. Nu erau publicate la 22 decembrie 2026.</Todo>
            <h2>Cum a început</h2>
            <p>
              Festivalul a pornit în 2006, cu deviza „joacă-te și învață”, și a fost gândit pentru comunitatea din Alba. În
              2018 a primit Premiul special al Senatului UNITER. Este susținut financiar de Consiliul Județean Alba.
            </p>
          </div>
        </div>
      </Section>
      <Section title="Ediția a XIX-⁠a, 16–22 mai 2026" tint>
        <p>
          Festivalul a anunțat peste 47 de evenimente: spectacole în sală și în aer liber, dans contemporan, teatru-circ,
          expoziții, ateliere, conferințe, lansări de carte și concerte. Mai jos sunt spectacolele și concertul din
          program.
        </p>
        <Pic photo={banner} sizes="(min-width: 1180px) 1180px, 90vw" className="wide" />
        <div className="days">
          {DAYS.map((d) => (
            <section key={d.day}>
              <h3>{d.day}</h3>
              <ul>
                {d.items.map(([time, title, kind, place]) => (
                  <li key={time + title}>
                    <span className="time">{time}</span>
                    <span>
                      <strong>{title}</strong>, {kind}
                      <small>{place}</small>
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
        <p className="more">
          <Ext href={`${FITAB}program-festival/`}>Programul complet, cu distribuții și descrieri</Ext>
        </p>
      </Section>
      <Section>
        <div className="split">
          <div>
            <h2>Bilete la festival</h2>
            <p>
              În 2026, prețurile au fost cele obișnuite ale teatrului: 8 lei pentru copii și elevi, 15 lei pentru
              studenți și pensionari, 35 de lei pentru adulți. Biletele s-au vândut online, la casieria teatrului și la
              Casa de Cultură a Sindicatelor.
            </p>
            <p>
              <Ext href={`${FITAB}bilete/`}>Pagina de bilete a festivalului</Ext>
            </p>
          </div>
          <Pic photo={hall} sizes="(min-width: 768px) 50vw, 90vw" />
        </div>
      </Section>
      <Section title="Edițiile din trecut" tint>
        <Docs
          items={[
            { label: 'Fotografii 2026', href: `${FITAB}galerie-foto-2026/` },
            { label: 'Fotografii 2025', href: `${FITAB}galerie-foto-2025/` },
            { label: 'Fotografii 2024', href: `${FITAB}galerie-foto-2024/` },
            { label: 'Fotografii 2019', href: `${FITAB}galerie-foto-2019/` },
            { label: 'Film: ediția a XVIII-⁠a, 17–23 mai 2025', href: yt('MlDUU-mHlRg') },
            { label: 'Film: ediția a XVII-⁠a, 19–25 mai 2024', href: yt('uRWRng-8tY4') },
            { label: 'Film: ediția a XVI-⁠a, 14–20 mai 2023', href: yt('LvaquHM-iyQ') },
            { label: 'Film: ediția a XV-⁠a, 15–21 mai 2022', href: yt('19bHH2zi1W4') },
            { label: 'Afișele din 2006–2025', href: `${OFFICIAL}wp-content/uploads/2026/01/Afise-2006-2025.jpg` },
          ]}
        />
      </Section>
    </>
  )
}
