import Link from 'next/link'
import React from 'react'

import { Cauta } from './Cauta'
import { galerie, hotarari, numar, zone } from './date'
import { formatDate } from './dates'
import { ListaSedinte } from './ListaSedinte'
import { Poza } from './Poza'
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

/** The bucket from the association's logo. */
const Galeata: React.FC<{ className?: string; semn?: boolean }> = ({ className = '', semn }) => (
  <svg className={`galeata ${className}`} viewBox="0 0 48 58" aria-hidden="true">
    <path d="M9 20a15 15 0 0 1 30 0" fill="none" stroke="currentColor" strokeWidth="2.4" />
    <path d="M5 20h38l-5 34a3 3 0 0 1-3 2.6H13a3 3 0 0 1-3-2.6z" fill="currentColor" />
    {semn && <path d="M24 27.5c6.5 3 7 9.5 1.2 15v5h-2.4v-5C17 37 17.5 30.5 24 27.5z" fill="#fff" />}
  </svg>
)

export const Erou = ({ titlu, text, poza, legenda }: { titlu: string; text: string; poza: number; legenda: string }) => (
  <div className="erou container">
    <div className="erou-text">
      <h1>{tipo(titlu)}</h1>
      <p><T>{text}</T></p>
    </div>
    <figure>
      <Poza id={poza} prima />
      <figcaption>{tipo(legenda)}</figcaption>
    </figure>
    <Cauta />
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
        <h1>{tipo(titlu)}</h1>
        {text && <p><T>{text}</T></p>}
      </div>
      <div className="galeti"><Galeata className="g-verde" semn /><Galeata className="g-galben" semn /><Galeata className="g-albastru" semn /></div>
    </div>
  </div>
)

export const Cautare = (p: Baza) => <Sectiune {...p}><div className="cauta-pagina"><Cauta /></div></Sectiune>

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

/** The four collection zones with their towns, from the 2017 regulation. */
export const Zone = (p: Baza) => (
  <Sectiune {...p}>
    <div className="zone">
      {zone.map((z) => (
        <section key={z.nr} id={`zona-${z.nr}`}>
          <h3>{tipo(`Zona ${z.nr} ${z.nume}`)} <span>({numar(z.localitati.length, 'o localitate', 'localități')})</span></h3>
          <ul className="localitati">
            {z.localitati.map((x) => <li key={x.nume}>{x.urban ? <strong>{tipo(x.nume)}</strong> : tipo(x.nume)}</li>)}
          </ul>
          <p>{tipo(`Reciclabilele merg la ${z.reciclabile}. Deșeurile reziduale merg la ${z.reziduale}.`)}</p>
        </section>
      ))}
    </div>
  </Sectiune>
)

/** Colours and contents: regulation of December 2017, art. 19. */
const PUBELE = [
  { cul: 'albastru', nume: 'Hârtie și carton', da: 'hârtie și carton, curate și mărunțite.' },
  { cul: 'galben', nume: 'Plastic și metal', da: 'deșeuri reciclabile din plastic și din metal.' },
  { cul: 'verde', nume: 'Sticlă', da: 'sticlă albă sau colorată.', nu: 'porțelan și ceramică.' },
  { cul: 'maro', nume: 'Deșeuri reziduale', da: 'resturi de carne și pește, lactate, ouă întregi, scutece, excremente ale animalelor de companie, cenușă de cărbune, lemn tratat sau vopsit, resturi vegetale tratate cu pesticide, conținutul sacului de aspirator, mucuri de țigări, veselă și geamuri sparte; grăsimi și uleiuri, dacă nu se colectează separat.', nu: 'deșeuri periculoase, din construcții sau din toaletarea pomilor.' },
]

export const Pubele = ({ scurt, actiuni, ...p }: Baza & { scurt?: boolean; actiuni?: Legatura[] }) => (
  <Sectiune {...p}>
    <ul className={scurt ? 'pubele-scurt' : 'pubele'}>
      {PUBELE.map((x) => (
        <li key={x.cul}>
          <Galeata className={`g-${x.cul}`} />
          <div>
            <h3>{x.nume}</h3>
            <p className="culoare">recipient {x.cul}</p>
            {!scurt && <p><strong>Da:</strong> {tipo(x.da)}</p>}
            {!scurt && x.nu && <p><strong>Nu:</strong> {tipo(x.nu)}</p>}
          </div>
        </li>
      ))}
    </ul>
    {actiuni && <Actiuni linkuri={actiuni} />}
  </Sectiune>
)

export const Hotarari = () => <ListaSedinte lista="hotarari" />
export const Decizii = () => <ListaSedinte lista="decizii" />

/** The newest meetings of the General Assembly, for the home page. */
export const Ultimele = ({ cate, actiuni, ...p }: Baza & { cate: number; actiuni?: Legatura[] }) => (
  <Sectiune {...p}>
    <ul className="randuri">
      {hotarari.slice(0, cate).map((s) => (
        <li key={s.data}>
          <time dateTime={s.data}>{tipo(formatDate(s.data))}</time>
          <div>
            <ul className="lista">{s.acte.filter((a) => a.tema !== 'organizare').slice(0, 4).map((a) => <li key={a.nr}>{tipo(a.titlu)}</li>)}</ul>
            {s.url && <p className="linkuri"><A href={s.url}>{tipo(`${numar(s.acte.length, 'O hotărâre', 'hotărâri')}, documentul complet`)}</A></p>}
          </div>
        </li>
      ))}
    </ul>
    {actiuni && <Actiuni linkuri={actiuni} />}
  </Sectiune>
)

export const Albume = () => (
  <>
    {galerie.map((a) => (
      <Sectiune key={a.id} id={a.id} titlu={a.titlu} intro={a.text}>
        <ul className="galerie mica">
          {a.poze.map((x) => (
            <li key={x.url}>
              <a href={x.url}><img src={x.url} alt={x.alt} width={x.w} height={x.h} loading="lazy" /><span className="ascuns"> (deschide fotografia, site-ul oficial)</span></a>
            </li>
          ))}
        </ul>
      </Sectiune>
    ))}
  </>
)

export const Galerie = ({ poze, ...p }: Baza & { poze: { id: number; legenda: string }[] }) => (
  <Sectiune {...p}>
    <ul className="galerie">
      {poze.map((x) => (
        <li key={x.id}><figure><Poza id={x.id} /><figcaption>{tipo(x.legenda)}</figcaption></figure></li>
      ))}
    </ul>
  </Sectiune>
)
