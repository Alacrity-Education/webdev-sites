import { EventRow, Ext, PageHead } from '@/components/Parts'
import { getEvents } from '@/site/data'
import { pageMeta } from '@/site/meta'

export const generateMetadata = () => pageMeta('evenimente')

export default async function Page() {
  const events = await getEvents()
  return (
    <>
      <PageHead title="Evenimente" lead="Vernisaje, drumeții, concerte și ateliere din 2026." />
      <section className="section wrap">
        <p>În decembrie 2026 nu este anunțat niciun eveniment viitor. Programul de sărbători, până la 10 ianuarie 2027, este la <a href="/program-si-tarife">Program și tarife</a>.</p>
        <div className="events">{events.map((e) => <EventRow key={e.id} e={e} level={2} />)}</div>
        <p className="source">Aici este o selecție. Toate evenimentele, din 2010 încoace, sunt în <Ext href="https://www.muzeuminbm.ro/category/evenimente/">arhiva de pe site-ul oficial</Ext>.</p>
      </section>
    </>
  )
}
