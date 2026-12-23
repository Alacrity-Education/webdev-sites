import { Call } from '@/components/Call'
import { PageHead } from '@/components/RenderPage'
import { StockCard } from '@/components/StockCard'
import { getCatalog, getStock } from '@/data/site'
import { pageMetadata } from '@/utilities/siteMetadata'

export const metadata = pageMetadata({
  slug: 'utilaje-pe-stoc',
  title: 'Utilaje pe stoc',
  meta: { description: 'Tractoare, pluguri, cultivatoare, semănători, mașini de erbicidat, distribuitoare de îngrășăminte și cisterne la Agro Universal, Carei. Confirmați telefonic disponibilitatea.' },
})

export default async function Stock() {
  const [catalog, stock] = await Promise.all([getCatalog(), getStock()])
  const groups = catalog.map((c) => ({ c, items: stock.filter((s) => s.category === c.slug) })).filter((g) => g.items.length)
  // The company's own order puts tractors first, then tillage, seeders, sprayers, feeding, fertilising and tankers.
  groups.sort((a, b) => a.items[0]!.id - b.items[0]!.id)
  return (
    <>
      <PageHead
        hero={{
          title: 'Utilaje pe stoc',
          lead: 'Sunați înainte de drum, ca să confirmați disponibilitatea și prețul. Pentru anumite tipuri de utilaje acordăm și finanțare.',
        }}
      />
      <div className="section">
        <div className="wrap">
          <nav aria-label="Categorii pe această pagină" className="chips">
            <ul>
              {groups.map(({ c }) => (
                <li key={c.slug}>
                  <a href={`#${c.slug}`}>{c.label}</a>
                </li>
              ))}
            </ul>
          </nav>
          {groups.map(({ c, items }) => (
            <section className="maker" id={c.slug} key={c.slug}>
              <h2>{c.title}</h2>
              <ul className="stock-grid">
                {items.map((s) => (
                  <StockCard item={s} key={s.slug} level="h3" />
                ))}
              </ul>
            </section>
          ))}
          <Call />
        </div>
      </div>
    </>
  )
}
