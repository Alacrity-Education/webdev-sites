import { CountyMap } from '@/components/CountyMap'
import { Card, PageHead } from '@/components/Parts'
import { getLocations, GROUPS } from '@/site/data'
import { pageMeta } from '@/site/meta'

export const generateMetadata = () => pageMeta('muzee')

export default async function Museums() {
  const locations = await getLocations()
  return (
    <>
      <PageHead title="Muzee în județul Vâlcea" lead="Trei muzee în Râmnicu Vâlcea și cinci în județ, de la Bujoreni la Drăgășani." />
      <div className="wrap section museums">
        <div>
          {(Object.keys(GROUPS) as (keyof typeof GROUPS)[]).map((g) => (
            <section key={g} id={g}>
              <h2>{GROUPS[g]}</h2>
              <div className="cards cards-3">{locations.filter((l) => l.group === g).map((l) => <Card key={l.slug} l={l} />)}</div>
            </section>
          ))}
        </div>
        <CountyMap locations={locations} />
      </div>
    </>
  )
}
