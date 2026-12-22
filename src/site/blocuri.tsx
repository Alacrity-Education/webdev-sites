import Link from 'next/link'
import React from 'react'

import harta from '../../content/harta.json'
import noutati from '../../content/noutati.json'
import { AnScolar } from './AnScolar'
import { CautaCerc } from './Cauta'
import { cercuri, cluburi, domenii, orarPentru, randuri, ZILE, type Cerc } from './date'
import { formatDate } from './dates'
import { Zile } from './Orare'
import { OrarZi } from './OrarZi'
import { Poza } from './Poza'
import { Actiuni, Leg, Lipsa, SITE_OFICIAL, TELEFON, tipo, type Actiune } from './Text'

const locuri = [{ slug: 'craiova', nume: 'Craiova' }, ...cluburi.map(({ slug, nume }) => ({ slug, nume }))]

const Titlu = ({ children, id }: { children?: string; id?: string }) => (children ? <h2 id={id}>{tipo(children)}</h2> : null)

export const Erou = ({ titlu, text }: { titlu: string; text: string }) => (
  <section className="erou">
    <div className="container erou-sus">
      <div className="erou-text">
        <h1>{titlu}</h1>
        <p>{tipo(text)}</p>
      </div>
      <img
        src="/images/emblema-900.webp"
        srcSet="/images/emblema-480.webp 480w, /images/emblema-900.webp 900w, /images/emblema-1400.webp 1400w"
        sizes="(min-width: 900px) 660px, 100vw"
        width={1400}
        height={1158}
        alt="Emblema Palatului Copiilor Craiova: un profil de copil cu părul făcut din turnuri cu flamuri, măști de teatru, dansatori, luptători de karate, note și taste"
        fetchPriority="high"
      />
    </div>
    <div className="erou-jos">
      <form className="container cauta" action="/cercuri" aria-label="Caută un cerc">
        <strong>Ce cerc i se potrivește?</strong>
        <label>Vârsta copilului
          <select name="varsta" defaultValue="">
            <option value="">Oricare</option>
            {Array.from({ length: 16 }, (_, i) => i + 4).map((v) => <option key={v} value={v}>{v} ani</option>)}
          </select>
        </label>
        <label>Ziua
          <select name="zi" defaultValue="">
            <option value="">Oricare</option>
            {ZILE.map((z, i) => <option key={z} value={i}>{z}</option>)}
          </select>
        </label>
        <label>Unde
          <select name="loc" defaultValue="craiova">
            {locuri.map((l) => <option key={l.slug} value={l.slug}>{l.nume}</option>)}
          </select>
        </label>
        <button className="buton buton-deschis">Arată cercurile</button>
      </form>
    </div>
  </section>
)

export const Antet = ({ titlu, text, inapoi }: { titlu: string; text?: string; inapoi?: Actiune }) => (
  <section className="antet">
    <div className="container">
      {inapoi && <p className="inapoi"><Link href={inapoi.url}>{tipo(inapoi.label)}</Link></p>}
      <h1>{tipo(titlu)}</h1>
      {text && <p>{tipo(text)}</p>}
    </div>
  </section>
)

type TextProps = { id?: string; titlu?: string; p?: string[]; lista?: string[]; lipsa?: string[]; legaturi?: Actiune[]; actiuni?: Actiune[]; pal?: boolean }
export const Text = ({ id, titlu, p, lista, lipsa, legaturi, actiuni, pal }: TextProps) => (
  <section className={pal ? 'sectiune pal' : 'sectiune'} id={id}>
    <div className="container doua">
      <Titlu>{titlu}</Titlu>
      <div className="proza">
        {p?.map((x) => <p key={x}>{tipo(x)}</p>)}
        {lista && <ul>{lista.map((x) => <li key={x}>{tipo(x)}</li>)}</ul>}
        {lipsa?.map((x) => <Lipsa key={x}>{tipo(x)}</Lipsa>)}
        {legaturi && <ul className="legaturi">{legaturi.map((l) => <li key={l.url + l.label}><Leg url={l.url}>{tipo(l.label)}</Leg></li>)}</ul>}
        <Actiuni actiuni={actiuni} />
      </div>
    </div>
  </section>
)

/** The five domains with their circles, as text rows. */
export const Domenii = ({ titlu, text }: { titlu: string; text?: string }) => (
  <section className="sectiune">
    <div className="container">
      <Titlu>{titlu}</Titlu>
      {text && <p className="intro">{tipo(text)}</p>}
      <dl className="domenii">
        {domenii.map((d) => (
          <div key={d.id}>
            <dt><Link href={`/cercuri#${d.id}`}>{tipo(d.scurt)}</Link></dt>
            <dd>
              <ul>
                {cercuri.filter((c) => c.domeniu === d.id).map((c) => (
                  <li key={c.slug}><Link href={`/cercuri/${c.slug}`}>{tipo(c.nume)}</Link></li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
)

type Noutate = { data: string; pana?: string; tip: string; titlu: string; text: string; url: string; legatura: string }
const stiri = noutati as Noutate[]

const Stire = ({ n, h: H }: { n: Noutate; h: 'h2' | 'h3' }) => (
  <li>
    <time dateTime={n.data}>{formatDate(n.data)}</time>
    <div>
      <H>{tipo(n.titlu)}</H>
      <p>{tipo(n.text)}</p>
      <p><Leg url={n.url}>{tipo(n.legatura)}</Leg></p>
    </div>
  </li>
)

export const Acum = ({ titlu, cate }: { titlu: string; cate: number }) => (
  <section className="sectiune pal">
    <div className="container doua">
      <div>
        <Titlu>{titlu}</Titlu>
        <AnScolar />
        <Actiuni actiuni={[{ label: 'Orarul pe zile', url: '/orar' }, { label: 'Toate anunțurile', url: '/avizier' }]} />
      </div>
      <ul className="stiri">{stiri.slice(0, cate).map((n) => <Stire key={n.titlu} n={n} h="h3" />)}</ul>
    </div>
  </section>
)

export const Anunturi = ({ id, titlu, nota }: { id?: string; titlu: string; nota?: string }) => (
  <section className="sectiune" id={id}>
    <div className="container doua">
      <div>
        <Titlu>{titlu}</Titlu>
        {nota && <p>{tipo(nota)}</p>}
      </div>
      <ul className="stiri">{stiri.map((n) => <Stire key={n.titlu} n={n} h="h3" />)}</ul>
    </div>
  </section>
)

export const Lucrari = ({ id, titlu, text, randuri: r, actiuni }: { id?: string; titlu: string; text: string; randuri: number[][]; actiuni?: Actiune[] }) => (
  <section className="sectiune" id={id}>
    <div className="container">
      <Titlu>{titlu}</Titlu>
      <p className="intro">{tipo(text)}</p>
      <div className="lucrari">
        {r.map((rand, i) => <div key={i}>{rand.map((poza) => <Poza key={poza} id={poza} />)}</div>)}
      </div>
      <Actiuni actiuni={actiuni} />
    </div>
  </section>
)

const eticheta: Record<string, [number, number, 'start' | 'end']> = {
  craiova: [18, 6, 'start'], calafat: [16, -2, 'start'], 'poiana-mare': [16, 8, 'start'], segarcea: [16, 6, 'start'],
  bailesti: [16, 6, 'start'], filiasi: [16, 6, 'start'], dabuleni: [-14, -10, 'end'],
}

/** Dolj county with the Palace and its six clubs. */
export const Harta = () => (
  <figure className="harta">
    <svg viewBox={`0 0 ${harta.w} ${harta.h}`} role="img" aria-label="Harta județului Dolj cu Palatul Copiilor din Craiova și cele șase cluburi: Calafat, Poiana Mare, Segarcea, Băilești, Filiași și Dăbuleni">
      <path d={harta.contur} />
      {locuri.map(({ slug, nume }) => {
        const [x, y] = harta.puncte[slug as keyof typeof harta.puncte] as [number, number]
        const [dx, dy, a] = eticheta[slug]!
        return (
          <g key={slug} data-palat={slug === 'craiova' || undefined}>
            <circle cx={x} cy={y} r={slug === 'craiova' ? 11 : 7} />
            <text x={x + dx} y={y + dy} textAnchor={a}>{nume}</text>
          </g>
        )
      })}
    </svg>
    <figcaption>Contur: © contribuitorii <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a></figcaption>
  </figure>
)

export const Cluburi = ({ titlu, text }: { titlu?: string; text?: string }) => (
  <section className="sectiune pal">
    <div className="container cluburi">
      <div>
        <Titlu>{titlu}</Titlu>
        {text && <p className="intro">{tipo(text)}</p>}
        <ul>
          {cluburi.map((c) => (
            <li key={c.slug}>
              <Link href={`/cluburi/${c.slug}`}>{c.nume}</Link>
              <span>{tipo(c.cercuri.map((x) => x.nume).join('\u00a0· '))}</span>
            </li>
          ))}
        </ul>
      </div>
      <Harta />
    </div>
  </section>
)

const RandCerc = ({ c }: { c: Cerc }) => (
  <li>
    <Link href={`/cercuri/${c.slug}`}>{tipo(c.nume)}</Link>
    <span>de la {c.varsta} ani</span>
    <Zile orare={orarPentru('craiova', c.slug)} />
  </li>
)

export const Cauta = () => (
  <section className="sectiune">
    <div className="container">
      <CautaCerc randuri={randuri} locuri={locuri}>
        {domenii.map((d) => (
          <section key={d.id} id={d.id} className="domeniu">
            <h2>{tipo(d.scurt)}</h2>
            <ul>{cercuri.filter((c) => c.domeniu === d.id).map((c) => <RandCerc key={c.slug} c={c} />)}</ul>
          </section>
        ))}
      </CautaCerc>
    </div>
  </section>
)

export const Orar = () => (
  <section className="sectiune">
    <div className="container"><OrarZi randuri={randuri} locuri={locuri} /></div>
  </section>
)

type Pas = { titlu: string; text: string; actiuni?: Actiune[] }
export const Pasi = ({ titlu, pasi }: { titlu: string; pasi: Pas[] }) => (
  <section className="sectiune">
    <div className="container doua">
      <Titlu>{titlu}</Titlu>
      <ol className="pasi">
        {pasi.map((p) => (
          <li key={p.titlu}>
            <h3>{tipo(p.titlu)}</h3>
            <p>{tipo(p.text)}</p>
            {p.actiuni && <ul className="legaturi">{p.actiuni.map((a) => <li key={a.url}><Leg url={a.url}>{tipo(a.label)}</Leg></li>)}</ul>}
          </li>
        ))}
      </ol>
    </div>
  </section>
)

const FORMULAR_PALAT = 'https://forms.cloud.microsoft/e/9jxhvts5r7'
export const Formulare = ({ id, titlu, text }: { id?: string; titlu: string; text: string }) => (
  <section className="sectiune pal" id={id}>
    <div className="container doua">
      <div>
        <Titlu>{titlu}</Titlu>
        <p>{tipo(text)}</p>
      </div>
      <ul className="formulare">
        {[{ slug: 'craiova', nume: 'Palatul Copiilor, Craiova', formular: FORMULAR_PALAT }, ...cluburi].map((c) => (
          <li key={c.slug}><Leg url={c.formular}>{c.nume}</Leg></li>
        ))}
      </ul>
    </div>
  </section>
)

type Grup = { id?: string; titlu: string; text?: string; legaturi: (Actiune & { data?: string })[] }
export const Documente = ({ grupuri }: { grupuri: Grup[] }) => (
  <section className="sectiune">
    <div className="container documente">
      {grupuri.map((g) => (
        <div key={g.titlu} id={g.id} className="doua">
          <h2>{tipo(g.titlu)}</h2>
          <div>
            {g.text && <p>{tipo(g.text)}</p>}
            <ul className="legaturi">
              {g.legaturi.map((l) => (
                <li key={l.url}><Leg url={l.url}>{tipo(l.label)}</Leg>{l.data && <small>{tipo(l.data)}</small>}</li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </div>
  </section>
)

/** Teachers, taken from the published timetable. */
export const Cadre = ({ id, titlu, text }: { id?: string; titlu: string; text: string }) => (
  <section className="sectiune pal" id={id}>
    <div className="container">
      <Titlu>{titlu}</Titlu>
      <p className="intro">{tipo(text)}</p>
      <div className="cadre">
        {locuri.map((l) => {
          const oameni = new Map<string, Set<string>>()
          for (const r of randuri.filter((x) => x.loc === l.slug))
            for (const nume of r.prof.split(' / ')) oameni.set(nume, (oameni.get(nume) ?? new Set()).add(r.nume))
          if (!oameni.size) return null
          return (
            <div key={l.slug}>
              <h3>{l.nume}</h3>
              <ul>
                {[...oameni].sort(([a], [b]) => a.localeCompare(b, 'ro')).map(([nume, ce]) => (
                  <li key={nume}><strong>{tipo(nume)}</strong> {tipo([...ce].join(', '))}</li>
                ))}
              </ul>
            </div>
          )
        })}
      </div>
    </div>
  </section>
)

export const Contact = () => (
  <section className="sectiune">
    <div className="container contact">
      <div>
        <h2>Palatul Copiilor Craiova</h2>
        <dl className="fapte">
          <div><dt>Adresa</dt><dd>Strada Simion Bărnuțiu nr. 20, 200382 Craiova, județul Dolj<br /><Leg url="https://www.openstreetmap.org/search?query=Strada%20Simion%20B%C4%83rnu%C8%9Biu%2C%20Craiova">Vezi strada pe hartă</Leg></dd></div>
          <div><dt>Telefon și fax</dt><dd><a href="tel:+40351413110">{TELEFON}</a></dd></div>
          <div><dt>E-mail</dt><dd><a href="mailto:pccraiova@gmail.com">pccraiova@gmail.com</a></dd></div>
          <div><dt>Director</dt><dd>prof. Eugenia Pascu<br />{tipo('Audiențe: marți 10:00–12:00 și joi 14:00–16:00')}</dd></div>
          <div><dt>Rețele</dt><dd><Leg url="https://www.facebook.com/palatulcopiilor.craiova">Facebook</Leg><br /><Leg url="https://www.youtube.com/channel/UCyjofkuwxQJTLZKBmxbuNUg">YouTube</Leg></dd></div>
        </dl>
        <Lipsa>programul secretariatului. În calendarul de înscriere 2024–2025, programul era 9:00–16:00.</Lipsa>
      </div>
      <div>
        <h2>Cluburile Copiilor</h2>
        <p>Cele șase cluburi sunt structuri ale Palatului Copiilor Craiova. Pentru orice întrebare despre ele, poți suna la Palat.</p>
        <ul className="legaturi">{cluburi.map((c) => <li key={c.slug}><Link href={`/cluburi/${c.slug}`}>{c.nume}</Link></li>)}</ul>
        <Lipsa>adresele și telefoanele cluburilor.</Lipsa>
        <p>Vrei să trimiți un mesaj? Pagina de <Leg url={`${SITE_OFICIAL}/?page_id=199`}>contact de pe site-ul oficial</Leg> are un formular.</p>
      </div>
    </div>
  </section>
)

