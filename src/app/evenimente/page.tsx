import { Agenda, EventGroups } from '@/site/components/Events'
import { PageHead, Todo } from '@/site/components/ui'
import { agenda, events } from '@/site/content'
import { CHECKED, FACEBOOK, PHONE } from '@/site/facts'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  '/evenimente',
  'Evenimente',
  'Evenimentele Centrului Cultural „Drăgan Muntean” Deva și Agenda Culturală 2026.',
)

export default async function EventsPage() {
  const [all, { items, year }] = [await events(), await agenda()]
  return (
    <>
      <PageHead lead="Concerte, teatru, conferințe și târguri, la Centrul Cultural și în oraș." title="Evenimente" />
      <section className="band">
        <div className="wrap">
          <h2>Urmează</h2>
          <EventGroups checked={CHECKED} events={all} facebook={FACEBOOK} limit={12} />
        </div>
      </section>
      <section className="band tint" id="bilete">
        <div className="wrap prose">
          <h2>Bilete</h2>
          <p>
            Fiecare anunț spune cum se intră. În toamna anului 2026, la unele evenimente intrarea a fost liberă sau pe
            bază de invitație, iar la altele biletele s-⁠au vândut online, prin TicketStore, iabilet.ro, ProTicket.ro sau
            Eventbook.
          </p>
          <p>
            Informații la telefon <a href={PHONE.href}>{PHONE.label}</a>. <Todo>programul casei de bilete</Todo>
          </p>
        </div>
      </section>
      <section className="band" id="agenda">
        <div className="wrap">
          <h2>Agenda Culturală {year}</h2>
          <p>
            „Organizat” înseamnă un eveniment al Centrului Cultural, iar „Găzduit”, un eveniment al altui organizator.
            Cele mai noi sunt primele.
          </p>
          <Agenda items={items} />
        </div>
      </section>
    </>
  )
}
