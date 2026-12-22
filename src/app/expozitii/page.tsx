import { EventCard } from '@/site/components/Events'
import { Docs, Ext, PageHead } from '@/site/components/ui'
import { events } from '@/site/content'
import { EXHIBITIONS, OFFICIAL } from '@/site/facts'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  '/expozitii',
  'Expoziții',
  'Expoziții de fotografie etnografică, icoane și artă plastică organizate de Centrul „Tradiții Clujene”.',
)

export default async function Exhibitions() {
  const mine = (await events()).filter((e) => e.kind === 'Expoziție')
  return (
    <>
      <PageHead lead="Fotografie etnografică din arhiva Centrului, icoane pe sticlă, artă plastică." title="Expoziții" />
      <div className="wrap band with-side wide-side">
        <div>
          <h2>Expoziții din anii trecuți</h2>
          <Docs items={EXHIBITIONS} />
          <p className="more">
            <Ext href={`${OFFICIAL}/nou/expozitii/`}>Arhiva completă</Ext>
          </p>
        </div>
        <aside>
          <h2>În 2026</h2>
          <ul className="cards one">
            {mine.map((e) => (
              <EventCard e={e} key={e.slug} />
            ))}
          </ul>
          <p>
            În fiecare toamnă, fotografiile concursului <a href="/f-de">F-⁠DE</a> au expoziția lor.
          </p>
        </aside>
      </div>
    </>
  )
}
