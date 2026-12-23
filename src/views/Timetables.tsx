import { LANDLINE, MOBILE, OFFICE, VISIT } from '@content/company'
import { BUDAPEST, CIUC, DAYS } from '@content/timetables'
import { PageHead, Tel, TelHu } from '@/components/Bits'
import { PATHS, type Lang } from '@/lib/i18n'

const C = {
  hu: {
    title: 'Menetrendek',
    call: 'Indulás előtt hívjon, és egyeztesse az időpontot:',
    day: 'Nap',
    time: 'Indulás',
    phone: 'Telefon',
    suspended: 'Ideiglenesen nem közlekedik',
    phones: 'Telefon:',
    huPhone: 'Külföldről a 06 helyett +36-ot tárcsázzon.',
    weekdays: 'Járataink hétfőtől péntekig közlekednek.',
    stop: 'Megálló',
    trips: ['1. járat', '2. járat'],
    none: 'nincs indulás',
    dep: 'indulás',
    arr: 'érkezés',
    tickets: 'Jegy és bérlet',
    pass: 'A bérlet érvényes visszafizetés esetén is!',
    ticketsText: 'Jegyet és bérletet az irodánkban vásárolhat:',
    contact: 'Elérhetőség',
  },
  ro: {
    title: 'Curse regulate',
    call: 'Sunați înainte de plecare și confirmați ora:',
    day: 'Ziua',
    time: 'Plecare',
    phone: 'Telefon',
    suspended: 'Temporar nu circulă',
    phones: 'Telefon:',
    huPhone: 'Din afara Ungariei, înlocuiți 06 cu +36.',
    weekdays: 'Cursele noastre circulă de luni până vineri.',
    stop: 'Stația',
    trips: ['Cursa 1', 'Cursa 2'],
    none: 'fără plecare',
    dep: 'plecare',
    arr: 'sosire',
    tickets: 'Bilete și abonamente',
    pass: 'Abonamentul este valabil și cu rambursare!',
    ticketsText: 'Biletele și abonamentele se cumpără la biroul nostru:',
    contact: 'Contact',
  },
} as const

export function Timetables({ lang }: { lang: Lang }) {
  const c = C[lang]
  return (
    <>
      <PageHead title={c.title}>
        <p className="notice">{c.call} <Tel phone={LANDLINE} />, <Tel phone={MOBILE} /></p>
      </PageHead>

      <section className="wrap timetable" id="budapest">
        <h2>{BUDAPEST.name[lang]}</h2>
        <div className="tables">
          {[BUDAPEST.out, BUDAPEST.back].map((r) => {
            const phones = r.departures.some((d) => d.phone)
            return (
              <div key={r.from.hu}>
                <table>
                  <caption>{r.from[lang]} <span className="nowrap">({r.stop[lang]})</span></caption>
                  <thead><tr><th scope="col">{c.day}</th><th scope="col">{c.time}</th>{phones && <th scope="col">{c.phone}</th>}</tr></thead>
                  <tbody>
                    {r.departures.map((d) => (
                      <tr key={d.day} className={d.suspended ? 'off' : undefined}>
                        <th scope="row">{DAYS[d.day][lang]}</th>
                        <td><span className="time">{d.time}</span>{d.suspended && <small>{c.suspended}</small>}</td>
                        {phones && <td>{d.phone && <TelHu n={d.phone} />}</td>}
                      </tr>
                    ))}
                  </tbody>
                </table>
                <p className="under">{phones ? c.huPhone : <>{c.phones} <Tel phone={LANDLINE} />, <Tel phone={MOBILE} /></>}</p>
              </div>
            )
          })}
        </div>
      </section>

      <section className="wrap timetable" id="csikszereda">
        <h2>{CIUC.name[lang]}</h2>
        <p>{c.weekdays}</p>
        <div className="tables">
          {[CIUC.out, CIUC.back].map((r) => (
            <table key={r.title.hu}>
              <caption>{r.title[lang]}</caption>
              <thead><tr><th scope="col">{c.stop}</th>{c.trips.map((x) => <th key={x} scope="col">{x}</th>)}</tr></thead>
              <tbody>
                {r.stops.map((s, i) => (
                  <tr key={s.stop.hu}>
                    <th scope="row">{s.stop[lang]} <small>{i === r.stops.length - 1 ? c.arr : c.dep}</small></th>
                    {s.times.map((t, k) => <td key={k}>{t ? <span className="time">{t}</span> : <><span aria-hidden="true">–</span><span className="sr">{c.none}</span></>}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          ))}
        </div>
      </section>

      <section className="section tint">
        <div className="wrap">
          <h2>{c.tickets}</h2>
          <p>{c.ticketsText} <strong>{OFFICE[lang].street}</strong> ({OFFICE[lang].hint}), {OFFICE[lang].town}. {VISIT[lang]}</p>
          <p>{c.pass}</p>
          <p className="more"><a href={PATHS.contact[lang]}>{c.contact}</a></p>
        </div>
      </section>
    </>
  )
}
