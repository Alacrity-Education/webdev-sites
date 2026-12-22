import about from '@content/text/about.json'
import ensembles from '@content/text/ensembles.json'
import rosters from '@content/rosters.json'

import { Card } from '@/components/Card'
import { Duo, Ext, PageHead } from '@/components/Parts'
import { Photo } from '@/components/Photo'
import { concerts, rows } from '@/site/concerts'
import type { ImageName } from '@/site/images'
import { href, OFFICIAL, type Lang } from '@/site/routes'
import { atTime, t } from '@/site/strings'

import { EnsembleCards } from './Home'

export function About({ lang }: { lang: Lang }) {
  const ro = lang === 'ro'
  const x = about[lang]
  return (
    <>
      <PageHead lang={lang} image="palat-fatada" title={ro ? 'Filarmonica' : 'A Filharmónia'} lead={x.lead} />
      {'note' in x && <div className="wrap section"><p className="placeholder">{x.note} <a href={href('about', 'ro')} lang="ro" hrefLang="ro">Filarmonica (română)</a></p></div>}
      <section className="wrap section">
        <h2>{ro ? 'Istorie' : 'Történet'}</h2>
        <dl className="facts">
          {x.history.map(([when, what]) => <div key={when}><dt>{when}</dt><dd>{what}</dd></div>)}
        </dl>
        <p className="after measure">{x.guests}</p>
      </section>
      <section className="wrap section">
        <h2>{ro ? 'Ansambluri' : 'Együttesek'}</h2>
        <EnsembleCards lang={lang} />
        {x.chamber && <p className="after measure">{x.chamber}</p>}
      </section>
      <section className="wrap section" id="palat">
        <Duo image="palat-bolti" lang={lang}>
          <h2>{ro ? 'Palatul Culturii' : 'A Kultúrpalota'}</h2>
          {x.palace.map((p) => <p key={p}>{p}</p>)}
          <p className="actions"><a className="btn btn-second" href={href('tickets', lang)}>{ro ? 'Cum ajungeți la concert' : 'Jegyek és megközelítés'}</a></p>
        </Duo>
      </section>
      <section className="wrap section" id="cartea-de-aur">
        <h2>{ro ? 'Cartea de aur' : 'Aranykönyv'}</h2>
        <p className="measure">{ro ? 'Au semnat în Cartea de aur a Filarmonicii, printre alții:' : 'A Filharmónia Aranykönyvében többek között az ő soraik olvashatók:'} {about.golden.join(', ')}.</p>
        <p className="after"><Ext to={`${OFFICIAL}/main/getPage/21`} lang={lang}>{ro ? 'Paginile scanate' : 'A beszkennelt oldalak'}</Ext></p>
      </section>
      <section className="wrap section">
        <h2>{ro ? 'Parteneri' : 'Partnerek'}</h2>
        <p className="measure">{ro ? 'Filarmonica funcționează în subordinea Consiliului Județean Mureș, care îi asigură baza materială și financiară. Pe materialele sale apar și:' : 'A Filharmónia Maros Megye Tanácsának alárendelt intézmény. Kiadványain a következő partnerek szerepelnek még:'} {about.partners.slice(1).join(', ')}.</p>
        {x.year && <p className="after measure">{x.year} <Ext to={`${OFFICIAL}/main/getPage/20`} lang={lang}>Rapoarte de activitate</Ext></p>}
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
      <div className="wrap section halves">
        <section>
          <h2>{ro ? 'Despre' : 'Bemutatkozás'}</h2>
          {e[lang].text.map((p) => <p key={p}>{p}</p>)}
          {page === 'quartet' && <p><Ext to={`${OFFICIAL}/main/getPage/34`} lang={lang}>{ro ? 'Galeria foto a cvartetului' : 'A vonósnégyes fotógalériája'}</Ext></p>}
        </section>
        <section>
          <h2>{ro ? 'Pe scenă în ianuarie 2027' : 'Színpadon 2027 januárjában'}</h2>
          <ul className="cards cards-1">
            {list.map((r) => <Card key={r.id} href={r.href} title={r.title} meta={`${r.when}, ${atTime(lang, r.time)}`} />)}
          </ul>
          {'image2' in e && <div className="after"><Photo name={e.image2 as ImageName} lang={lang} sizes="450px" /></div>}
        </section>
      </div>
      <section className="tint">
        <div className="wrap">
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
      {ensembles.conductors.map((c) => (
        <section key={c.name} className="wrap section">
          <Duo image={c.image as ImageName} lang={lang}>
            <h2>{c.name}</h2>
            <p><strong>{c[lang].role}</strong></p>
            {c[lang].text.map((p) => <p key={p}>{p}</p>)}
          </Duo>
        </section>
      ))}
      <p className="wrap section">{ro ? 'Corul Mixt este condus de Albert Zsuzsa Katalin.' : 'A Vegyeskart Albert Zsuzsa Katalin vezeti.'} <a href={href('choir', lang)}>{t(lang).nav.choir}</a></p>
    </>
  )
}
