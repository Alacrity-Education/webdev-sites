import contact from '@content/contact.json'
import festivals from '@content/festivals.json'
import education from '@content/text/education.json'
import gallery from '@content/text/gallery.json'

import { Card } from '@/components/Card'
import { Ext, PageHead, Placeholder } from '@/components/Parts'
import { Photo } from '@/components/Photo'
import { Programme } from '@/components/Programme'
import { BUILT_AT, rows } from '@/site/concerts'
import { images, type ImageName } from '@/site/images'
import { infoSections } from '@/site/menu'
import { href, MAP, OFFICIAL, type Lang } from '@/site/routes'

const tel = (p: string) => `tel:+4${p.replace(/\s/g, '')}`

export function Festivals({ lang }: { lang: Lang }) {
  const ro = lang === 'ro'
  return (
    <>
      <PageHead lang={lang} image="aida-distributie" title={ro ? 'Festivaluri' : 'Fesztiválok'}
        lead={ro ? 'Patru festivaluri mari împart stagiunea: în ianuarie, mai, octombrie și decembrie. Lor li se adaugă festivalul de muzică de cameră „Tiberius”.' : 'Négy nagy fesztivál tagolja az évadot: januárban, májusban, októberben és decemberben. Hozzájuk társul a „Tiberius” kamarazene-fesztivál.'} />
      <ul className="wrap section cards cards-2">
        {festivals.map((f) => (
          <Card key={f.id} id={f.id} level={2} title={f[lang].name}
            meta={(f.month ? f.month[lang] : ro ? 'muzică de cameră' : 'kamarazene') + (f.since ? (ro ? `, din ${f.since}` : `, ${f.since} óta`) : '')}>
            {f[lang].text.map((p) => <p key={p}>{p}</p>)}
            {f.id === 'silvestri' && <p><a href={href('concerts', lang, '2026-10-01-1900')}>{ro ? 'Concertul de deschidere, 1 octombrie 2026' : 'Nyitó hangverseny, 2026. október 1.'}</a></p>}
            {!f.month && <Placeholder>{ro ? 'De completat: perioada și programul următoarei ediții.' : 'Kiegészítendő: a következő kiadás időpontja és műsora.'}</Placeholder>}
          </Card>
        ))}
      </ul>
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
      <section className="wrap section">
        <h2>{ro ? 'Pentru școli' : 'Iskoláknak'}</h2>
        <div className="measure">
          {x.how.map((p) => <p key={p}>{p}</p>)}
          <p>{ro ? 'Prețuri în Sala mare: 28 lei întreg, 7 lei elevi și studenți, 14 lei pensionari.' : 'Jegyárak a Nagyteremben: teljes ár 28 lej, diákoknak 7 lej, nyugdíjasoknak 14 lej.'} <a href={href('tickets', lang)}>{ro ? 'Toate prețurile' : 'Minden jegyár'}</a></p>
          <Placeholder>{ro ? 'De completat: cum rezervă o clasă întreagă. Până atunci, întrebați casa de bilete, la 0265 261 420.' : 'Kiegészítendő: hogyan foglalhat egy teljes osztály. Addig kérjük, érdeklődjön a jegyirodában: 0265 261 420.'}</Placeholder>
        </div>
      </section>
      <section className="wrap section">
        <h2>{ro ? 'Următoarele teme' : 'Következő témák'}</h2>
        <Programme rows={list} lang={lang} builtAt={BUILT_AT} mode="upcoming" />
      </section>
      <section className="wrap section">
        <h2>{ro ? 'O tradiție din 1950' : 'Hagyomány a kezdetektől'}</h2>
        <div className="measure">{x.history.map((p) => <p key={p}>{p}</p>)}</div>
      </section>
    </>
  )
}

export function Gallery({ lang }: { lang: Lang }) {
  const ro = lang === 'ro'
  return (
    <>
      <PageHead lang={lang} title={ro ? 'Galerie' : 'Galéria'} lead={ro ? 'Fotografii publicate de Filarmonică, cu data concertului acolo unde este cunoscută.' : 'A Filharmónia által közzétett fényképek, a hangverseny dátumával, ahol ismert.'} />
      <div className="wrap section">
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
        <p className="after"><Ext to={gallery.photoPage} lang={lang}>{ro ? 'Mai multe fotografii pe site-ul oficial' : 'További fényképek a hivatalos oldalon'}</Ext></p>
      </div>
      <section className="tint">
        <div className="wrap halves">
          <div id="video">
            <h2>Video</h2>
            <ul className="plain">
              {gallery.videos.map((v) => <li key={v.url}><Ext to={v.url} lang={lang}>{v[lang]}</Ext></li>)}
              <li><Ext to={gallery.videoPage} lang={lang}>{ro ? 'Interviuri și reportaje, pe pagina video oficială' : 'Interjúk és riportok a hivatalos videóoldalon'}</Ext></li>
            </ul>
          </div>
          <div id="audio">
            <h2>{ro ? 'Audio și discografie' : 'Audió és diszkográfia'}</h2>
            <dl className="facts">
              {gallery.discs.map(([y, w, c, so, no]) => (
                <div key={`${y}${w}`}><dt>{y}</dt><dd><strong lang="en">{w}</strong><br />{ro ? 'Dirijor' : 'Vezényel'}: {c}{so ? `; ${String(so).includes(',') ? (ro ? 'soliști' : 'szólisták') : ro ? 'cu' : 'közreműködik:'}${String(so).includes(',') ? ':' : ''} ${so}` : ''}{no ? ` (${no})` : ''}</dd></div>
              ))}
            </dl>
            <p className="after"><Ext to={gallery.audioPage} lang={lang}>{ro ? 'Fragmente audio pe site-ul oficial' : 'Hangminták a hivatalos oldalon'}</Ext></p>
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
      <section className="wrap section">
        <h2>{ro ? 'Telefon și e-mail' : 'Telefon és e-mail'}</h2>
        <ul className="cards cards-4">
          {contact.departments.map((d) => (
            <Card key={d.id} title={d[lang]}>
              <p>{d.phones.map((p) => <span key={p}><a href={tel(p)}>{p}</a><br /></span>)}
                {d.fax && <>Fax: {d.fax}<br /></>}
                <a href={`mailto:${d.email}`}>{d.email}</a></p>
            </Card>
          ))}
        </ul>
        <p className="after"><Ext to={MAP} lang={lang}>{ro ? 'Palatul Culturii pe hartă' : 'A Kultúrpalota a térképen'}</Ext> · <a href={`${href('tickets', lang)}#acces`}>{ro ? 'Acces pentru persoane cu dizabilități' : 'Akadálymentes megközelítés'}</a></p>
      </section>
      <section className="wrap section" id="program">
        <h2>{ro ? 'Program' : 'Munkaprogram'}</h2>
        <h3>{ro ? 'Casa de bilete' : 'Jegyiroda'}</h3>
        <table className="hours"><tbody>
          <tr><th scope="row">{ro ? 'Luni–vineri' : 'Hétfő–péntek'}</th><td>10–13</td></tr>
          <tr><th scope="row">{ro ? 'În zilele de concert' : 'Hangversenynapokon'}</th><td>18–19</td></tr>
        </tbody></table>
        <Placeholder>{ro ? 'De completat: programul secretariatului și programul de audiențe. Paginile oficiale sunt în construcție.' : 'Kiegészítendő: a titkárság és a fogadóórák rendje. A hivatalos oldalak szerkesztés alatt állnak.'}</Placeholder>
      </section>
      <section className="wrap section" id="conducere">
        <h2>{ro ? 'Conducere' : 'Vezetőség'}</h2>
        <ul className="cards">
          {contact.management.map((m) => (
            <Card key={m.name} title={m.name}>
              <p>{m[lang]}</p>
              <p><a href={tel(m.phone)}>{m.phone}</a>{m.email && <><br /><a href={`mailto:${m.email}`}>{m.email}</a></>}</p>
            </Card>
          ))}
        </ul>
        <p className="after"><Ext to={`${OFFICIAL}/main/getPage/5`} lang={lang}>{ro ? 'Personalul de conducere, tehnic și administrativ, pe site-ul oficial' : 'Az adminisztráció teljes névsora a hivatalos oldalon'}</Ext></p>
      </section>
      <section className="wrap section" id="presa">
        <h2>{ro ? 'Relații cu presa' : 'Sajtókapcsolatok'}</h2>
        <p>{contact.management.filter((m) => m.ro.includes('presa')).map((m) => m.name).join(ro ? ' și ' : ' és ')}: <a href="tel:+40265262548">0265 262 548</a></p>
      </section>
    </>
  )
}

export function PublicInfo({ lang }: { lang: Lang }) {
  const ro = lang === 'ro'
  return (
    <>
      <PageHead lang={lang} title={ro ? 'Informații de interes public' : 'Közérdekű információk'}
        lead={ro ? 'Filarmonica este o instituție publică. Documentele oficiale rămân pe site-ul ei; de aici ajungeți direct la fiecare.' : 'A Filharmónia közintézmény. A hivatalos dokumentumok a saját oldalán találhatók; innen közvetlenül elérhetők (román nyelven).'} />
      <ul className="wrap section cards cards-2">
        {infoSections.map((g) => (
          <Card key={g.id} id={g.id} level={2} title={g[lang]}>
            <ul className="plain">{g.links.map((l) => <li key={l.url}><Ext to={l.url} lang={lang}>{l[lang]}</Ext></li>)}</ul>
          </Card>
        ))}
      </ul>
      <section className="wrap section">
        <h2>{ro ? 'Contact pentru solicitări' : 'Kérelmek'}</h2>
        <p className="measure">{ro ? 'Szallós-Farkas Margit, secretar artistic, primește solicitările făcute în baza Legii nr. 544/2001: ' : 'Az 544/2001-es törvény szerinti kérelmeket Szallós-Farkas Margit művészeti titkár fogadja: '}<a href="tel:+40265262548">0265 262 548</a>, <a href="mailto:office@filarmonicams.ro">office@filarmonicams.ro</a>.</p>
      </section>
    </>
  )
}
