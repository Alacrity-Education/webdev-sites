import { EventRow, Ext, Missing, PageHead } from '@/components/Parts'
import { getEvents } from '@/site/data'
import { CHECKED, OFFICIAL, pageMeta } from '@/site/meta'

export const generateMetadata = () => pageMeta('evenimente')

export default async function Page() {
  const events = await getEvents()
  return (
    <>
      <PageHead title="Evenimente" lead="Târguri, conferințe, festivaluri și colinde, cele mai multe pe ulițele Muzeului Satului." />
      <section className="section wrap">
        <h2>Ce urmează</h2>
        <Missing><p>La {CHECKED}, calendarul oficial nu avea niciun eveniment viitor. Verificați <Ext href={`${OFFICIAL}/evenimente/`}>calendarul muzeului</Ext> înainte de vizită.</p></Missing>
      </section>
      <section className="section wrap">
        <h2>În 2026</h2>
        <div className="events">{events.map((e) => <EventRow key={e.id} e={e} />)}</div>
        <p className="actions"><Ext className="btn btn-line" href={`${OFFICIAL}/category/evenimente/`}>Arhiva evenimentelor</Ext></p>
      </section>
    </>
  )
}
