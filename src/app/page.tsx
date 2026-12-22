import { NextEvent, RecentEvents } from '@/site/components/Events'
import { Ext, Facts, Pic, Todo, Wheel } from '@/site/components/ui'
import { events, photo } from '@/site/content'
import { ADDRESS, CHECKED, DOCS, EMAIL, map, PHONE } from '@/site/facts'
import { FESTIVALS } from '@/site/festivals'
import { formatDate, formatRange } from '@/site/lib/dates'
import { toCard } from '@/site/lib/events'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  '/',
  null,
  'Festivaluri, spectacole, cursuri de artă și bibliotecă la Centrul Cultural Sighetu Marmației, Piața Libertății nr. 24A.',
)

export default async function Home() {
  const [street, dancers, hall, icons, medieval] = await Promise.all([1, 2, 10, 9, 14].map(photo))
  const cards = (await events()).map(toCard)
  const latest = DOCS.flatMap((g) => g.items)
    .sort((a, b) => (a.date < b.date ? 1 : -1))
    .slice(0, 4)
  const departments = [
    {
      href: '/ansamblu-mara',
      name: 'Ansamblul Folcloric „Mara”',
      what: 'Dansuri și cântece din Maramureș, din 1968.',
      pic: dancers,
    },
    {
      href: '/biblioteca-municipala',
      name: 'Biblioteca Municipală „Laurențiu Ulici”',
      what: 'Împrumut de carte, informare și documentare.',
    },
    {
      href: '/casa-de-cultura',
      name: 'Casa de Cultură Municipală',
      what: 'Spectacole, concursuri și Secția de Teatru.',
      pic: hall,
    },
    {
      href: '/scoala-de-arta',
      name: 'Școala de Artă „Gheorghe Chivu”',
      what: 'Muzică, dans, pictură, icoane și artă populară.',
      pic: icons,
    },
  ]
  return (
    <>
      <section className="hero">
        <Pic className="hero-pic" eager photo={street!} sizes="(min-width: 900px) 95vw, 165vw" />
        <div className="wrap">
          <div className="hero-text">
            <h1>Centrul Cultural Sighetu Marmației</h1>
            <p>Festivaluri, spectacole, școală de artă și bibliotecă, în inima Maramureșului.</p>
            <p className="actions">
              <a className="btn" href="/evenimente">
                Vezi evenimentele
              </a>
              <a className="btn btn-line" href="/scoala-de-arta">
                Cursuri și taxe
              </a>
            </p>
          </div>
        </div>
      </section>
      <NextEvent checked={CHECKED} events={cards} />

      <section className="band">
        <div className="wrap">
          <h2>Ultimele evenimente</h2>
          <RecentEvents checked={CHECKED} events={cards} limit={4} />
          <p className="more">
            <a href="/evenimente">Toate evenimentele</a>
            <a href="/calendar-evenimente">Calendarul anului 2026</a>
          </p>
        </div>
      </section>

      <section className="band tint">
        <div className="wrap split wide-left">
          <div>
            <h2>Festivaluri organizate</h2>
            <ul className="fests">
              {FESTIVALS.map((f) => (
                <li key={f.slug}>
                  <a href={`/festivaluri/${f.slug}`}>
                    <h3>{f.menu}</h3>
                    <span>
                      {f.edition && `${f.edition}, `}
                      {formatRange(f.start, f.end)}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <figure>
            <Pic
              className="shot tall-shot"
              photo={medieval!}
              sizes="(min-width: 900px) 700px, 92vw"
            />
            <figcaption>Parada medievală „Eternul Maramureș”, 14 mai 2026.</figcaption>
          </figure>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <h2>Departamente</h2>
          <ul className="cards four">
            {departments.map((d) => (
              <li className="card" key={d.href}>
                <a href={d.href}>
                  <span className="card-pic">
                    {d.pic ? (
                      <Pic alt="" photo={d.pic} sizes="(min-width: 1024px) 290px, 45vw" />
                    ) : (
                      <Wheel className="card-wheel" />
                    )}
                  </span>
                  <span className="card-text">
                    <h3>{d.name}</h3>
                    <span className="where">{d.what}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band tint">
        <div className="wrap split top">
          <div>
            <h2>Școala de Artă, 2026–2027</h2>
            <p>
              Taxa anuală este între 650 și 1000 de lei, după disciplină. Se plătește integral sau
              în două rate; a doua rată are termen <strong>28 februarie 2027</strong>.
            </p>
            <p className="actions">
              <a className="btn" href="/scoala-de-arta#taxe">
                Taxele școlare
              </a>
              <a className="btn btn-line" href="/scoala-de-arta#inscriere">
                Cum te înscrii
              </a>
            </p>
          </div>
          <div>
            <h2>Ultimele documente publicate</h2>
            <ul className="rows">
              {latest.map((d) => (
                <li key={d.href}>
                  <Ext href={d.href}>{d.title}</Ext>
                  <span>{formatDate(d.date)}</span>
                </li>
              ))}
            </ul>
            <p className="more">
              <a href="/documente">Anunțuri și arhiva de documente</a>
            </p>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap split top">
          <div>
            <h2>Contact</h2>
            <Facts
              big
              rows={[
                [
                  'Adresă',
                  <>
                    {ADDRESS}, Sighetu Marmației
                    <br />
                    <Ext href={map('Piața Libertății 24A')}>Vezi pe hartă</Ext>
                  </>,
                ],
                ['Telefon', <a href={PHONE.href}>{PHONE.label}</a>],
                [
                  'E-mail',
                  <a className="break" href={`mailto:${EMAIL}`}>
                    {EMAIL}
                  </a>,
                ],
                ['Program', <Todo>programul general cu publicul</Todo>],
              ]}
            />
          </div>
          <div>
            <h2>Unde ne găsești</h2>
            <ul className="rows places">
              <li>
                <b>Casa de Cultură și Ansamblul „Mara”</b>
                {ADDRESS}
              </li>
              <li>
                <b>Școala de Artă „Gheorghe Chivu”</b>
                Str. Traian nr. 1-3, etajul 1
              </li>
              <li>
                <b>Biblioteca Municipală „Laurențiu Ulici”</b>
                Str. Bogdan Vodă nr. 118
              </li>
            </ul>
          </div>
        </div>
      </section>
    </>
  )
}
