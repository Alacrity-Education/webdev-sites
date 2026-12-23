import { MOBILE, OFFICE, PHONES, VISIT } from '@content/company'
import { FLEET } from '@content/fleet'
import { photo } from '@content/photos'
import { SERVICES } from '@content/services'
import { BUDAPEST, CIUC, DAYS, type Departure } from '@content/timetables'
import { Actions, Mail, Picture, Tel } from '@/components/Bits'
import { SeatBar } from '@/components/SeatBar'
import { PATHS, type Lang } from '@/lib/i18n'

const C = {
  hu: {
    h1: 'Autóbuszbérlés egyszerűen és gyorsan',
    lead: 'Bel- és külföldi személyszállítás az Ön igényei szerint, 16\u2060–\u206050 férőhelyes járművekkel.',
    fleet: 'Járművek 16\u2011tól 50 férőhelyig',
    fleetNote: 'Egy jel egy férőhely.',
    fleetMore: 'A járműpark képei és felszereltsége',
    services: 'Miben segítünk?',
    servicesMore: 'Szolgáltatások és ajánlatkérés',
    routes: 'Menetrend szerinti járatok',
    routesNote: 'Indulás előtt hívjon:',
    from: 'Indulás',
    weekdays: 'Hétfőtől péntekig',
    routesMore: 'Teljes menetrend',
    about: 'Rólunk',
    aboutText: [
      'Több éves tapasztalattal rendelkezünk belföldi és nemzetközi személyszállításban. Korszerű, megbízható és komfortos autóbuszainkat ajánljuk kedves megrendelőink figyelmébe.',
      'Legyen szüksége bármilyen méretű autóbuszra, nálunk biztosan megtalálja az Önnek megfelelőt!',
    ],
    motto: 'Minden esetben, mindenkor megoldjuk autóbuszigényét!',
    office: 'Irodánk',
    officeText: 'Autóbuszbérlés, jegy- és bérletvásárlás:',
    hour: 'óra',
  },
  ro: {
    h1: 'Închiriere de autobuze simplu și ieftin',
    lead: 'Transport național și internațional de persoane conform nevoilor dvs., cu vehicule de la 16 la 50 de locuri.',
    fleet: 'Vehicule de la 16 la 50 de locuri',
    fleetNote: 'Un semn înseamnă un loc.',
    fleetMore: 'Fotografiile și dotările vehiculelor',
    services: 'Cu ce vă ajutăm?',
    servicesMore: 'Servicii și cerere de ofertă',
    routes: 'Curse regulate',
    routesNote: 'Sunați înainte de plecare:',
    from: 'Plecare',
    weekdays: 'De luni până vineri',
    routesMore: 'Orarul complet',
    about: 'Despre noi',
    aboutText: [
      'Avem o experiență de mai mulți ani în transportul național și internațional de persoane. Oferim în atenția clienților autobuzele noastre moderne, de încredere și confortabile.',
      'Fie vorba de autobuze de orice mărime, suntem siguri că veți găsi la noi soluția perfectă!',
    ],
    motto: 'De fiecare dată, totdeauna rezolvăm cerințele dumneavoastră de autobuz!',
    office: 'Biroul nostru',
    officeText: 'Închiriere autobuze, bilete de călătorie și abonamente:',
    hour: 'h',
  },
} as const

const days = (list: Departure[], lang: Lang) =>
  list.filter((d) => !d.suspended).map((d) => DAYS[d.day][lang].toLowerCase()).join(', ')

export function Home({ lang }: { lang: Lang }) {
  const c = C[lang]
  return (
    <>
      <section className="hero">
        <Picture photo={photo(1)} lang={lang} eager />
        <div className="hero-text">
          <h1>{c.h1}</h1>
          <p className="lead">{c.lead}</p>
          <Actions lang={lang} />
        </div>
      </section>

      <section className="section wrap">
        <h2>{c.fleet}</h2>
        <p className="quiet">{c.fleetNote}</p>
        <ul className="sizes">
          {FLEET.map((v) => (
            <li key={v.id}>
              <a href={`${PATHS.fleet[lang]}#${v.id}`}>
                <span className="size-name">{v.name}</span>
                <SeatBar min={v.min} max={v.max} />
                <span className="size-seats">{v.seats[lang]}</span>
              </a>
            </li>
          ))}
        </ul>
        <p className="more"><a href={PATHS.fleet[lang]}>{c.fleetMore}</a></p>
      </section>

      <section className="section tint">
        <div className="wrap duo">
          <div>
            <h2>{c.services}</h2>
            <ul className="lines">{SERVICES[lang].map((s) => <li key={s.title}>{s.title}</li>)}</ul>
            <p className="more"><a href={PATHS.services[lang]}>{c.servicesMore}</a></p>
          </div>
          <Picture photo={photo(7)} lang={lang} />
        </div>
      </section>

      <section className="section wrap">
        <h2>{c.routes}</h2>
        <p>{c.routesNote} <Tel phone={PHONES[2]} />, <Tel phone={MOBILE} /></p>
        <div className="routes">
          <article>
            <h3>{BUDAPEST.name[lang]}</h3>
            <dl>
              {[BUDAPEST.out, BUDAPEST.back].map((r) => (
                <div key={r.from.hu}>
                  <dt>{r.from[lang]} <span className="quiet">({r.stop[lang]})</span></dt>
                  <dd>{days(r.departures, lang)}: <span className="nowrap">18:00</span></dd>
                </div>
              ))}
            </dl>
          </article>
          <article>
            <h3>{CIUC.name[lang]}</h3>
            <dl>
              {[[CIUC.out, 2], [CIUC.back, 0]].map(([r, i]) => {
                const route = r as typeof CIUC.out
                const s = route.stops[i as number]!
                return (
                  <div key={route.title.hu}>
                    <dt>{c.from}: {s.stop[lang]}</dt>
                    <dd>{c.weekdays.toLowerCase()}: <span className="nowrap">{s.times.join(', ')}</span></dd>
                  </div>
                )
              })}
            </dl>
          </article>
        </div>
        <p className="more"><a href={PATHS.timetables[lang]}>{c.routesMore}</a></p>
      </section>

      <section className="section band">
        <div className="wrap duo">
          <div>
            <h2>{c.about}</h2>
            {c.aboutText.map((p) => <p key={p}>{p}</p>)}
            <p className="motto">{c.motto}</p>
          </div>
          <div>
            <h2>{c.office}</h2>
            <p>{c.officeText}<br /><strong>{OFFICE[lang].street}</strong> ({OFFICE[lang].hint}),<br />{OFFICE[lang].town}</p>
            <ul className="phones">
              {PHONES.map((p) => <li key={p.n}><Tel phone={p} /> <span className="nowrap">{p.hours} {c.hour}</span></li>)}
            </ul>
            <p>{VISIT[lang]}</p>
            <p><Mail /></p>
          </div>
        </div>
      </section>
    </>
  )
}
