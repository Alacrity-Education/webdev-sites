import { EventGroups } from '@/site/components/Events'
import { PageHead } from '@/site/components/ui'
import { events } from '@/site/content'
import { CHECKED, FACEBOOK, PHONE } from '@/site/facts'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  '/evenimente',
  'Concerte și bilete',
  'Concerte, festivaluri și concursuri ale Centrului Județean de Cultură Dâmbovița și de unde se cumpără bilete.',
)

export default async function Events() {
  return (
    <>
      <PageHead lead="Concerte, festivaluri și concursuri, la Târgoviște și în județ." title="Concerte și bilete" />
      <section className="band">
        <div className="wrap">
          <h2>Urmează</h2>
          <EventGroups checked={CHECKED} events={await events()} facebook={FACEBOOK} limit={99} />
        </div>
      </section>
      <section className="band tint">
        <div className="wrap prose">
          <h2>De unde se cumpără bilete</h2>
          <p>
            Pentru cel mai recent concert cu bilete, Concertul de Crăciun din 8 decembrie 2026, afișul anunța vânzarea
            la sediul centrului, Str. Al. Ioan Cuza nr. 15, Târgoviște, la prețul de 30 de lei.
          </p>
          <p>
            Sediul este deschis luni–vineri, 8:00–⁠16:00. Pentru bilete la concertele viitoare sună la{' '}
            <a href={PHONE.href}>{PHONE.label}</a>.
          </p>
          <p className="more">
            <a href="/programul-anual">Vezi programul anual</a>
          </p>
        </div>
      </section>
    </>
  )
}
