import Link from 'next/link'
import React from 'react'

import { cate, cercuri, DOMENII, LOCURI } from '@/site/cercuri'
import { Lista } from '@/site/Lista'
import { Orar } from '@/site/Orar'
import { Pictograma } from '@/site/Pictograma'
import { Poza } from '@/site/Poza'
import { A, Lipsa, T, tipo } from '@/site/Text'

/** The blocks of this site. Each takes its text from content/pages/<slug>.json; the clubs come from content/cercuri.json. */
type Actiune = { label: string; url: string }

const rezumat = cercuri.map(({ id, nume, loc, domeniu, profesor, grupe, orar }) => ({ id, nume, loc, domeniu, profesor, grupe, orar }))

const Actiuni: React.FC<{ actiuni: Actiune[] }> = ({ actiuni }) => (
  <p className="actiuni">
    {actiuni.map((a, i) => (
      <A key={a.url} href={a.url} className={i ? 'buton buton-simplu' : 'buton'}>
        {a.label}
      </A>
    ))}
  </p>
)

export const Erou: React.FC<{ titlu: string; text: string; poza: number; legenda: string; actiuni: Actiune[] }> = (p) => (
  <section className="erou">
    <div className="erou-text">
      <h1>{tipo(p.titlu)}</h1>
      <p className="intro">{tipo(p.text)}</p>
      <Actiuni actiuni={p.actiuni} />
    </div>
    <figure>
      <Poza id={p.poza} sizes="60vw" prima />
      <figcaption>{tipo(p.legenda)}</figcaption>
    </figure>
  </section>
)

export const Antet: React.FC<{ titlu: string; text?: string; actiuni?: Actiune[] }> = (p) => (
  <div className="antet">
    <div className="container">
      <h1>{tipo(p.titlu)}</h1>
      {p.text && (
        <p className="intro">
          <T>{p.text}</T>
        </p>
      )}
      {p.actiuni && <Actiuni actiuni={p.actiuni} />}
    </div>
  </div>
)

/** The red house of the badge: every window opens onto one field. */
export const Casa: React.FC<{ titlu: string; text: string; url: string; legatura: string }> = (p) => (
  <section className="container sectiune casa-rand">
    <div>
      <h2>{tipo(p.titlu)}</h2>
      <p>{tipo(p.text)}</p>
      <p className="actiuni">
        <Link href={p.url} className="buton buton-simplu">
          {p.legatura}
        </Link>
      </p>
    </div>
    <ul className="casa">
      {DOMENII.map((d) => (
        <li key={d.id}>
          <a href={`/cercuri?domeniu=${d.id}`}>
            <Pictograma id={d.id} />
            <strong>{d.nume}</strong>
            <span>{cate(cercuri.filter((c) => c.domeniu === d.id).length)}</span>
          </a>
        </li>
      ))}
    </ul>
  </section>
)

export const Pasi: React.FC<{ titlu: string; intro: string; pasi: { titlu: string; text: string }[]; actiune: Actiune }> = (p) => (
  <section className="galben">
    <div className="container">
      <h2>{tipo(p.titlu)}</h2>
      <p className="intro">{tipo(p.intro)}</p>
      <ol className="pasi">
        {p.pasi.map((x) => (
          <li key={x.titlu}>
            <h3>{tipo(x.titlu)}</h3>
            <p>
              <T>{x.text}</T>
            </p>
          </li>
        ))}
      </ol>
      <Actiuni actiuni={[p.actiune]} />
    </div>
  </section>
)

export const Galerie: React.FC<{ titlu: string; poze: { id: number; text: string; url: string }[]; nota: string }> = (p) => (
  <section className="container sectiune">
    <h2>{tipo(p.titlu)}</h2>
    <ul className="galerie">
      {p.poze.map((x) => (
        <li key={x.id}>
          <Link href={x.url}>
            <Poza id={x.id} sizes="(min-width: 48rem) 33vw, 100vw" />
            <span>{tipo(x.text)}</span>
          </Link>
        </li>
      ))}
    </ul>
    <p className="mic">{tipo(p.nota)}</p>
  </section>
)

export const Locuri: React.FC<{ titlu: string }> = (p) => (
  <section className="container sectiune">
    <h2>{p.titlu}</h2>
    <ul className="carduri trei">
      {LOCURI.map((l) => {
        const aici = cercuri.filter((c) => c.loc === l.id)
        return (
          <li key={l.id} className="card">
            <h3>
              <Link href={`/cercuri#${l.id}`}>{l.nume}</Link>
            </h3>
            <p>
              {l.unde}, {cate(aici.length)}
            </p>
          </li>
        )
      })}
    </ul>
    <p className="mic">{tipo('Numărătoarea cuprinde lista oficială a cercurilor și orarul pentru 2026–2027.')}</p>
  </section>
)

type Sectiune = {
  id: string
  titlu: string
  text?: string[]
  lista?: string[]
  nota?: string
  legaturi?: Actiune[]
  lipsa?: string
  lipse?: string[]
}

export const Sectiuni: React.FC<{ sectiuni: Sectiune[]; poza?: number; legenda?: string }> = (p) => (
  <div className={p.poza ? 'container cu-poza' : 'container'}>
    <div className="sectiuni">
      {p.sectiuni.map((s) => (
        <section key={s.id} id={s.id}>
          <h2>{tipo(s.titlu)}</h2>
          <div className="proza">
            {s.lista && (
              <ul className="lista">
                {s.lista.map((x) => (
                  <li key={x}>
                    <T>{x}</T>
                  </li>
                ))}
              </ul>
            )}
            {s.text?.map((x) => (
              <p key={x}>
                <T>{x}</T>
              </p>
            ))}
            {s.legaturi && (
              <ul className="documente">
                {s.legaturi.map((x) => (
                  <li key={x.url}>
                    <A href={x.url}>{tipo(x.label)}</A>
                  </li>
                ))}
              </ul>
            )}
            {s.nota && <p className="mic">{tipo(s.nota)}</p>}
            {[...(s.lipsa ? [s.lipsa] : []), ...(s.lipse ?? [])].map((x) => (
              <Lipsa key={x}>{x}</Lipsa>
            ))}
          </div>
        </section>
      ))}
    </div>
    {p.poza && (
      <figure>
        <Poza id={p.poza} sizes="(min-width: 64rem) 26rem, 100vw" />
        <figcaption className="mic">{tipo(p.legenda ?? '')}</figcaption>
      </figure>
    )}
  </div>
)

export const Cercuri = () => <Lista cercuri={rezumat} />

export const OrarBloc: React.FC<{ sursa: string }> = (p) => (
  <>
    <Orar cercuri={rezumat} />
    <div className="container note">
      <p>
        <T>{p.sursa}</T>
      </p>
      {cercuri
        .filter((c) => c.nota)
        .map((c) => (
          <p key={c.id}>
            <strong>{tipo(c.nume)}:</strong> {tipo(c.nota!)}
          </p>
        ))}
    </div>
  </>
)

export const Contact = () => (
  <div className="container">
    <dl className="contact">
      <div>
        <dt>Telefon</dt>
        <dd>
          <a href="tel:+40361802171">0361 802 171</a>
          <a href="tel:+40261768835">0261 768 835</a>
        </dd>
      </div>
      <div>
        <dt>E-mail</dt>
        <dd>
          <a href="mailto:palatsm@gmail.com">palatsm@gmail.com</a>
        </dd>
      </div>
      <div>
        <dt>Adresa</dt>
        <dd>
          Bulevardul Traian nr.&nbsp;20, Satu&nbsp;Mare
          <A href="https://www.openstreetmap.org/search?query=Bulevardul%20Traian%2C%20Satu%20Mare">Caută strada pe hartă</A>
        </dd>
      </div>
      <div>
        <dt>Fax</dt>
        <dd>0361 802 170</dd>
      </div>
    </dl>
  </div>
)
