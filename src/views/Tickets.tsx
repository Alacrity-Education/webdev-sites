import { BoxOffice, Ext, PageHead, Placeholder } from '@/components/Parts'
import { BILETE, SEAT_PLAN, UPLOADS, type Lang } from '@/site/routes'
import { t } from '@/site/strings'

type Seats = [ro: string, en: string]
const TICKETS: [string, Seats, number, number][] = [
  ['I', ['Balcon central', 'Central balcony'], 50, 25],
  ['II', ['Sală, rândurile 1–9', 'Stalls, rows 1–9'], 40, 20],
  ['III', ['Sală, rândurile 10–18; balcon stânga și dreapta, rândul 1', 'Stalls, rows 10–18; left and right balcony, row 1'], 30, 15],
  ['IV', ['Sală, rândurile 19–22; balcon stânga și dreapta, rândurile 2 și 3', 'Stalls, rows 19–22; left and right balcony, rows 2 and 3'], 25, 13],
]
const PASSES: [string, Seats, number, number, number][] = [
  ['I', ['Sală, rândurile 2–9', 'Stalls, rows 2–9'], 1000, 550, 30],
  ['II', ['Sală, rândurile 10–18; balcon stânga și dreapta, rândul 1', 'Stalls, rows 10–18; left and right balcony, row 1'], 800, 500, 30],
  ['III', ['Sală, rândurile 19–22; balcon stânga și dreapta, rândurile 2 și 3', 'Stalls, rows 19–22; left and right balcony, rows 2 and 3'], 600, 400, 40],
]

// The explicit roles keep these tables for screen readers when they become stacked rows on phones.
const Prices = ({ caption, head, rows }: { caption: string; head: string[]; rows: (string | number)[][] }) => (
  <table className="prices" role="table">
    <caption>{caption}</caption>
    <thead role="rowgroup"><tr role="row">{head.map((h, i) => <th key={h} role="columnheader" scope="col" className={i > 1 ? 'num' : undefined}>{h}</th>)}</tr></thead>
    <tbody role="rowgroup">
      {rows.map(([cat, seats, ...nums]) => (
        <tr key={cat} role="row">
          <th role="rowheader" scope="row">{cat}</th><td role="cell" className="seats">{seats}</td>
          {nums.map((n, i) => <td key={i} role="cell" className="num" data-label={head[i + 2]}>{n}</td>)}
        </tr>
      ))}
    </tbody>
  </table>
)

export function Tickets({ lang }: { lang: Lang }) {
  const ro = lang === 'ro'
  const k = ro ? 0 : 1
  const lei = (n: number) => `${n} lei`
  return (
    <>
      <PageHead title={t(lang).nav.tickets}
        lead={ro ? 'Prețul depinde de loc și de vârstă. Biletele cu preț întreg se cumpără online sau de la casierie.' : 'The price depends on the seat and on your age. Full-price tickets are sold online and at the box office.'}>
        <p className="actions"><a className="btn" href={BILETE} rel="noopener">{ro ? 'Cumpără pe bilete.ro' : 'Buy on bilete.ro'}<span className="sr"> {t(lang).external}</span></a><a className="btn btn-second" href={SEAT_PLAN} rel="noopener">{ro ? 'Harta sălii (PDF)' : 'Seating plan (PDF)'}</a></p>
      </PageHead>

      <section className="wrap section" id="preturi">
        <h2>{ro ? 'Bilete' : 'Tickets'}</h2>
        <Prices caption={ro ? 'Prețul unui bilet, pe categorii de locuri' : 'Price of one ticket, by seat category'}
          head={ro ? ['Categoria', 'Locuri', 'Întreg', 'Redus'] : ['Category', 'Seats', 'Full', 'Reduced']}
          rows={TICKETS.map(([c, s, a, b]) => [c, s[k], lei(a), lei(b)])} />
        <dl className="facts after">
          <div><dt>{ro ? 'Preț redus' : 'Reduced price'}</dt><dd>{ro ? 'Pensionari și studenți până la 26 de ani, la învățământ cu frecvență.' : 'Pensioners and full-time students up to the age of 26.'}</dd></div>
          <div><dt>{ro ? 'Elevi' : 'School pupils'}</dt><dd>{ro ? '10 lei, indiferent de loc.' : '10 lei for any seat.'}</dd></div>
        </dl>
      </section>

      <section className="wrap section" id="abonamente">
        <h2>{ro ? 'Abonamente' : 'Subscriptions'}</h2>
        <p className="intro">{ro ? 'Abonamentul anual cuprinde minimum 41 de concerte. Numărul de abonamente este limitat.' : 'The annual subscription covers at least 41 concerts. The number of subscriptions is limited.'}</p>
        <Prices caption={ro ? 'Prețul abonamentului anual' : 'Price of the annual subscription'}
          head={ro ? ['Categoria', 'Locuri', 'Întreg', 'Redus', 'Bucăți'] : ['Category', 'Seats', 'Full', 'Reduced', 'On sale']}
          rows={PASSES.map(([c, s, a, b, n]) => [c, s[k], lei(a), lei(b), n])} />
        <Placeholder>{ro ? 'De completat de Filarmonică: stagiunea pentru care sunt valabile abonamentele și data de la care se vând.' : 'To be completed by the Philharmonic: the season these subscriptions cover and the date they go on sale.'}</Placeholder>
      </section>

      <section className="tint" id="orar">
        <div className="wrap halves">
          <div>
            <h2>{ro ? 'Orar casierie' : 'Box office hours'}</h2>
            <BoxOffice lang={lang} />
            <p className="after">{ro ? 'Palatul Cultural, Piața George Enescu nr. 1, Arad' : 'Palace of Culture, Piața George Enescu nr. 1, Arad'}<br />{ro ? 'Telefon' : 'Phone'}: <a href="tel:+40730643695">0730 643 695</a></p>
            <Placeholder>{ro ? 'De completat de Filarmonică: programul casieriei de sărbători.' : 'To be completed by the Philharmonic: box office hours on public holidays.'}</Placeholder>
          </div>
          <div>
            <h2>{ro ? 'Doar de la casierie' : 'Only at the box office'}</h2>
            <p>{ro ? 'Biletele cu preț redus, toate abonamentele și gratuitățile. Aduceți documentul potrivit:' : 'Reduced tickets, all subscriptions and free tickets. Please bring the right document:'}</p>
            <ul className="bullets">
              <li>{ro ? 'elevi și studenți: carnetul vizat la zi' : 'pupils and students: school or student record book, stamped for the current year'}</li>
              <li>{ro ? 'pensionari: cuponul de pensie' : 'pensioners: pension slip'}</li>
              <li>{ro ? 'persoane cu handicap: documentul care atestă gradul de handicap' : 'people with disabilities: the document that states the degree of disability'}</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="wrap section halves" id="harta">
        <div>
          <h2>{ro ? 'Persoane cu handicap' : 'People with disabilities'}</h2>
          <dl className="facts">
            <div><dt>{ro ? 'Copii' : 'Children'}</dt><dd>{ro ? 'Intrare gratuită pentru copil și pentru însoțitor.' : 'Free entry for the child and for the companion.'}</dd></div>
            <div><dt>{ro ? 'Adulți, grav sau accentuat' : 'Adults, severe or marked'}</dt><dd>{ro ? 'Intrare gratuită pentru adult și pentru însoțitor.' : 'Free entry for the adult and for the companion.'}</dd></div>
            <div><dt>{ro ? 'Adulți, mediu sau ușor' : 'Adults, medium or light'}</dt><dd>{ro ? 'Aceleași condiții ca pentru studenți.' : 'The same conditions as for students.'}</dd></div>
          </dl>
          <Placeholder>{ro ? 'De completat de Filarmonică: accesul în clădire și în sală pentru persoanele cu mobilitate redusă.' : 'To be completed by the Philharmonic: step-free access to the building and the hall.'}</Placeholder>
        </div>
        <figure className="plan">
          <h2>{ro ? 'Harta sălii' : 'Seating plan'}</h2>
          <img loading="lazy" decoding="async" src={`${UPLOADS}2025/07/sala-fila-2025-928x1024.jpg`} width={928} height={1024}
            alt={ro ? 'Harta sălii: scena sus, parterul cu 22 de rânduri în două blocuri, balcoanele stânga și dreapta cu câte 3 rânduri, balconul central cu 3 rânduri. Culorile arată cele patru categorii de preț din tabelul de mai sus.' : 'Seating plan: the stage at the top, 22 rows of stalls in two blocks, left and right balconies with 3 rows each, and a central balcony with 3 rows. The colours show the four price categories in the table above.'} />
          <p className="after"><Ext to={SEAT_PLAN} lang={lang}>{ro ? 'Descarcă harta sălii (PDF)' : 'Download the seating plan (PDF)'}</Ext></p>
        </figure>
      </section>
    </>
  )
}
