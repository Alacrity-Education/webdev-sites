import Link from 'next/link'
import React from 'react'

import { Cauta } from './Cauta'
import { loturi } from './date'
import { formatDate } from './dates'
import { ListaHotarari } from './ListaHotarari'
import { Poza } from './Poza'
import { Audiente, Program } from './Program'
import { A, Actiuni, Lipsa, T, tipo, type Legatura } from './Text'

type Baza = { id?: string; titlu?: string; intro?: string; sursa?: string; fond?: boolean }

const Sectiune: React.FC<Baza & { className?: string; children?: React.ReactNode }> = ({
  id, titlu, intro, sursa, fond, className = '', children,
}) => (
  <section id={id} className={fond ? 'fond' : undefined}>
    <div className={`container sectiune ${className}`}>
      {titlu && <h2>{tipo(titlu)}</h2>}
      {intro && <p className="intro"><T>{intro}</T></p>}
      {children}
      {sursa && <p className="sursa">Document: <T>{sursa}</T></p>}
    </div>
  </section>
)

/** The open ring with an arrow from the association's logo. */
const Sageata: React.FC = () => (
  <svg className="inel" viewBox="36 23 88 101" aria-hidden="true">
    <path d="M122.6 77.4A42.7 42.7 0 1 1 78.9 38.3L78.9 24.2 108.8 43.2 78.9 61.8 78.9 49.9A31.2 31.2 0 1 0 111.1 77.4Z" fill="currentColor" />
  </svg>
)

export const Erou = ({ titlu, text, poza }: { titlu: string; text: string; poza: number }) => (
  <div className="erou">
    <div className="erou-text">
      <h1>{tipo(titlu)}</h1>
      <p><T>{text}</T></p>
      <Cauta />
    </div>
    <Poza id={poza} prima />
  </div>
)

export const Antet = ({ titlu, text, sus }: { titlu: string; text?: string; sus?: Legatura[] }) => (
  <div className="antet">
    <div className="container">
      <div>
        {sus && (
          <nav aria-label="Unde ești" className="firimituri">
            {sus.map((l) => <Link key={l.url} href={l.url}>{l.label}</Link>)}
          </nav>
        )}
        <h1>{tipo(titlu.replace(/\//g, '/​'))}</h1>
        {text && <p><T>{text}</T></p>}
      </div>
      <Sageata />
    </div>
  </div>
)

export const Cautare = (p: Baza) => <Sectiune {...p}><Cauta /></Sectiune>

export const Servicii = ({ carduri, ...p }: Baza & { carduri: { titlu: string; text: string; url: string }[] }) => (
  <Sectiune {...p}>
    <ul className="carduri">
      {carduri.map((c) => (
        <li key={c.url} className="card">
          <h3><Link href={c.url}>{tipo(c.titlu)}</Link></h3>
          <p>{tipo(c.text)}</p>
        </li>
      ))}
    </ul>
  </Sectiune>
)

export const TextSimplu = ({ p, lista, lipsa, poza, legenda, actiuni, ...s }: Baza & {
  p?: string[]; lista?: string[]; lipsa?: string[]; poza?: number; legenda?: string; actiuni?: Legatura[]
}) => (
  <Sectiune {...s} className={poza ? 'cu-poza' : ''}>
    <div className="proza">
      {p?.map((x) => <p key={x}><T>{x}</T></p>)}
      {lista && <ul className="lista">{lista.map((x) => <li key={x}><T>{x}</T></li>)}</ul>}
      {lipsa?.map((x) => <p key={x}><Lipsa>{x}</Lipsa></p>)}
      {actiuni && <Actiuni linkuri={actiuni} />}
    </div>
    {poza && <figure className="poza"><Poza id={poza} />{legenda && <figcaption>{tipo(legenda)}</figcaption>}</figure>}
  </Sectiune>
)

export const Fapte = ({ randuri, ...p }: Baza & { randuri: { eticheta: string; valoare?: string; lipsa?: string }[] }) => (
  <Sectiune {...p}>
    <dl className="fapte">
      {randuri.map((r) => (
        <div key={r.eticheta}>
          <dt>{tipo(r.eticheta)}</dt>
          <dd>
            {r.valoare && <T>{r.valoare}</T>}
            {r.lipsa && <> <Lipsa>{r.lipsa}</Lipsa></>}
          </dd>
        </div>
      ))}
    </dl>
  </Sectiune>
)

/** Dated rows: news, announcements, documents. `data` is YYYY-MM-DD, or free text when only that is known. */
export const Randuri = ({ randuri, actiuni, ...p }: Baza & {
  randuri: { data: string; titlu: string; url?: string; text?: string; linkuri?: Legatura[] }[]; actiuni?: Legatura[]
}) => (
  <Sectiune {...p}>
    <ul className="randuri">
      {randuri.map((r) => (
        <li key={r.titlu + r.data}>
          {/^\d{4}-\d\d-\d\d$/.test(r.data) ? <time dateTime={r.data}>{tipo(formatDate(r.data))}</time> : <span className="cand">{tipo(r.data)}</span>}
          <div>
            <h3>{r.url ? <A href={r.url}>{tipo(r.titlu)}</A> : tipo(r.titlu)}</h3>
            {r.text && <p><T>{r.text}</T></p>}
            {r.linkuri && <p className="linkuri">{r.linkuri.map((l) => <A key={l.url} href={l.url}>{tipo(l.label)}</A>)}</p>}
          </div>
        </li>
      ))}
    </ul>
    {actiuni && <Actiuni linkuri={actiuni} />}
  </Sectiune>
)

export const Pasi = ({ pasi, ...p }: Baza & { pasi: { titlu: string; text: string }[] }) => (
  <Sectiune {...p}>
    <ol className="pasi">
      {pasi.map((x) => (
        <li key={x.titlu}>
          <h3>{tipo(x.titlu)}</h3>
          <p><T>{x.text}</T></p>
        </li>
      ))}
    </ol>
  </Sectiune>
)

/** A table whose rows stack into small blocks on phones. */
const TabelStivuit: React.FC<{ titlu?: string; cap: string[]; randuri: React.ReactNode[][]; numere?: boolean }> = ({ titlu, cap, randuri, numere }) => (
  <table className={numere ? 'tabel numere' : 'tabel'}>
    {titlu && <caption>{tipo(titlu)}</caption>}
    <thead><tr>{cap.map((c) => <th key={c} scope="col">{tipo(c)}</th>)}</tr></thead>
    <tbody>
      {randuri.map((r, i) => (
        <tr key={i}>
          <th scope="row">{r[0]}</th>
          {r.slice(1).map((x, j) => <td key={j} data-cap={cap[j + 1]}>{x}</td>)}
        </tr>
      ))}
    </tbody>
  </table>
)

export const Tabel = ({ cap, randuri, ...p }: Baza & { cap: string[]; randuri: string[][] }) => (
  <Sectiune {...p}><TabelStivuit cap={cap} randuri={randuri.map((r) => r.map((x) => <T key={x}>{x}</T>))} /></Sectiune>
)

const zone = (l: (typeof loturi)[number]) => l.zone.map((z) => `zona ${z.nr} ${z.nume}`).join(' și ')

export const Tarife = (p: Baza) => (
  <Sectiune {...p}>
    {loturi.map((l) => (
      <div key={l.nr} className="lot-tarif">
        <TabelStivuit
          numere
          titlu={`Lotul ${l.nr}: ${zone(l)}`}
          cap={['Cine plătește', 'Hârtie, metal, plastic, sticlă', 'Rezidual și altele', 'Separare incorectă']}
          randuri={[
            ['Locuitor, mediul urban', ...[l.urban.reciclabile, l.urban.rezidual, l.urban.incorect].map((x) => `${x} lei`)],
            ['Locuitor, mediul rural', ...[l.rural.reciclabile, l.rural.rezidual, l.rural.incorect].map((x) => `${x} lei`)],
            ['Firme, instituții, piețe', ...[l.firme.reciclabile, l.firme.rezidual, l.firme.incorect].map((x) => `${x} lei/tonă`)],
          ]}
        />
        <p className="sursa">Document: <A href={l.hotarare.url}>{tipo(`Hotărârea nr. ${l.hotarare.nr} din 19 februarie 2026`)}</A></p>
      </div>
    ))}
  </Sectiune>
)

export const Tarife2027 = (p: Baza) => (
  <Sectiune {...p}>
    <TabelStivuit
      numere
      cap={['Contract', 'Urban, reciclabile', 'Urban, rezidual și biodegradabil', 'Rural, reciclabile', 'Rural, rezidual și biodegradabil']}
      randuri={loturi.map((l) => [
        <A key="a" href={l.h2027.url}>{tipo(`Lotul ${l.nr}, hotărârea nr. ${l.h2027.nr}`)}</A>,
        ...l.t2027.map((x, i) => (
          <span key={i}>
            {x} lei/tonă
            {l.p2027 && <span className="pe-persoana">{tipo(`${l.p2027[i]} lei pe persoană, pe lună`)}</span>}
          </span>
        )),
      ])}
    />
  </Sectiune>
)

export const Loturi = ({ harta, ...p }: Baza & { harta: number }) => (
  <Sectiune {...p}>
    <figure className="harta">
      <Poza id={harta} />
      <figcaption><A href="https://www.ecometropolitancluj.ro/Images/Specific/body_bg.jpg">Deschide harta mărită</A></figcaption>
    </figure>
    {loturi.map((l) => (
      <div key={l.nr} className="lot" id={`lotul-${l.nr}`}>
        <h3>{tipo(`Lotul ${l.nr}`)}</h3>
        <p>
          Supercom S.A., {tipo(`contractul de delegare nr. ${l.contract.split('/')[0]} din ${formatDate(l.contract.split('/')[1]!.split('.').reverse().join('-'))}`)}
        </p>
        {l.zone.map((z) => (
          <div key={z.nr}>
            <h4>{tipo(`Zona ${z.nr} ${z.nume}`)} <span>({z.localitati.length}{z.localitati.length >= 20 && ' de'} localități)</span></h4>
            <ul className="localitati">
              {z.localitati.map((x) => <li key={x.nume}>{x.urban ? <strong>{tipo(x.nume)}</strong> : tipo(x.nume)}</li>)}
            </ul>
          </div>
        ))}
      </div>
    ))}
  </Sectiune>
)

const PUBELE = [
  { cul: 'albastru', nume: 'Hârtie și carton', da: 'cutii pliate, ziare, reviste, cărți, caiete, hârtie de birou, pungi de hârtie; curate și uscate', nu: 'hârtie udă sau cu mâncare, șervețele folosite, carton plastifiat sau cerat' },
  { cul: 'galben', nume: 'Plastic și metal', da: 'sticle și flacoane, caserole, pahare de iaurt, pungi și folii, cutii de lapte sau suc, doze și conserve goale, capace metalice', nu: 'ambalaje cu simbol SGR, baterii, aparate electrice, recipiente de vopsea, spray-uri, substanțe chimice' },
  { cul: 'verde', nume: 'Sticlă', da: 'sticle și borcane goale, fără capac', nu: 'sticle cu simbol SGR, geamuri, oglinzi, ceramică, porțelan, becuri' },
  { cul: 'maro', nume: 'Biodegradabil', da: 'resturi de fructe și legume, crude sau gătite, cereale, paste, zaț, pliculețe de ceai, coji de ouă și de nucă, frunze, iarbă, flori, șervețele de hârtie', nu: 'carne, pește, lactate, ouă întregi, pâine, dulciuri, pungi de plastic obișnuit, scutece' },
  { cul: 'negru', nume: 'Rezidual', da: 'scutece, absorbante, șervețele umede, mucuri de țigară, praf din aspirator, lemn vopsit, resturi de carne, pește, lactate, pâine', nu: 'reciclabile, resturi vegetale, baterii, electronice, textile, medicamente, ulei uzat, moloz, mobilier' },
]
const Pubela: React.FC<{ cul: string }> = ({ cul }) => (
  <svg className={`pubela pubela-${cul}`} viewBox="0 0 48 60" aria-hidden="true">
    <path d="M7 14h34l-3.5 40a3 3 0 0 1-3 2.7h-21a3 3 0 0 1-3-2.7z" />
    <path d="M4 7.5a2 2 0 0 1 2-2h12V3h12v2.5h12a2 2 0 0 1 2 2V11H4z" />
  </svg>
)

export const Pubele = ({ scurt, actiuni, ...p }: Baza & { scurt?: boolean; actiuni?: Legatura[] }) => (
  <Sectiune {...p}>
    <ul className={scurt ? 'pubele-scurt' : 'pubele'}>
      {PUBELE.map((x) => (
        <li key={x.cul}>
          <Pubela cul={x.cul} />
          <div>
            <h3>{x.nume}</h3>
            <p className="culoare">{x.cul}</p>
            {!scurt && (
              <>
                <p><strong>Da:</strong> {x.da}.</p>
                <p><strong>Nu:</strong> {x.nu}.</p>
              </>
            )}
          </div>
        </li>
      ))}
    </ul>
    {actiuni && <Actiuni linkuri={actiuni} />}
  </Sectiune>
)

export const Hotarari = () => <ListaHotarari />
export const ProgramBirou = (p: Baza) => <Sectiune {...p}><Program /></Sectiune>
export const ProgramAudiente = (p: Baza) => <Sectiune {...p}><Audiente /></Sectiune>

export const Galerie = ({ poze, ...p }: Baza & { poze: { id: number; legenda: string }[] }) => (
  <Sectiune {...p}>
    <ul className="galerie">
      {poze.map((x) => (
        <li key={x.id}><figure><Poza id={x.id} /><figcaption>{tipo(x.legenda)}</figcaption></figure></li>
      ))}
    </ul>
  </Sectiune>
)
