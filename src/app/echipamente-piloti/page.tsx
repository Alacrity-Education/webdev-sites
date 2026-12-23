import { ProductCard } from '@/components/Card'
import { Confirm } from '@/components/Confirm'
import { joined } from '@/components/Md'
import { PageHead } from '@/components/RenderPage'
import { getSubs, subId } from '@/data/site'
import { pageMetadata } from '@/utilities/siteMetadata'

export const metadata = pageMetadata({
  slug: 'echipamente-piloti',
  title: 'Echipamente pentru piloți din aviația militară',
  meta: { description: 'Combinezoane, șosete, mănuși și lenjerie Nomex, ghete de zbor, pantaloni anti-G, veste, plute și kituri de supraviețuire pentru piloți militari.' },
})

export default async function Pilots() {
  return (
    <>
      <PageHead hero={{ title: 'Echipamente pentru piloți din aviația militară', lead: 'Îmbrăcăminte de zbor, protecție anti-G și echipament de salvare și recuperare.' }} />
      <div className="band">
        <div className="wrap stack">
          {(await getSubs('piloti')).map((s) => (
            <section id={subId(s.title)} key={s.title}>
              <h2>{joined(s.title)}</h2>
              <ul className="cards">
                {s.categories.flatMap((c) => c.products.map((p, i) => <ProductCard id={i ? undefined : c.slug} key={p.id} level="h3" p={p} />))}
              </ul>
            </section>
          ))}
          <Confirm />
        </div>
      </div>
    </>
  )
}
