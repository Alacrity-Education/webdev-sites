import React from 'react'
import { getPhoto } from '@/site/content'
import { FestList, type FestRow } from '@/site/Fest'
import { pageMeta } from '@/site/meta'
import { OFFICIAL } from '@/site/nav'
import { Docs, PageHead, Section, Todo } from '@/site/parts'
import { Pic } from '@/site/Pic'
import { Edition } from '@/site/Programme'

export const metadata = pageMeta(
  '/festivalul-de-studio',
  'Festivalul Internațional al Teatrului de Studio',
  'Festivalul Internațional al Teatrului de Studio de la Pitești: ediția a 29-a, 14–24 mai 2026, cu tema „Însingurare”.',
)

const ROWS: FestRow[] = [
  ['2026-05-14', 'Magazinul de jucării', 'După Sidonia Drăgușanu, regia Mihnea Chelaru. Teatrul „Alexandru Davila” Pitești. 40 de minute.', '/repertoriu/magazinul-de-jucarii'],
  ['2026-05-15', 'Albertine Sarrazin, fuga după gratii & disco', 'Regia Dominique Léandri și Philippe Codecco. Compania La Chaudière Intime, Grenoble, Franța. În limba franceză, cu supratitrare în română. 1 h 20 min.', 'albertine_sarrazin'],
  ['2026-05-16', 'Vivien Leigh: Ultima conferință de presă', 'De Marcy Lafferty, regia Liana Ceterchi. Teatrul Național „I. L. Caragiale”, București. 1 h 30 min.', 'vivian_leigh'],
  ['2026-05-17', 'Portretul Doamnei T.', 'De Ana-Maria Bamberger, regia Bogdan Cioabă. Teatrul „Alexandru Davila” Pitești. 1 h 10 min.', '/repertoriu/portretul-doamnei-t'],
  ['2026-05-19', 'Tot aici, anul viitor', 'De Bernard Slade, regia Cosmin Crețu. Teatrul de Artă Deva. 2 h.', 'tot_aici_anul_viitor'],
  ['2026-05-20', 'Omul care visa cu ochii deschiși', 'De Andrei Radu, regia autorului. Teatrul „Toma Caragiu”, Ploiești. 1 h 30 min.', 'omul_care_visa_cu_ochii_deschisi'],
  ['2026-05-21', 'Între noi e totul bine', 'De Dorota Masłowska, regia Slava Sambriș. Teatrul „Alexie Mateevici”, Chișinău. 1 h 50 min.', 'intre_noi_e_totul_bine'],
  ['2026-05-22', 'Trădarea lui Einstein', 'De Éric-Emmanuel Schmitt, regia Tudor Țepeneag. Teatrul Evreiesc de Stat, București. 1 h 30 min.', 'tradarea_lui_einstein'],
  ['2026-05-23', 'Mici crime conjugale', 'De Éric-Emmanuel Schmitt, regia Tania Drăghici. Teatrul Mic, București. 1 h 45 min.', 'mici_crime_conjugale'],
  ['2026-05-24', 'Oameni și șoareci', 'După John Steinbeck, regia Sorin Militaru. Teatrul „Alexandru Davila” Pitești. 1 h 45 min.', '/repertoriu/oameni-si-soareci'],
]

export default async function Page() {
  const stage = await getPhoto(4)
  return (
    <>
      <PageHead title="Festivalul Internațional al Teatrului de Studio">
        <p>
          Are loc în luna mai, în Sala Studio „Liviu Ciulei”. Continuă Reuniunea Studiourilor Teatrale, începută în 1980, și
          a fost reluat în 2001.
        </p>
      </PageHead>
      <Section title="Ediția a 29-a: „Însingurare”">
        <div className="split top-align wide-left">
          <div>
            <p className="edition">
              14–24 mai 2026, de la ora 19:00. Biletele au costat 50 de lei. <Edition from="2026-05-14" to="2026-05-24" />
            </p>
            <FestList rows={ROWS} />
          </div>
          <div className="stack">
            <Pic photo={stage} sizes="(min-width: 768px) 40vw, 100vw" />
            <Todo>data și tema ediției din 2027.</Todo>
          </div>
        </div>
      </Section>
      <Section title="Edițiile trecute" tint>
        <Docs
          items={[
            ['Ediția 2025, cu tema „Fragilitate”', `${OFFICIAL}/festivalul-international-al-teatrului-de-studio/`],
            ['Ediția 2024', `${OFFICIAL}/festivalul-international-al-teatrului-de-studio-2024/`],
            ['Ediția 2023', `${OFFICIAL}/festivalul-international-al-teatrului-de-studio-2023/`],
          ]}
        />
      </Section>
    </>
  )
}
