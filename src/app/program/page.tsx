import { EventList } from '@/site/components/Events'
import { Ext, PageHead, Todo } from '@/site/components/ui'
import { cards } from '@/site/content'
import { AGENDA, ARIEL, CHECKED, CINEMA, FID, PHONE_CINEMA, TICKETS } from '@/site/facts'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  '/program',
  'Program',
  'Concertele Filarmonicii „Ion Dumitrescu”, spectacolele Teatrului Ariel și filmele de la Cinema Geo Saizescu din Râmnicu Vâlcea.',
)

export default async function Program() {
  const all = await cards()
  return (
    <>
      <PageHead lead="Concerte, spectacole și filme în Râmnicu Vâlcea." title="Program" />
      <section className="band">
        <div className="wrap">
          <h2>Urmează</h2>
          <EventList
            checked={CHECKED}
            empty="Niciun eveniment viitor în lista citită de pe site-urile oficiale pe 22 decembrie 2026."
            events={all}
            show="next"
          />
          <p className="more">
            <Ext href={`${FID}/evenimente/`}>Calendarul Filarmonicii</Ext>
          </p>
        </div>
      </section>
      <section className="band tint">
        <div className="wrap split top">
          <div id="teatru">
            <h2>La teatru</h2>
            <p>
              <Todo>spectacolele Teatrului Ariel din ianuarie 2027</Todo>
            </p>
            <p>
              Spectacolele din decembrie 2026 s-⁠au jucat la Cinema Geo Saizescu. Anunțurile noi
              apar pe <Ext href={ARIEL}>site-⁠ul teatrului</Ext>, iar biletele pe{' '}
              <Ext href={TICKETS.ariel}>bilete.ro</Ext>.
            </p>
          </div>
          <div id="film">
            <h2>La cinema</h2>
            <p>
              Filmele și orele se schimbă de la o zi la alta.{' '}
              <Ext href={`${CINEMA}/program`}>Vezi programul zilei</Ext> și{' '}
              <Ext href={`${CINEMA}/in-curand`}>filmele care urmează</Ext>.
            </p>
            <p>
              Rezervări la <a href={PHONE_CINEMA.href}>{PHONE_CINEMA.label}</a>.
            </p>
          </div>
        </div>
      </section>
      <section className="band">
        <div className="wrap">
          <h2>Au fost în program</h2>
          <EventList
            checked={CHECKED}
            empty="Încă niciun eveniment trecut."
            events={all}
            show="past"
          />
          <p className="more">
            <Ext href={AGENDA}>Agenda culturală vâlceană, decembrie 2026 (PDF)</Ext>
          </p>
        </div>
      </section>
    </>
  )
}
