import Link from 'next/link'
import React from 'react'

import { Pictograma } from '@/site/Pictograma'
import { A, Lipsa, T, tipo } from '@/site/Text'

import cercuriJson from '../../content/cercuri.json'

/**
 * The blocks of this site. Each takes its text from content/pages/<slug>.json;
 * the circles come from content/cercuri.json, in the order of the official menu.
 */
type Cerc = { id: string; nume: string; istoric?: string; descriere?: string[]; activitati?: string[] }
const cercuri = cercuriJson as Cerc[]

type Actiune = { label: string; url: string }

const Paragrafe: React.FC<{ text?: string[] }> = ({ text }) =>
  text?.map((p) => (
    <p key={p}>
      <T>{p}</T>
    </p>
  ))

const Lista: React.FC<{ lista?: string[] }> = ({ lista }) =>
  lista?.length ? (
    <ul className="stele">
      {lista.map((x) => (
        <li key={x}>
          <T>{x}</T>
        </li>
      ))}
    </ul>
  ) : null

/** Home: the title on the sky, above the club's courtyard. */
export const Erou: React.FC<{ titlu: string; text: string; actiuni: Actiune[] }> = (p) => (
  <section className="erou">
    <div className="container">
      <h1>{tipo(p.titlu)}</h1>
      <p className="intro">{tipo(p.text)}</p>
      <p className="actiuni">
        {p.actiuni.map((a, i) => (
          <A key={a.url} href={a.url} className={i ? 'buton buton-simplu' : 'buton'}>
            {a.label}
          </A>
        ))}
      </p>
    </div>
    <div className="erou-curte">
      <img
        src="/curtea.svg"
        width="3200"
        height="700"
        fetchPriority="high"
        alt="Desen: curtea clubului, cu clădiri portocalii și galbene, un balcon cu flori și un șir de steaguri"
      />
    </div>
  </section>
)

/** Top of an inner page. */
export const Antet: React.FC<{ titlu: string; text?: string }> = (p) => (
  <div className="antet">
    <div className="container">
      <h1>{tipo(p.titlu)}</h1>
      {p.text && (
        <p className="intro">
          <T>{p.text}</T>
        </p>
      )}
    </div>
  </div>
)

export const CercuriGrila: React.FC<{ titlu: string; text: string }> = (p) => (
  <section className="container sectiune">
    <h2>{p.titlu}</h2>
    <p className="intro">{tipo(p.text)}</p>
    <ul className="grila">
      {cercuri.map((c) => (
        <li key={c.id}>
          <Link href={`/cercuri#${c.id}`}>
            <Pictograma id={c.id} />
            <span>{tipo(c.nume)}</span>
          </Link>
        </li>
      ))}
    </ul>
  </section>
)

export const CercuriLista: React.FC<{ lipsa: string }> = (p) => (
  <div className="container cercuri">
    {cercuri.map((c) => (
      <section key={c.id} id={c.id} className={c.descriere ? 'cerc cerc-plin' : 'cerc'}>
        <Pictograma id={c.id} />
        <div>
          <h2>{tipo(c.nume)}</h2>
          <Paragrafe text={c.descriere} />
          {c.activitati && (
            <>
              <h3>Ce facem</h3>
              <Lista lista={c.activitati} />
            </>
          )}
          {c.istoric && <p>{tipo(c.istoric)}</p>}
          <Lipsa>{c.descriere ? 'profesorul și orarul cercului.' : p.lipsa}</Lipsa>
        </div>
      </section>
    ))}
  </div>
)

/** Three short facts on the yellow of the badge's stars. */
export const Puncte: React.FC<{ titlu: string; puncte: { titlu: string; text: string }[] }> = (p) => (
  <section className="galben">
    <div className="container">
      <h2>{p.titlu}</h2>
      <ul className="puncte">
        {p.puncte.map((x) => (
          <li key={x.titlu}>
            <h3>{tipo(x.titlu)}</h3>
            <p>{tipo(x.text)}</p>
          </li>
        ))}
      </ul>
    </div>
  </section>
)

export const Carduri: React.FC<{
  titlu: string
  carduri: { titlu: string; text: string; url: string; legatura: string }[]
}> = (p) => (
  <section className="container sectiune">
    <h2>{p.titlu}</h2>
    <ul className="carduri">
      {p.carduri.map((c) => (
        <li key={c.titlu} className="card">
          <h3>{tipo(c.titlu)}</h3>
          <p>{tipo(c.text)}</p>
          <p className="card-legatura">
            <A href={c.url}>{c.legatura}</A>
          </p>
        </li>
      ))}
    </ul>
  </section>
)

type An = { an: string; text: string[]; lista?: { titlu: string; text: string } }

export const Cronologie: React.FC<{ etape: { titlu: string; ani: An[] }[] }> = (p) => (
  <div className="container cronologie">
    {p.etape.map((e) => (
      <section key={e.titlu}>
        <h2>{e.titlu}</h2>
        <ol>
          {e.ani.map((a) => (
            <li key={a.an}>
              <h3>{a.an}</h3>
              <div>
                <Paragrafe text={a.text} />
                {a.lista && (
                  <p className="lista-veche">
                    <strong>{a.lista.titlu}:</strong> {a.lista.text}
                  </p>
                )}
              </div>
            </li>
          ))}
        </ol>
      </section>
    ))}
  </div>
)

export const Panou: React.FC<{ id: string; titlu: string; text: string[]; lipsa: string }> = (p) => (
  <section className="container sectiune" id={p.id}>
    <div className="panou proza">
      <h2>{p.titlu}</h2>
      <Paragrafe text={p.text} />
      <Lipsa>{p.lipsa}</Lipsa>
    </div>
  </section>
)

export const Stiri: React.FC<{
  stiri: { data: string; titlu: string; text: string; url: string; legatura: string }[]
  lipsa: string
}> = (p) => (
  <div className="container stiri">
    {p.stiri.map((s) => (
      <article key={s.titlu} className="card">
        <p className="mic">{s.data}</p>
        <h2>{tipo(s.titlu)}</h2>
        <p>{tipo(s.text)}</p>
        <p className="card-legatura">
          <A href={s.url}>{s.legatura}</A>
        </p>
      </article>
    ))}
    <Lipsa>{p.lipsa}</Lipsa>
  </div>
)

export const Text: React.FC<{ paragrafe: string[] }> = (p) => (
  <div className="container proza">
    <Paragrafe text={p.paragrafe} />
  </div>
)

type Sectiune = { id?: string; titlu: string; text?: string[]; lista?: string[]; lipsa?: string }

export const Sectiuni: React.FC<{ sectiuni: Sectiune[] }> = (p) => (
  <div className="container sectiuni">
    {p.sectiuni.map((s) => (
      <section key={s.titlu} id={s.id}>
        <h2>{s.titlu}</h2>
        <div className="proza">
          <Paragrafe text={s.text} />
          <Lista lista={s.lista} />
          {s.lipsa && <Lipsa>{s.lipsa}</Lipsa>}
        </div>
      </section>
    ))}
  </div>
)

type Fapt = { titlu: string; text: string | string[]; lipsa?: string }

const Fapte: React.FC<{ fapte: Fapt[] }> = ({ fapte }) => (
  <dl className="fapte">
    {fapte.map((f) => (
      <div key={f.titlu}>
        <dt>{f.titlu}</dt>
        <dd>
          <Paragrafe text={[f.text].flat()} />
          {f.lipsa && <Lipsa>{f.lipsa}</Lipsa>}
        </dd>
      </div>
    ))}
  </dl>
)

export const Contact: React.FC<{
  randuri: Fapt[]
  formular: { titlu: string; nota: string; campuri: string[]; mesaj: string; buton: string }
}> = ({ randuri, formular: f }) => (
  <div className="container doua-coloane">
    <Fapte fapte={randuri} />
    <form className="panou formular" aria-labelledby="formular">
      <h2 id="formular">{f.titlu}</h2>
      <p>
        <T>{f.nota}</T>
      </p>
      <fieldset disabled>
        {f.campuri.map((c) => (
          <label key={c} className={c === 'Adresa' ? 'lat' : undefined}>
            {tipo(c)}
            <input type="text" />
          </label>
        ))}
        <label className="lat">
          {f.mesaj}
          <textarea rows={4} />
        </label>
        <button type="button" className="buton">
          {f.buton}
        </button>
      </fieldset>
    </form>
  </div>
)

export const Proiect: React.FC<{ fapte: Fapt[]; sectiuni: Sectiune[]; lipsa: string; nota: string }> = (p) => (
  <div className="container doua-coloane">
    <div className="proza">
      {p.sectiuni.map((s) => (
        <section key={s.titlu} className="proza">
          <h2>{s.titlu}</h2>
          <Paragrafe text={s.text} />
          <Lista lista={s.lista} />
        </section>
      ))}
      <Lipsa>{p.lipsa}</Lipsa>
      <p className="mic">
        <T>{p.nota}</T>
      </p>
    </div>
    <div className="panou">
      <Fapte fapte={p.fapte} />
    </div>
  </div>
)
