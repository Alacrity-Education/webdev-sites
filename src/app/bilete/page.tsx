import { Offices } from '@/site/components/Offices'
import { Ext, PageHead, Todo } from '@/site/components/ui'
import { TICKETS } from '@/site/facts'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  '/bilete',
  'Bilete',
  'Prețuri, abonamente, reduceri și agenții de bilete pentru Filarmonica „Ion Dumitrescu”, Teatrul Ariel și Cinema Geo Saizescu.',
)

const Prices = ({ head, rows, id }: { head: string[]; rows: string[][]; id?: string }) => (
  <table className="prices" id={id}>
    <thead>
      <tr>
        {head.map((h) => (
          <th key={h} scope="col">
            {h}
          </th>
        ))}
      </tr>
    </thead>
    <tbody>
      {rows.map(([first, ...rest]) => (
        <tr key={first}>
          <th scope="row">{first}</th>
          {rest.map((c, i) => (
            <td key={i}>{c}</td>
          ))}
        </tr>
      ))}
    </tbody>
  </table>
)

export default function Tickets() {
  return (
    <>
      <PageHead
        lead="Cumperi online, pe bilete.ro, sau la una dintre cele două agenții."
        title="Bilete"
      >
        <p className="actions">
          <Ext className="btn" href={TICKETS.filarmonica}>
            Filarmonică
          </Ext>
          <Ext className="btn" href={TICKETS.ariel}>
            Teatru
          </Ext>
          <Ext className="btn" href={TICKETS.cinema}>
            Cinema
          </Ext>
        </p>
      </PageHead>
      <section className="band" id="agentii">
        <div className="wrap">
          <h2>Agenții de bilete</h2>
          <Offices />
          <p>
            <Todo>programul agențiilor în zilele de sărbătoare</Todo>
          </p>
        </div>
      </section>
      <section className="band tint" id="preturi">
        <div className="wrap split top">
          <div>
            <h2>Filarmonică</h2>
            <Prices
              head={['Bilet', 'Întreg', 'Redus']}
              rows={[
                ['Concert simfonic, coral sau vocal-simfonic', '35 lei', '20 lei'],
                ['Recital', '30 lei', '15 lei'],
                ['Concert educativ, pentru grădinițe și școli', '15 lei', '–'],
                ['Concert extraordinar', '40–120 lei', '–'],
                ['Concert eveniment', '100–300 lei', '–'],
              ]}
            />
            <p>Poți plăti și cu cardul. Programul de sală este inclus în preț.</p>
          </div>
          <div>
            <h2>Teatru și cinema</h2>
            <Prices
              head={['Bilet', 'Întreg', 'Redus']}
              rows={[
                ['Film 2D', '15 lei', '10 lei'],
                ['Film 3D, plus 2 lei ochelarii', '20 lei', '15 lei'],
              ]}
            />
            <p>
              Teatru: <Todo>prețurile biletelor la Teatrul Ariel</Todo>
            </p>
          </div>
        </div>
      </section>
      <section className="band" id="abonamente">
        <div className="wrap">
          <h2>Abonamente la Filarmonică, stagiunea 2026–2027</h2>
          <Prices
            head={['Abonament', 'Întreg', 'Redus']}
            rows={[
              ['Toată stagiunea, septembrie–iunie', '550 lei', '450 lei'],
              ['Toată stagiunea, cu concertele extraordinare', '700 lei', '600 lei'],
              ['Jumătate de stagiune', '300 lei', '250 lei'],
              ['Jumătate de stagiune, cu concertele extraordinare', '450 lei', '300 lei'],
            ]}
          />
          <p>
            Jumătățile sunt septembrie 2026 – ianuarie 2027 și februarie – iunie 2027.{' '}
            <Ext href={TICKETS.abonamente}>Abonamente online</Ext>
          </p>
        </div>
      </section>
      <section className="band tint" id="reduceri">
        <div className="wrap split top">
          <div>
            <h2>Cine plătește mai puțin la Filarmonică</h2>
            <p>
              <strong>Preț redus:</strong> elevii, studenții, pensionarii, șomerii și adulții cu
              handicap mediu sau ușor.
            </p>
            <p>
              <strong>Intrare gratuită:</strong> persoanele cu handicap grav sau accentuat și
              însoțitorii lor, precum și posesorii legitimațiilor eliberate în baza H.G. nr.
              385/2004.
            </p>
            <p>
              Ai nevoie de un act care dovedește dreptul. La concertele extraordinare și la
              concertele eveniment nu se acordă reduceri.
            </p>
          </div>
          <div>
            <h2>În Sala Lahovari</h2>
            <ul className="rows">
              <li>Intrarea în sală începe cu 15 minute înainte de concert.</li>
              <li>Închide telefonul pe durata concertului.</li>
              <li>Nu se înregistrează și nu se fotografiază cu blitz.</li>
            </ul>
            <p>
              Pentru cinema, vezi <a href="/cinema">prețurile și regulile de acolo</a>.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
