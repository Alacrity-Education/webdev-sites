import { EventGroups } from '@/site/components/Events'
import { Ext, PageHead } from '@/site/components/ui'
import { events } from '@/site/content'
import { CHECKED, OFFICIAL } from '@/site/facts'
import { toCard } from '@/site/lib/events'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  '/evenimente',
  'Evenimente',
  'Evenimentele Centrului Cultural Sighetu Marmației: ce urmează și ce a avut loc în 2026, de la „Marmația” la „Paști în Maramureș”.',
)

export default async function EventsPage() {
  return (
    <>
      <PageHead title="Evenimente">
        <p>
          <a href="/calendar-evenimente">Vezi și calendarul întregului an 2026</a>
        </p>
      </PageHead>
      <section className="band">
        <div className="wrap">
          <EventGroups checked={CHECKED} events={(await events()).map(toCard)} />
          <p className="more">
            <Ext href={`${OFFICIAL}/evenimente`}>
              Toate articolele și fotografiile, pe site-ul oficial
            </Ext>
          </p>
        </div>
      </section>
    </>
  )
}
