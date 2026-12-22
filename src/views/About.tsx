import about from '@content/text/about.json'
import ensembles from '@content/text/ensembles.json'
import rosters from '@content/rosters.json'

import { Ext, PageHead } from '@/components/Parts'
import { Photo } from '@/components/Photo'
import { concerts, rows } from '@/site/concerts'
import type { ImageName } from '@/site/images'
import { href, OFFICIAL, type Lang, type PageKey } from '@/site/routes'
import { t } from '@/site/strings'

const FAMILY: PageKey[] = ['orchestra', 'choir', 'quartet', 'conductors']

const Family = ({ lang, current }: { lang: Lang; current?: PageKey }) => (
  <nav className="wrap family" aria-label={lang === 'ro' ? 'Ansamblurile Filarmonicii' : 'A Filharmónia együttesei'}>
    {(['about', ...FAMILY] as PageKey[]).map((k) => (
      <a key={k} href={href(k, lang)} aria-current={k === current ? 'page' : undefined}>{k === 'about' ? (lang === 'ro' ? 'Istorie și sediu' : 'Történet és székhely') : t(lang).nav[k]}</a>
    ))}
  </nav>
)

export function About({ lang }: { lang: Lang }) {
  const ro = lang === 'ro'
  const x = about[lang]
  return (
    <>
      <PageHead lang={lang} image="palat-fatada" title={ro ? 'Filarmonica' : 'A Filharmónia'} lead={x.lead} />
      <Family lang={lang} current="about" />
      {'note' in x && <div className="wrap"><p className="placeholder">{x.note} <a href={href('about', 'ro')} lang="ro" hrefLang="ro">Filarmonica (română)</a></p></div>}
      <section className="wrap block split">
        <div className="split-head"><h2>{ro ? 'Istorie' : 'Történet'}</h2></div>
        <div>
          <dl className="history">
            {x.history.map(([when, what]) => <div key={when}><dt>{when}</dt><dd>{what}</dd></div>)}
          </dl>
          <p className="guests">{x.guests}</p>
        </div>
      </section>
      <section className="palace" id="palat">
        <Photo name="palat-bolti" lang={lang} />
        <div className="palace-text">
          <h2>{ro ? 'Palatul Culturii' : 'A Kultúrpalota'}</h2>
          {x.palace.map((p) => <p key={p}>{p}</p>)}
          <p><a className="more" href={href('tickets', lang)}>{ro ? 'Cum ajungeți la concert' : 'Jegyek és megközelítés'}</a></p>
        </div>
      </section>
      <section className="wrap block split">
        <div className="split-head">
          <h2>{ro ? 'Cartea de aur' : 'Aranykönyv'}</h2>
          <p><Ext className="more" to={`${OFFICIAL}/main/getPage/21`} lang={lang}>{ro ? 'Paginile scanate' : 'A beszkennelt oldalak'}</Ext></p>
        </div>
        <div>
          <p className="measure">{ro ? 'Au semnat în Cartea de aur a Filarmonicii, printre alții:' : 'A Filharmónia Aranykönyvében többek között az ő soraik olvashatók:'}</p>
          <p className="golden">{about.golden.map((n, i) => <span key={n}><span className="keep">{n}{i < about.golden.length - 1 && ' ·'}</span> </span>)}</p>
          {x.chamber && <><h3>{ro ? 'Formații camerale' : ''}</h3><p className="measure">{x.chamber}</p></>}
          {x.year && <p className="measure">{x.year} <Ext to={`${OFFICIAL}/main/getPage/20`} lang={lang}>Rapoarte de activitate</Ext></p>}
        </div>
      </section>
      <section className="wrap block split block-last">
        <div className="split-head"><h2>{ro ? 'Parteneri' : 'Partnerek'}</h2></div>
        <div>
          <p className="measure">{ro ? 'Filarmonica funcționează în subordinea Consiliului Județean Mureș, care îi asigură baza materială și financiară. Pe materialele sale apar și:' : 'A Filharmónia Maros Megye Tanácsának alárendelt intézmény. Kiadványain a következő partnerek szerepelnek még:'}</p>
          <ul className="partners">{about.partners.slice(1).map((p) => <li key={p}>{p}</li>)}</ul>
        </div>
      </section>
    </>
  )
}

const SLUG = { orchestra: 'orchestra', choir: 'corul-mixt', quartet: 'cvartetul-tiberius' } as const
const PLAYS = { orchestra: /Orchestra Simfonică/, choir: /Corul Mixt/, quartet: /Cvartetul de coarde „Tiberius”/ }

export function Ensemble({ lang, page }: { lang: Lang; page: keyof typeof SLUG }) {
  const ro = lang === 'ro'
  const e = ensembles[SLUG[page]]
  const roster = rosters[SLUG[page]] as { ro: string; hu: string; names: string[][] }[]
  const role: Record<string, string> = ro ? { cm: 'concertmaestru', sp: 'șef de partidă' } : { cm: 'hangversenymester', sp: 'szólamvezető' }
  const playing = concerts.filter((c) => c.status !== 'cancelled' && c.ro.performers.some((p) => p.names.some((n) => PLAYS[page].test(n)))).map((c) => c.id)
  const list = rows(lang).filter((r) => playing.includes(r.id) && r.month === '2027-01')
  return (
    <>
      <PageHead lang={lang} image={e.image as ImageName} title={e[lang].name} lead={e[lang].short} trail="about" />
      <Family lang={lang} current={page} />
      <div className="wrap block ensemble">
        <section className="prose">
          {e[lang].text.map((p) => <p key={p}>{p}</p>)}
        </section>
        <section>
          <h2>{ro ? 'Pe scenă în ianuarie 2027' : 'Színpadon 2027 januárjában'}</h2>
          <ul className="fest-list">
            {list.map((r) => <li key={r.id}><span>{r.dayMonth}</span><a href={r.href}>{r.title}</a></li>)}
          </ul>
          {'image2' in e && <Photo name={e.image2 as ImageName} lang={lang} sizes="450px" className="small-photo" />}
        </section>
      </div>
      <section className="roster-band">
        <div className="wrap block">
          <h2>{ro ? 'Componența, stagiunea 2026–2027' : 'Névsor, 2026–2027-es évad'}</h2>
          <div className={`roster roster-${page}`}>
            {roster.map((g) => (
              <section key={g.ro}>
                <h3>{g[lang]}</h3>
                <ul>{g.names.map(([n, r]) => <li key={n}>{n}{r && <em>, {role[r]}</em>}</li>)}</ul>
              </section>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export function Conductors({ lang }: { lang: Lang }) {
  const ro = lang === 'ro'
  return (
    <>
      <PageHead lang={lang} title={ro ? 'Dirijori' : 'Karmesterek'} trail="about"
        lead={ro ? 'Dirijorul permanent al Orchestrei Simfonice și principalul ei dirijor invitat.' : 'A Szimfonikus Zenekar állandó karmestere és fő vendégkarmestere.'} />
      <Family lang={lang} current="conductors" />
      <div className="wrap block block-last conductors">
        {ensembles.conductors.map((c) => (
          <section key={c.name}>
            <Photo name={c.image as ImageName} lang={lang} sizes="(min-width: 900px) 40vw, 100vw" />
            <div>
              <h2>{c.name}</h2>
              <p className="role">{c[lang].role}</p>
              {c[lang].text.map((p) => <p key={p}>{p}</p>)}
            </div>
          </section>
        ))}
        <p className="aside-note">{ro ? 'Corul Mixt este condus de Albert Zsuzsa Katalin.' : 'A Vegyeskart Albert Zsuzsa Katalin vezeti.'} <a href={href('choir', lang)}>{t(lang).nav.choir}</a></p>
      </div>
    </>
  )
}
