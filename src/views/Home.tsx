import people from '@content/people.json'

import { Portrait, Plain } from '@/components/Img'
import { NextConcert } from '@/components/NextConcert'
import { BoxOffice, Duo, Ext } from '@/components/Parts'
import { Programme } from '@/components/Programme'
import { BUILT_AT, rows } from '@/site/concerts'
import { BILETE, href, type Lang } from '@/site/routes'
import { t } from '@/site/strings'

import { Announcements } from './News'

/** Musicians shown on the home page, by the name of their portrait. */
const FACES = ['gherghel-frorin-3-site', 'ungurean-cristina-site', 'cadariu-ionut-site', 'gavrila-valentin-1-site', 'negrea-monica-site', 'lazar-sandel-site', 'barbu-bogdan-site', 'chiriac-monia-site']

export function Home({ lang }: { lang: Lang }) {
  const all = rows(lang)
  const ro = lang === 'ro'
  const s = t(lang)
  const faces = FACES.map((f) => {
    const g = people.orchestra.find((x) => x.people.some((p) => p.photo === f))!
    return { photo: f, section: g[lang], name: g.people.find((p) => p.photo === f)!.name }
  })
  return (
    <>
      <section className="hero">
        <picture>
          <source media="(max-width: 899px)" srcSet="/images/sala-telefon-900.webp" width={900} height={760} />
          <img src="/images/sala-1400.webp" width={1400} height={889} fetchPriority="high"
            alt={ro ? 'Sala de concerte a Palatului Cultural, văzută din balconul central spre scenă' : 'The concert hall of the Palace of Culture, seen from the central balcony towards the stage'} />
        </picture>
        <div className="wrap hero-text">
          <h1>{s.site}</h1>
          <p>{ro ? 'Concerte simfonice, vocal-simfonice și recitaluri camerale în sala Palatului Cultural.' : 'Symphonic and choral-symphonic concerts and chamber recitals in the hall of the Palace of Culture.'}</p>
          <p className="actions">
            <a className="btn" href={href('events', lang)}>{ro ? 'Vezi programul' : 'See the programme'}</a>
            <a className="btn btn-second" href={href('tickets', lang)}>{ro ? 'Bilete și prețuri' : 'Tickets and prices'}</a>
          </p>
        </div>
      </section>

      <section className="wrap section next"><NextConcert rows={all} lang={lang} builtAt={BUILT_AT} /></section>

      <section className="wrap section">
        <h2>{ro ? 'Evenimentele noastre' : 'Our events'}</h2>
        <Programme rows={all} lang={lang} builtAt={BUILT_AT} mode="upcoming" skip={1} limit={6} />
        <p className="after"><a className="btn btn-second" href={href('events', lang)}>{ro ? 'Calendarul evenimentelor' : 'Full calendar'}</a></p>
      </section>

      <section className="tint">
        <div className="wrap thirds">
          <div>
            <h2>{ro ? 'Orar casierie' : 'Box office hours'}</h2>
            <BoxOffice lang={lang} />
            <p className="after">{ro ? 'Telefon' : 'Phone'}: <a href="tel:+40730643695">0730 643 695</a></p>
          </div>
          <div>
            <h2>{ro ? 'Prețul biletelor' : 'Ticket prices'}</h2>
            <dl className="price-list">
              <div><dt>{ro ? 'Balcon central' : 'Central balcony'}</dt><dd>50 lei</dd></div>
              <div><dt>{ro ? 'Sală, rândurile 1–9' : 'Stalls, rows 1–9'}</dt><dd>40 lei</dd></div>
              <div><dt>{ro ? 'Sală, rândurile 10–18' : 'Stalls, rows 10–18'}</dt><dd>30 lei</dd></div>
              <div><dt>{ro ? 'Sală, rândurile 19–22' : 'Stalls, rows 19–22'}</dt><dd>25 lei</dd></div>
              <div><dt>{ro ? 'Elevi, orice loc' : 'School pupils, any seat'}</dt><dd>10 lei</dd></div>
            </dl>
          </div>
          <div>
            <h2>{ro ? 'De unde cumpărați' : 'Where to buy'}</h2>
            <p>{ro ? 'Biletele cu preț întreg se cumpără online sau de la casierie.' : 'Full-price tickets are sold online and at the box office.'}</p>
            <p>{ro ? 'Biletele cu preț redus, abonamentele și gratuitățile se obțin doar de la casierie, în Palatul Cultural.' : 'Reduced tickets, subscriptions and free tickets are available only at the box office, in the Palace of Culture.'}</p>
            <p><Ext to={BILETE} lang={lang}>{ro ? 'Toate concertele pe bilete.ro' : 'All concerts on bilete.ro'}</Ext></p>
            <p><a href={href('tickets', lang)}>{ro ? 'Bilete, abonamente și reduceri' : 'Tickets, subscriptions and reductions'}</a></p>
          </div>
        </div>
      </section>

      <section className="wrap section">
        <h2>{ro ? 'Artiștii Filarmonicii' : 'Our musicians'}</h2>
        <ul className="faces">
          {faces.map((f) => (
            <li key={f.photo}><Portrait name={f.photo} alt="" sizes="(min-width: 1000px) 9.5rem, (min-width: 640px) 25vw, 50vw" /><strong>{f.name}</strong><span>{f.section}</span></li>
          ))}
        </ul>
        <p className="actions">
          <a className="btn btn-second" href={href('orchestra', lang)}>{ro ? 'Orchestra simfonică' : 'Symphony orchestra'}</a>
          <a className="btn btn-second" href={href('choir', lang)}>{ro ? 'Corul academic' : 'Academic choir'}</a>
          <a className="btn btn-second" href={href('conductors', lang)}>{ro ? 'Dirijorii' : 'Conductors'}</a>
        </p>
      </section>

      <section className="wrap section">
        <Duo image={<Plain path="2015/05/Inaugurarea-Palatului-Cultural.jpg" alt={ro ? 'Palatul Cultural din Arad într-⁠o fotografie veche: fațada cu coloane și turnul central' : 'The Palace of Culture in Arad in an old photograph: the columned front and the central tower'} />}>
          <h2>{ro ? '200 de ani de muzică' : '200 years of music'}</h2>
          <p>{ro
            ? 'În 1833 se înființa la Arad primul conservator de pe teritoriul României. Au urmat concertele lui Liszt, Johann Strauss, Brahms, Enescu și Bartók.'
            : 'In 1833 the first conservatory on the territory of Romania opened in Arad. Liszt, Johann Strauss, Brahms, Enescu and Bartók all came to play.'}</p>
          <p>{ro
            ? 'Palatul Cultural, clădire monumentală Secession, a fost inaugurat la 24 octombrie 1913. Din 2019, sala are și o orgă de concert.'
            : 'The Palace of Culture, a monumental Secession building, opened on 24 October 1913. Since 2019 the hall has had a concert organ too.'}</p>
          <p className="actions"><a className="btn btn-second" href={href('history', lang)}>{ro ? 'Istoria muzicii la Arad' : 'Music in Arad since 1833'}</a></p>
        </Duo>
      </section>

      <section className="quote">
        <figure className="wrap">
          <blockquote>{ro ? '„Muzica este limbajul universal al omenirii.”' : '“Music is the universal language of mankind.”'}</blockquote>
          <figcaption>Henry Wadsworth Longfellow</figcaption>
          <img src="/brand/floritura.svg" width={404} height={107} alt="" />
        </figure>
      </section>

      <section className="wrap section">
        <h2>{ro ? 'Ultimele noutăți' : 'Latest news'}</h2>
        <Announcements lang={lang} limit={3} />
        <p className="after"><a href={href('news', lang)}>{ro ? 'Toate noutățile' : 'All news'}</a></p>
      </section>
    </>
  )
}
