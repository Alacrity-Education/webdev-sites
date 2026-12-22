import Link from 'next/link'
import React from 'react'

import noutati from '../../content/noutati.json'
import { cercuri, domenii, formulareOnlineDeschise, harta, locuri, numara } from './date'
import { formatDate } from './dates'
import { Poza } from './Poza'
import { A, Actiuni, Lipsa, T, tipo, type Legatura } from './Text'
import { ToateCercurile } from './ToateCercurile'
import { TreiUsi, Usa } from './Usi'

const Sectiune: React.FC<{ id?: string; titlu?: string; text?: string; className?: string; children?: React.ReactNode }> = ({
  id, titlu, text, className = '', children,
}) => (
  <section id={id} className={`container sectiune ${titlu ? '' : 'lipita'} ${className}`}>
    {titlu && <h2>{tipo(titlu)}</h2>}
    {text && <p className="intro"><T>{text}</T></p>}
    {children}
  </section>
)

export const Erou = ({ titlu, text, poza, actiuni }: { titlu: string; text: string; poza: number; actiuni: Legatura[] }) => (
  <div className="erou">
    <Poza id={poza} sizes="(min-width: 1024px) 100vw, 160vw" prima />
    <div className="container">
      <div className="erou-text">
        <h1>{titlu}</h1>
        <p><T>{text}</T></p>
        <Actiuni linkuri={actiuni} principal />
      </div>
    </div>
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
        <h1>{tipo(titlu.replace(/\//g, '/\u200b'))}</h1>
        {text && <p><T>{text}</T></p>}
      </div>
      <TreiUsi />
    </div>
  </div>
)

export const Usile = ({ titlu, text }: { titlu: string; text: string }) => (
  <Sectiune titlu={titlu} text={text}>
    <ul className="usi">
      {domenii.map((d, i) => (
        <li key={d.id}>
          <Link href={`/cercuri#${d.id}`}>
            <Usa domeniu={d.id} nr={i} />
            <strong>{d.nume}</strong>
            <span>{numara(cercuri.filter((c) => c.domeniu === d.id).length)}</span>
          </Link>
        </li>
      ))}
    </ul>
  </Sectiune>
)

export const Localitati = ({ titlu, text }: { titlu: string; text: string }) => (
  <div className="pal">
    <Sectiune titlu={titlu} text={text}>
      <ul className="carduri orase">
        {locuri.map((l) => (
          <li key={l.id} className="card">
            <h3><Link href={`/cercuri/${l.id}`}>{l.nume}</Link></h3>
            <p>{tipo(l.adresa)}</p>
            <p>{numara(cercuri.filter((c) => c.loc === l.id).length)}</p>
          </li>
        ))}
      </ul>
    </Sectiune>
  </div>
)

export const Galerie = ({ titlu, poze, actiuni }: { titlu?: string; poze: { id: number; legenda: string }[]; actiuni?: Legatura[] }) => (
  <Sectiune titlu={titlu}>
    <ul className="galerie">
      {poze.map((p) => (
        <li key={p.id}>
          <figure>
            <Poza id={p.id} sizes="(min-width: 1024px) 380px, (min-width: 640px) 45vw, 92vw" />
            <figcaption>{tipo(p.legenda)}</figcaption>
          </figure>
        </li>
      ))}
    </ul>
    {actiuni && <Actiuni linkuri={actiuni} />}
  </Sectiune>
)

export const Stiri = ({ titlu, limita, actiuni }: { titlu?: string; limita?: number; actiuni?: Legatura[] }) => {
  const H = titlu ? 'h3' : 'h2'
  return (
    <Sectiune titlu={titlu} className={titlu ? '' : 'prima'}>
      <ul className="stiri">
        {noutati.stiri.slice(0, limita).map((s) => (
          <li key={s.titlu}>
            <time dateTime={s.data}>{tipo(formatDate(s.data))}</time>
            <div>
              <H>{tipo(s.titlu)}</H>
              <p><T>{s.text}</T></p>
              <p className="linkuri">{s.linkuri.map((l) => <A key={l.url} href={l.url}>{l.label}</A>)}</p>
            </div>
          </li>
        ))}
      </ul>
      {actiuni && <Actiuni linkuri={actiuni} />}
    </Sectiune>
  )
}

export const Arhiva = ({ id, titlu, text }: { id: string; titlu: string; text: string }) => (
  <Sectiune id={id} titlu={titlu} text={text}>
    <ul className="documente">
      {noutati.arhiva.map((s) => (
        <li key={s.url}>
          <A href={s.url}>{tipo(s.titlu)}</A>
          <time dateTime={s.data}>{tipo(formatDate(s.data))}</time>
        </li>
      ))}
    </ul>
  </Sectiune>
)

export const TextSimplu = ({ id, titlu, p, lista, lipsa, poza, actiuni }: {
  id?: string; titlu?: string; p?: string[]; lista?: string[]; lipsa?: string; poza?: number; actiuni?: Legatura[]
}) => (
  <Sectiune id={id} titlu={titlu} className={poza ? 'cu-poza' : ''}>
    <div className="proza">
      {p?.map((x) => <p key={x}><T>{x}</T></p>)}
      {lista && <ul className="lista">{lista.map((x) => <li key={x}><T>{x}</T></li>)}</ul>}
      {lipsa && <p><Lipsa>{lipsa}</Lipsa></p>}
      {actiuni && <Actiuni linkuri={actiuni} />}
    </div>
    {poza && <div className="poza"><Poza id={poza} sizes="(min-width: 900px) 520px, 92vw" /></div>}
  </Sectiune>
)

export const Fapte = ({ id, titlu, randuri, poza }: {
  id?: string; titlu?: string; randuri: { id?: string; eticheta: string; valoare?: string; lipsa?: string }[]; poza?: number
}) => (
  <Sectiune id={id} titlu={titlu} className={poza ? 'cu-poza prima' : ''}>
    <dl className="fapte">
      {randuri.map((r) => (
        <div key={r.eticheta} id={r.id}>
          <dt>{r.eticheta}</dt>
          <dd>{r.valoare ? <T>{r.valoare}</T> : <Lipsa>{r.lipsa!}</Lipsa>}</dd>
        </div>
      ))}
    </dl>
    {poza && <div className="poza"><Poza id={poza} sizes="(min-width: 900px) 520px, 92vw" /></div>}
  </Sectiune>
)

export const Documente = ({ id, titlu, text, linkuri }: { id?: string; titlu?: string; text?: string; linkuri: Legatura[] }) => (
  <Sectiune id={id} titlu={titlu} text={text}>
    <ul className="documente">
      {linkuri.map((l) => <li key={l.url}><A href={l.url}>{tipo(l.label)}</A></li>)}
    </ul>
  </Sectiune>
)

export const Pasi = ({ titlu, pasi }: { titlu: string; pasi: { titlu: string; text: string }[] }) => (
  <Sectiune titlu={titlu}>
    <ol className="pasi">
      {pasi.map((p) => (
        <li key={p.titlu}>
          <h3>{p.titlu}</h3>
          <p><T>{p.text}</T></p>
        </li>
      ))}
    </ol>
  </Sectiune>
)

export const Formulare = ({ id, titlu }: { id: string; titlu: string }) => (
  <div className="pal">
    <Sectiune id={id} titlu={titlu}>
      <ul className="formulare">
        {locuri.map((l) => (
          <li key={l.id}>
            <h3><Link href={`/cercuri/${l.id}`}>{l.nume}</Link></h3>
            <p>{tipo(l.adresa)}{l.lipsa && <> <Lipsa>{l.lipsa}</Lipsa></>}</p>
            <p className="linkuri">
              {formulareOnlineDeschise && (
                <A href={l.formular} aria-label={`Formular online pentru ${l.nume} (pe alt site)`}>Formular online</A>
              )}
              <A href={l.fisa} aria-label={`Fișa de înscriere pentru ${l.nume} (pe alt site)`}>Fișa de înscriere</A>
            </p>
          </li>
        ))}
      </ul>
    </Sectiune>
  </div>
)

export const Adrese = ({ titlu, lipsa }: { titlu: string; lipsa: string }) => (
  <div className="pal">
    <Sectiune titlu={titlu}>
      <ul className="formulare">
        {locuri.map((l) => (
          <li key={l.id}>
            <h3><Link href={`/cercuri/${l.id}`}>{l.nume}</Link></h3>
            <p>{tipo(l.adresa)}. {tipo(l.cladire)}{l.lipsa && <> <Lipsa>{l.lipsa}</Lipsa></>}</p>
            <p className="linkuri"><A href={harta(l)} aria-label={`Hartă: ${l.nume} (pe alt site)`}>Hartă</A></p>
          </li>
        ))}
      </ul>
      <p><Lipsa>{lipsa}</Lipsa></p>
    </Sectiune>
  </div>
)

export const Distante = ({ titlu, text, locuri: puncte }: { titlu: string; text: string; locuri: [string, number, string?][] }) => (
  <div className="pal">
    <Sectiune titlu={titlu} text={text}>
      <ul className="distante">
        {puncte.map(([nume, km, url]) => (
          <li key={nume}><span>{km ? `${km}\u00a0km` : 'în Deva'}</span> <span className="loc">{url ? <A href={url}>{tipo(nume)}</A> : tipo(nume)}</span></li>
        ))}
      </ul>
    </Sectiune>
  </div>
)

export const Cercurile = () => (
  <ToateCercurile
    domenii={domenii}
    locuri={locuri.map(({ id, nume }) => ({ id, nume }))}
    cercuri={cercuri.map(({ slug, loc, nume, domeniu, prof }) => ({
      slug, loc, nume, domeniu, prof, oras: locuri.find((l) => l.id === loc)!.nume,
    }))}
  />
)
