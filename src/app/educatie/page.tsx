import { EventCard } from '@/site/components/Events'
import { Docs, Ext, PageHead } from '@/site/components/ui'
import { events } from '@/site/content'
import { EMAIL, OFFICIAL } from '@/site/facts'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  '/educatie',
  'Educație',
  'Programul „Educație prin cultură”: ateliere, expoziții și cântec tradițional pentru copii și tineri din județul Cluj.',
)
const d = (label: string, slug: string, note?: string) => ({ label, href: `${OFFICIAL}/${slug}/`, note })

export default async function Education() {
  const mine = (await events()).filter((e) => e.edu)
  return (
    <>
      <PageHead lead="Programul „Educație prin cultură” îi aduce pe copii și tineri mai aproape de tradiții." title="Educație" />
      <section className="wrap band">
        <h2>În 2026</h2>
        <p>
          În 2026, programul s-⁠a concentrat asupra proiectelor pentru persoanele cu dizabilități. În Postul Paștelui,
          Centrul ține ateliere de decorare a ouălor pentru copiii și tinerii din județ.
        </p>
        <ul className="cards">
          {mine.map((e) => (
            <EventCard e={e} key={e.slug} />
          ))}
        </ul>
      </section>
      <section className="tint band">
        <div className="wrap">
          <h2>Din anii trecuți</h2>
          <div className="two">
            <Docs
              items={[
                d('Școala de vară „Micii Meșteri Mari”', 'scoala-de-vara-micii-mesteri-mari-2', '2024 și 2023'),
                d('Cultura tradițională în grădinițe', 'cultura-traditionala-in-gradinite-investitie-in-viitorul-traditiilor-clujene', 'Cântece și jocuri tradiționale, 2024'),
                d('Olimpiada „Meșteșuguri Artistice Tradiționale”', 'olimpiada-mestesuguri-artistice-traditionale', 'Faza județeană, 2024'),
                d('Ateliere de decorare a ouălor de Paști', 'atelier-de-tehnici-traditionale-de-decorare-a-oualor-de-pasti', 'Aprilie 2024'),
              ]}
            />
            <Docs
              items={[
                d('Ateliere de meșteșuguri la Muzeul Municipal Dej', 'ateliere-de-mestesuguri-la-muzeul-municipal-dej', 'August 2023'),
                d('Povestea frunzei', 'povestea-frunzei', 'Tradiții clujene în rândul elevilor, 2023'),
                d('Joc tradițional în rândul copiilor', 'joc-traditional-in-randul-copiilor', 'Festivalul Toamnei, 2022'),
                d('Copiii = viitorul tradițiilor clujene', 'copiii-viitorul', 'Meșteșuguri, filme etnografice și muzică, 2021'),
              ]}
            />
          </div>
          <p className="more">
            <Ext href={`${OFFICIAL}/educatie/`}>Toate proiectele educative</Ext>
          </p>
        </div>
      </section>
      <section className="wrap band">
        <h2>Pentru școli</h2>
        <p>
          Atelierele se organizează împreună cu școli și primării. Scrie la <a className="break" href={`mailto:${EMAIL}`}>{EMAIL}</a>.
        </p>
      </section>
    </>
  )
}
