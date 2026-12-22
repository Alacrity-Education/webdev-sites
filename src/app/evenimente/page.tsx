import { EventGroups } from '@/site/components/Events'
import { Ext, PageHead } from '@/site/components/ui'
import { events } from '@/site/content'
import { CHECKED, FACEBOOK, OFFICIAL } from '@/site/facts'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  '/evenimente',
  'Manifestări',
  'Spectacole, concerte, sărbători și obiceiuri organizate de Centrul „Tradiții Clujene” în Cluj-⁠Napoca și în satele județului.',
)

export default async function EventsPage() {
  return (
    <>
      <PageHead lead="Spectacole, concerte, sărbători și obiceiuri, în Cluj-⁠Napoca și în satele județului." title="Manifestări" />
      <div className="wrap band">
        <h2>Urmează</h2>
        <EventGroups checked={CHECKED} events={await events()} facebook={FACEBOOK} />
        <p className="more">
          <Ext href={`${OFFICIAL}/nou/manifestari/`}>Arhiva manifestărilor din anii trecuți</Ext>
        </p>
      </div>
    </>
  )
}
