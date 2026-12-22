import contact from '@content/contact.json'
import festivals from '@content/festivals.json'
import publicInfo from '@content/public-info.json'
import education from '@content/text/education.json'
import gallery from '@content/text/gallery.json'

import { Ext, PageHead } from '@/components/Parts'
import { Photo } from '@/components/Photo'
import { Programme } from '@/components/Programme'
import { BUILT_AT, rows } from '@/site/concerts'
import { images, type ImageName } from '@/site/images'
import { EVENTBOOK, href, MAP, OFFICIAL, type Lang } from '@/site/routes'

const tel = (p: string) => `tel:+4${p.replace(/\s/g, '')}`

export function Festivals({ lang }: { lang: Lang }) {
  const ro = lang === 'ro'
  return (
    <>
      <PageHead lang={lang} image="aida-distributie" title={ro ? 'Festivaluri' : 'Fesztiválok'}
        lead={ro ? 'Patru festivaluri mari împart stagiunea: în ianuarie, mai, octombrie și decembrie. Lor li se adaugă festivalul de muzică de cameră „Tiberius”.' : 'Négy nagy fesztivál tagolja az évadot: januárban, májusban, októberben és decemberben. Hozzájuk társul a „Tiberius” kamarazene-fesztivál.'} />
      <ol className="wrap block block-last fest-full">
        {festivals.map((f) => (
          <li key={f.id} id={f.id}>
            <p className="fest-month">{f.month ? f.month[lang] : ro ? 'Muzică de cameră' : 'Kamarazene'}</p>
            <div>
              <h2>{f[lang].name}</h2>
              {f.since && <p className="fest-since">{ro ? `Din ${f.since}` : `${f.since} óta`}</p>}
              {f[lang].text.map((p) => <p key={p}>{p}</p>)}
              {f.id === 'silvestri' && <p><a className="more" href={href('concerts', lang, '2026-10-01-1900')}>{ro ? 'Concertul de deschidere, 1 octombrie 2026' : 'Nyitó hangverseny, 2026. október 1.'}</a></p>}
              {!f.month && <p className="placeholder">{ro ? 'De completat: perioada și programul următoarei ediții.' : 'Kiegészítendő: a következő kiadás időpontja és műsora.'}</p>}
            </div>
          </li>
        ))}
      </ol>
    </>
  )
}

export function Education({ lang }: { lang: Lang }) {
  const ro = lang === 'ro'
  const x = education[lang]
  const list = rows(lang).filter((r) => r.group === 'educativ')
  return (
    <>
      <PageHead lang={lang} image="concert-violoncel" title={ro ? 'Concerte educative' : 'Nevelő\u00adhangversenyek'} lead={x.lead} />
      <section className="wrap block split">
        <div className="split-head"><h2>{ro ? 'Pentru școli' : 'Iskoláknak'}</h2></div>
        <div className="prose">
          {x.how.map((p) => <p key={p}>{p}</p>)}
          <p>{ro ? 'Prețuri în Sala mare: 28 lei întreg, 7 lei elevi și studenți, 14 lei pensionari.' : 'Jegyárak a Nagyteremben: teljes ár 28 lej, diákoknak 7 lej, nyugdíjasoknak 14 lej.'} <a href={href('tickets', lang)}>{ro ? 'Toate prețurile' : 'Minden jegyár'}</a></p>
          <p className="placeholder">{ro ? 'De completat: cum rezervă o clasă întreagă. Până atunci, întrebați casa de bilete, la 0265 261 420.' : 'Kiegészítendő: hogyan foglalhat egy teljes osztály. Addig kérjük, érdeklődjön a jegyirodában: 0265 261 420.'}</p>
        </div>
      </section>
      <section className="wrap block split">
        <div className="split-head"><h2>{ro ? 'Următoarele teme' : 'Következő témák'}</h2></div>
        <Programme rows={list} lang={lang} builtAt={BUILT_AT} mode="upcoming" />
      </section>
      <section className="wrap block split block-last">
        <div className="split-head"><h2>{ro ? 'O tradiție din 1950' : 'Hagyomány a kezdetektől'}</h2></div>
        <div className="prose">{x.history.map((p) => <p key={p}>{p}</p>)}</div>
      </section>
    </>
  )
}

export function Gallery({ lang }: { lang: Lang }) {
  const ro = lang === 'ro'
  return (
    <>
      <PageHead lang={lang} title={ro ? 'Galerie' : 'Galéria'} lead={ro ? 'Fotografii publicate de Filarmonică, cu data concertului acolo unde este cunoscută.' : 'A Filharmónia által közzétett fényképek, a hangverseny dátumával, ahol ismert.'} />
      <div className="wrap block">
        {gallery.photos.map((g) => (
          <section key={g.ro} className="shots">
            <h2>{g[lang]}</h2>
            <ul>
              {g.images.map((n) => (
                <li key={n} style={{ ['--ratio' as string]: images[n as ImageName].width / images[n as ImageName].height }}>
                  <Photo name={n as ImageName} lang={lang} sizes="(min-width: 900px) 45vw, 100vw" />
                </li>
              ))}
            </ul>
          </section>
        ))}
        <p className="aside-note"><Ext to={gallery.photoPage} lang={lang}>{ro ? 'Mai multe fotografii pe site-ul oficial' : 'További fényképek a hivatalos oldalon'}</Ext></p>
      </div>
      <section className="roster-band">
        <div className="wrap block block-last media">
          <div>
            <h2>Video</h2>
            <ul className="plain">
              {gallery.videos.map((v) => <li key={v.url}><Ext to={v.url} lang={lang}>{v[lang]}</Ext></li>)}
              <li><Ext to={gallery.videoPage} lang={lang}>{ro ? 'Interviuri și reportaje, pe pagina video oficială' : 'Interjúk és riportok a hivatalos videóoldalon'}</Ext></li>
            </ul>
          </div>
          <div>
            <h2>{ro ? 'Discografie' : 'Diszkográfia'}</h2>
            <ul className="discs">
              {gallery.discs.map(([y, w, c, so, no]) => (
                <li key={`${y}${w}`}><span>{y}</span><div><strong lang="en">{w}</strong><p>{ro ? 'Dirijor' : 'Vezényel'}: {c}{so ? `; ${String(so).includes(',') ? (ro ? 'soliști' : 'szólisták') : ro ? 'cu' : 'közreműködik:'}${String(so).includes(',') ? ':' : ''} ${so}` : ''}{no ? ` (${no})` : ''}</p></div></li>
              ))}
            </ul>
            <p className="aside-note"><Ext to={gallery.audioPage} lang={lang}>{ro ? 'Fragmente audio pe site-ul oficial' : 'Hangminták a hivatalos oldalon'}</Ext></p>
          </div>
        </div>
      </section>
    </>
  )
}

export function Contact({ lang }: { lang: Lang }) {
  const ro = lang === 'ro'
  return (
    <>
      <PageHead lang={lang} image="palat-fatada" title={ro ? 'Contact' : 'Kapcsolat'} lead={contact.address[lang].join(', ')} />
      <div className="wrap block contact">
        <section>
          <h2>{ro ? 'Telefon și e-mail' : 'Telefon és e-mail'}</h2>
          <dl className="desks">
            {contact.departments.map((d) => (
              <div key={d.id}>
                <dt>{d[lang]}</dt>
                {d.phones.map((p) => <dd key={p}><a href={tel(p)}>{p}</a></dd>)}
                {d.fax && <dd>Fax: {d.fax}</dd>}
                <dd><a href={`mailto:${d.email}`}>{d.email}</a></dd>
              </div>
            ))}
          </dl>
        </section>
        <section>
          <h2>{ro ? 'Casa de bilete' : 'Jegyiroda'}</h2>
          <table className="hours"><tbody>
            <tr><th scope="row">{ro ? 'Luni–vineri' : 'Hétfő–péntek'}</th><td>10–13</td></tr>
            <tr><th scope="row">{ro ? 'În zilele de concert' : 'Hangversenynapokon'}</th><td>18–19</td></tr>
          </tbody></table>
          <p><a className="btn btn-red" href={EVENTBOOK} rel="noopener">{ro ? 'Bilete pe Eventbook' : 'Jegyek az Eventbookon'}<span className="sr"> {ro ? '(site extern)' : '(külső oldal)'}</span></a></p>
          <p><Ext to={MAP} lang={lang}>{ro ? 'Palatul Culturii pe hartă' : 'A Kultúrpalota a térképen'}</Ext></p>
          <p><a href={`${href('tickets', lang)}#acces`}>{ro ? 'Acces pentru persoane cu dizabilități' : 'Akadálymentes megközelítés'}</a></p>
          <p className="placeholder">{ro ? 'De completat: programul secretariatului și programul de audiențe. Paginile oficiale sunt în construcție.' : 'Kiegészítendő: a titkárság és a fogadóórák rendje. A hivatalos oldalak szerkesztés alatt állnak.'}</p>
        </section>
        <section className="contact-people">
          <h2>{ro ? 'Conducere și presă' : 'Vezetőség és sajtó'}</h2>
          <ul className="plain">
            {contact.management.map((m) => (
              <li key={m.name}><strong>{m.name}</strong>, {m[lang]}<br /><a href={tel(m.phone)}>{m.phone}</a>{m.email && <> · <a href={`mailto:${m.email}`}>{m.email}</a></>}</li>
            ))}
          </ul>
        </section>
      </div>
    </>
  )
}

export function PublicInfo({ lang }: { lang: Lang }) {
  const ro = lang === 'ro'
  return (
    <>
      <PageHead lang={lang} title={ro ? 'Informații de interes public' : 'Közérdekű információk'}
        lead={ro ? 'Filarmonica este o instituție publică. Documentele oficiale rămân pe site-ul ei; de aici ajungeți direct la fiecare.' : 'A Filharmónia közintézmény. A hivatalos dokumentumok a saját oldalán találhatók; innen közvetlenül elérhetők (román nyelven).'} />
      <div className="wrap block block-last info-grid">
        {publicInfo.map((g) => (
          <section key={g.ro}>
            <h2>{g[lang]}</h2>
            <ul className="plain">{g.links.map(([r, h, u]) => <li key={u}><Ext to={u} lang={lang}>{ro ? r : h}</Ext></li>)}</ul>
          </section>
        ))}
        <section>
          <h2>{ro ? 'Contact pentru solicitări' : 'Kérelmek'}</h2>
          <p>{ro ? 'Szallós-Farkas Margit, secretar artistic, primește solicitările făcute în baza Legii nr. 544/2001: ' : 'Az 544/2001-es törvény szerinti kérelmeket Szallós-Farkas Margit művészeti titkár fogadja: '}<a href="tel:+40265262548">0265 262 548</a>, <a href="mailto:office@filarmonicams.ro">office@filarmonicams.ro</a>.</p>
          <p><Ext to={OFFICIAL} lang={lang}>www.filarmonicams.ro</Ext></p>
        </section>
      </div>
    </>
  )
}
