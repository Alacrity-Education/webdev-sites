import type { ReactNode } from 'react'

import { CHECKED } from '@content/performances'
import { older, romanian, shows, type Show } from '@content/shows'
import { contact } from '@content/info'
import { Past, Upcoming } from '@/components/Dates'
import { Card, Ext, PageHead, Placeholder } from '@/components/Parts'
import { Photo } from '@/components/Photo'
import { longDate, today } from '@/site/dates'
import { linesOf, sectionName } from '@/site/lines'
import { href, TICKETS, type Lang } from '@/site/routes'

const built = today()

export const ShowCard = ({ show, lang, as }: { show: Show; lang: Lang; as?: 'h2' | 'h3' }) => (
  <Card
    as={as}
    to={href('shows', lang, show.slug)}
    title={show.title}
    titleLang="hu"
    meta={[show.year, show.kind[lang]].filter(Boolean).join(' · ')}
    image={show.photos[0]
      ? <Photo name={show.photos[0]} lang={lang} decorative sizes="(min-width: 1000px) 26rem, (min-width: 640px) 48vw, 94vw" />
      : show.poster && <img className="from-poster" src={show.poster.src} width={show.poster.width} height={show.poster.height} alt="" loading="lazy" />}
  >
    {lang === 'ro' && show.meaning && <p className="quiet">„{show.meaning}”</p>}
  </Card>
)

export const noneText = (lang: Lang) => (lang === 'ro'
  ? `Pe paginile oficiale nu este anunțată nicio reprezentație viitoare (verificat pe ${longDate('ro', CHECKED)}).`
  : `A hivatalos oldalakon jelenleg nincs meghirdetett előadás (utolsó ellenőrzés: ${longDate('hu', CHECKED)}).`)

export function Shows({ lang }: { lang: Lang }) {
  const ro = lang === 'ro'
  const pictured = shows.filter((s) => s.photos.length || s.slug === 'ami-elvalaszt-es-osszekot')
  const rest = shows.filter((s) => !pictured.includes(s))
  const magyar = (
    <section className="wrap section" key="hu" id="sectia-maghiara">
      <h2>{sectionName[lang].hu}</h2>
      {ro && <p className="intro">Titlurile rămân în maghiară; sub fiecare este traducerea.</p>}
      <ul className="cards">{pictured.map((s) => <ShowCard key={s.slug} show={s} lang={lang} />)}</ul>
      <ul className="titles after-l">
        {rest.map((s) => (
          <li key={s.slug}>
            <a href={href('shows', lang, s.slug)} lang="hu">{s.title}</a>
            <span>{ro && s.meaning ? `„${s.meaning}”. ` : ''}{s.kind[lang]}</span>
          </li>
        ))}
      </ul>
      <details className="more after-l">
        <summary>{ro ? 'Spectacole mai vechi' : 'Korábbi műsorok'}</summary>
        <ul className="titles">{older.map((o) => <li key={o.title}><strong lang="hu">{o.title}</strong><span>{o[lang]}</span></li>)}</ul>
      </details>
    </section>
  )
  const romanianPart = (
    <section className={ro ? 'wrap section' : 'tint'} key="ro" id="sectia-romana">
      <div className={ro ? undefined : 'wrap'}>
        <h2>{sectionName[lang].ro}</h2>
        <p className="intro">{ro ? 'Spectacole de folclor din județul Mureș și din alte zone ale țării, din anii 2023–2025, după rapoartele de activitate.' : 'Román folklórműsorok Maros megyéből és az ország más vidékeiről, a 2023–2025-ös tevékenységi jelentések alapján.'}</p>
        <div className="columns-3">
          {romanian.map((y) => (
            <section key={y.year}>
              <h3>{y.year}</h3>
              <ul className="titles titles-stacked">{y.items.map((i) => <li key={i.title}><strong lang="ro">{i.title}</strong>{i[lang] && <span>{i[lang]}</span>}</li>)}</ul>
            </section>
          ))}
        </div>
        <Placeholder>{ro ? 'De completat de ansamblu: prezentările și fotografiile spectacolelor secției române.' : 'Az együttes pótlására vár: a román tagozat műsorainak ismertetői és fényképei.'}</Placeholder>
      </div>
    </section>
  )
  return (
    <>
      <PageHead
        lang={lang}
        title={ro ? 'Repertoriu' : 'Műsoraink'}
        lead={ro ? 'Folclor, teatru-dans și spectacole pentru copii, create de cele două secții.' : 'Folklórműsorok, táncszínház és mesejátékok a két tagozat műsorán.'}
      />
      {ro ? [romanianPart, magyar] : [magyar, romanianPart]}
    </>
  )
}

const Side = ({ title, children }: { title: string; children: ReactNode }) => <section className="boxed"><h2>{title}</h2>{children}</section>

export function ShowPage({ lang, show }: { lang: Lang; show: Show }) {
  const ro = lang === 'ro'
  const played = linesOf(lang, (p) => p.show === show.slug)
  const [first, ...more] = show.photos
  const credits = show.credits.length > 0 && <dl className="credits">{show.credits.map(([k, v]) => <div key={k.ro}><dt>{k[lang]}</dt><dd>{v}</dd></div>)}</dl>
  const team = ro ? 'Echipa' : 'Alkotók'
  const others = shows.filter((s) => s.slug !== show.slug && s.photos.length).slice(0, 3)
  return (
    <>
      <PageHead
        lang={lang}
        trail="shows"
        title={show.title}
        titleLang="hu"
        image={first}
        lead={<>
          {ro && show.meaning && <p className="quiet">„{show.meaning}”</p>}
          <p>{show.lead[lang]}</p>
          <p className="kind">{[show.kind[lang], show.year && (ro ? `premieră în ${show.year}` : `bemutató: ${show.year}`)].filter(Boolean).join(' · ')}</p>
        </>}
      />
      <div className="wrap section with-side">
        <div className="text">
          <h2>{ro ? 'Despre spectacol' : 'Az előadásról'}</h2>
          {show.body[lang].map((p) => <p key={p}>{p}</p>)}
          {show.video && <p className="after"><Ext className="btn btn-second" to={show.video.url} lang={lang}>{ro ? 'Vezi filmul' : 'Videó'}</Ext></p>}
          {!first && credits && <><h2>{team}</h2>{credits}</>}
          {more.length > 0 && <ul className="shots">{more.map((n) => <li key={n}><Photo name={n} lang={lang} sizes="(min-width: 1000px) 24rem, 94vw" /></li>)}</ul>}
        </div>
        <aside className="side">
          {show.poster && <img className="poster" src={show.poster.src} width={show.poster.width} height={show.poster.height} alt={ro ? `Afișul spectacolului „${show.title}”` : `${show.title}: plakát`} loading="lazy" />}
          {first && credits && <Side title={team}>{credits}</Side>}
          {played.length > 0 && (
            <Side title={ro ? 'Reprezentații recente' : 'Legutóbbi előadások'}>
              <ul className="plain">
                {played.map((l) => <li key={l.key}><strong>{longDate(lang, l.date)}</strong>{l.place && <><br />{l.place}</>}</li>)}
              </ul>
            </Side>
          )}
          <p><Ext to={show.source} lang={lang}>{ro ? 'Pe site-ul oficial, în maghiară' : 'A hivatalos oldalon'}</Ext></p>
        </aside>
      </div>
      <section className="tint">
        <div className="wrap">
          <h2>{ro ? 'Alte spectacole' : 'További műsorok'}</h2>
          <ul className="cards">{others.map((s) => <ShowCard key={s.slug} show={s} lang={lang} />)}</ul>
        </div>
      </section>
    </>
  )
}

export function Programme({ lang }: { lang: Lang }) {
  const ro = lang === 'ro'
  const lines = linesOf(lang)
  return (
    <>
      <PageHead lang={lang} title="Program" lead={ro ? 'Reprezentațiile anunțate și cele susținute în 2025 și 2026.' : 'A meghirdetett előadások, valamint a 2025-ös és 2026-os fellépések.'} />
      <section className="wrap section">
        <h2>{ro ? 'Urmează' : 'Következő előadások'}</h2>
        <Upcoming lines={lines} built={built} none={noneText(lang)} />
        <p className="actions">
          <Ext className="btn" to={TICKETS} lang={lang}>{ro ? 'Bilete online' : 'Online jegyvásárlás'}</Ext>
          <Ext className="btn btn-second" to={contact.facebook} lang={lang}>Facebook</Ext>
        </p>
      </section>
      <section className="wrap section">
        <h2>{ro ? 'Au avut loc' : 'Korábbi fellépések'}</h2>
        <p className="intro">
          {ro
            ? 'Reprezentațiile cu dată cunoscută din raportul de activitate pe 2025 și din noutățile din 2026. În 2025 au fost în total 110.'
            : 'A 2025-ös tevékenységi jelentésben és a 2026-os hírekben dátummal szereplő fellépések. 2025-ben összesen 110 előadás volt.'}
        </p>
        <Past
          lines={lines}
          built={built}
          label={ro ? 'Alege secția' : 'Tagozat'}
          more={ro ? 'Arată și restul' : 'A többi fellépés'}
          filters={[['', ro ? 'Ambele secții' : 'Mindkét tagozat'], ['ro', sectionName[lang].ro], ['hu', sectionName[lang].hu]]}
        />
      </section>
    </>
  )
}
