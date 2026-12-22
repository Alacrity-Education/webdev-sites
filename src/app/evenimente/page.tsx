import { EventFeature, Ext, PageHead } from '@/components/Parts'
import { getEvents, type Event } from '@/site/data'
import { CHECKED, FACEBOOK, pageMeta } from '@/site/meta'

export const generateMetadata = () => pageMeta('evenimente')

const Years = ({ events }: { events: Event[] }) =>
  [...new Set(events.map((e) => e.year))].map((y) => (
    <section key={y} className="year">
      <h3>{y}</h3>
      <ul>
        {events.filter((e) => e.year === y).map((e) => (
          <li key={e.id}>
            <span className="event-when">{e.when}</span>
            <span>
              <Ext href={e.url}>{e.title}</Ext>
              <small>{e.kind}{e.place && `, ${e.place}`}</small>
            </span>
          </li>
        ))}
      </ul>
    </section>
  ))

export default async function Events() {
  const events = await getEvents()
  const rest = events.slice(2)
  return (
    <>
      <PageHead title="Evenimente" lead="Expoziții temporare, lansări, conferințe și tabere de pictură." />
      <div className="wrap">
        <section className="section" id="viitoare">
          <h2>Evenimente viitoare</h2>
          <p>La {CHECKED}, pe site-ul muzeului nu era publicat niciun eveniment viitor. Noutățile pot apărea mai întâi pe <Ext href={FACEBOOK}>pagina de Facebook</Ext>.</p>
        </section>
        <section className="section" id="recente">
          <h2>Cele mai recente expoziții anunțate</h2>
          <div className="events">{events.slice(0, 2).map((e) => <EventFeature key={e.id} e={e} />)}</div>
        </section>
        <section className="section" id="arhiva">
          <h2>Arhiva</h2>
          <Years events={rest.filter((e) => e.year >= 2018)} />
          <details className="older">
            <summary>Evenimente din 2004–2017</summary>
            <Years events={rest.filter((e) => e.year < 2018)} />
          </details>
        </section>
      </div>
    </>
  )
}
