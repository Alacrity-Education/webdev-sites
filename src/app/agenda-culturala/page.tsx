import { EventGroups } from '@/site/components/Events'
import { Festivals } from '@/site/components/Festivals'
import { Ext, PageHead } from '@/site/components/ui'
import { events } from '@/site/content'
import { ARCHIVE, CHECKED, FACEBOOK } from '@/site/facts'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  '/agenda-culturala',
  'Agenda culturală',
  'Concerte, recitaluri, festivaluri, lansări de carte și expoziții ale Centrului Cultural „Chira Chiralina” Brăila.',
)

export default async function Agenda() {
  return (
    <>
      <PageHead
        lead="Concerte, recitaluri folk, festivaluri, lansări de carte și expoziții, la Casa Goangă și în oraș."
        title="Agenda culturală"
      />
      <section className="band">
        <div className="wrap">
          <h2>Urmează</h2>
          <EventGroups checked={CHECKED} events={await events()} facebook={FACEBOOK} limit={15} />
        </div>
      </section>
      <section className="band tint" id="festivaluri">
        <div className="wrap">
          <h2>Festivaluri și concursuri</h2>
          <Festivals />
        </div>
      </section>
      <section className="band" id="arhiva">
        <div className="wrap">
          <h2>Arhiva pe ani</h2>
          <p>Evenimentele mai vechi sunt pe site-ul oficial, începând cu 2014.</p>
          <ul className="years">
            {ARCHIVE.map(([y, href]) => (
              <li key={y}>
                <Ext href={href}>{y}</Ext>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
