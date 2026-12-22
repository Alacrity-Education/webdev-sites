import Link from 'next/link'
import React from 'react'

import { Card } from '@/palat/Card'
import { Cautator } from '@/palat/Cautator'
import { cercuri, dataRo, domenii, locuri, noutati, type Loc } from '@/palat/date'
import { Lant } from '@/palat/Lant'
import { Desen } from '@/palat/Desen'
import { A, Lipsa, T, tipo } from '@/palat/Text'

/**
 * The blocks of this site. Each takes its text from content/pages/<slug>.json;
 * circles, places and news come from content/{cercuri,locuri,domenii,noutati}.json.
 */
type Actiune = { label: string; url: string }

/** "Handbal 1" and "Handbal 2" are one subject. */
const faraNumar = (nume: string) => nume.replace(/ \d$/, '')
const laInterior = (nume: string, i: number) => (i ? nume[0].toLowerCase() + nume.slice(1) : nume)

const Actiuni: React.FC<{ actiuni?: Actiune[] }> = ({ actiuni }) =>
  actiuni?.length ? (
    <p className="actiuni">
      {actiuni.map((a, i) => (
        <A key={a.url} href={a.url} className={i ? 'buton buton-simplu' : 'buton'}>
          {a.label}
        </A>
      ))}
    </p>
  ) : null

const Paragrafe: React.FC<{ text?: string[] }> = ({ text }) => (
  <>
    {text?.map((p) => (
      <p key={p}>
        <T>{p}</T>
      </p>
    ))}
  </>
)

/** Home: the headline beside the five figures of the logo. */
export const Erou: React.FC<{ titlu: string; text: string; actiuni: Actiune[] }> = (p) => (
  <section className="erou">
    <div className="container">
      <div className="erou-text">
        <h1>{tipo(p.titlu)}</h1>
        <p className="intro">
          <T>{p.text}</T>
        </p>
        <Actiuni actiuni={p.actiuni} />
      </div>
      <Lant figuri={5} className="erou-lant" />
    </div>
  </section>
)

/** Top of an inner page: title and text; `sus` is the way back, `desen` a drawing. */
export const Antet: React.FC<{
  titlu: string
  text?: React.ReactNode
  sus?: React.ReactNode
  desen?: string
  actiuni?: Actiune[]
}> = (p) => (
  <header className="antet">
    <div className="container">
      <div>
        {p.sus && <p className="inapoi">{p.sus}</p>}
        <h1>{tipo(p.titlu)}</h1>
        {p.text && <p className="intro">{typeof p.text === 'string' ? <T>{p.text}</T> : p.text}</p>}
        <Actiuni actiuni={p.actiuni} />
      </div>
      {p.desen && (
        <div className="card-imagine">
          <Desen nume={p.desen} />
        </div>
      )}
    </div>
  </header>
)

/** Enrolment, as the real sequence it is. */
export const Pasi: React.FC<{
  titlu: string
  text?: string[]
  pasi: { titlu: string; text: string }[]
  actiuni?: Actiune[]
}> = (p) => (
  <section className="container sectiune">
    <h2>{p.titlu}</h2>
    <div className="proza">
      <Paragrafe text={p.text} />
    </div>
    <ol className="carduri">
      {p.pasi.map((s, i) => (
        <li key={s.titlu} className="card">
          <div className="card-text">
            <h3>
              {i + 1}. {s.titlu}
            </h3>
            <p>
              <T>{s.text}</T>
            </p>
          </div>
        </li>
      ))}
    </ol>
    <Actiuni actiuni={p.actiuni} />
  </section>
)

export const Domenii: React.FC<{ titlu: string; text?: string }> = (p) => (
  <section className="container sectiune">
    <h2>{p.titlu}</h2>
    {p.text && <p className="intro">{p.text}</p>}
    <ul className="carduri">
      {domenii.map((d) => {
        const aici = cercuri.filter((c) => c.domeniu === d.id)
        const nume = [...new Set(aici.map((c) => faraNumar(c.nume)))]
        return (
          <Card key={d.id} href={`/cercuri?domeniu=${d.id}`} titlu={d.nume} desen={aici[0].desen} scund>
            <p>{nume.map(laInterior).join('; ')}</p>
          </Card>
        )
      })}
    </ul>
  </section>
)

export const Cercurile: React.FC<{ nota?: string }> = (p) => (
  <section className="container sectiune">
    <Cautator />
    {p.nota && (
      <p className="nota">
        <T>{p.nota}</T>
      </p>
    )}
  </section>
)

const cate = (n: number) => `${n} cercuri`

/** The six places, each with its own page of circles. */
export const Localitati: React.FC<{ titlu: string; text?: string }> = (p) => (
  <section className="banda">
    <div className="container">
      <h2>{p.titlu}</h2>
      {p.text && <p className="intro">{p.text}</p>}
      <ul className="carduri">
        {locuri.map((l) => (
          <Card key={l.id} href={`/cercuri/${l.id}`} titlu={l.nume} sus={cate(cercuri.filter((c) => c.loc === l.id).length)}>
            <p>
              {l.adresa ? l.adresa.replace(/, [^,]+$/, '') : l.titlu}
              {l.nota && ' (de confirmat)'}
            </p>
          </Card>
        ))}
      </ul>
    </div>
  </section>
)

export const Citat: React.FC<{ citat: string; sursa: string; text: string[]; actiuni?: Actiune[] }> = (p) => (
  <section className="container sectiune doua">
    <figure>
      <blockquote>{p.citat}</blockquote>
      <figcaption className="mic">{p.sursa}</figcaption>
    </figure>
    <div className="proza">
      <Paragrafe text={p.text} />
      <Actiuni actiuni={p.actiuni} />
    </div>
  </section>
)

export const Stiri: React.FC<{ titlu?: string; text?: string; limita?: number; actiuni?: Actiune[] }> = (p) => (
  <section className="container sectiune">
    {p.titlu && <h2>{p.titlu}</h2>}
    {p.text && (
      <p className="nota">
        <T>{p.text}</T>
      </p>
    )}
    <ul className="carduri">
      {noutati.slice(0, p.limita ?? noutati.length).map((s) => (
        <Card
          key={s.slug}
          href={`/noutati/${s.slug}`}
          titlu={s.titlu}
          desen={s.desen}
          nivel={p.titlu ? 'h3' : 'h2'}
          sus={<time dateTime={s.data}>{dataRo(s.data)}</time>}
        >
          <p>{tipo(s.rezumat)}</p>
        </Card>
      ))}
    </ul>
    <Actiuni actiuni={p.actiuni} />
  </section>
)

/** Text with an optional list; the heading sits in the left column. */
export const TextSimplu: React.FC<{
  id?: string
  titlu: string
  text?: string[]
  lista?: string[]
  lipsa?: string[]
  actiuni?: Actiune[]
}> = (p) => (
  <section id={p.id} className="container sectiune doua-text">
    <h2>{p.titlu}</h2>
    <div className="proza">
      <Paragrafe text={p.text} />
      {p.lista && (
        <ul>
          {p.lista.map((x) => (
            <li key={x}>
              <T>{x}</T>
            </li>
          ))}
        </ul>
      )}
      {p.lipsa?.map((x) => (
        <p key={x}>
          <Lipsa>{x}</Lipsa>
        </p>
      ))}
      <Actiuni actiuni={p.actiuni} />
    </div>
  </section>
)

/** Label and value pairs: contact details, dates, opening hours. */
export const Fapte: React.FC<{
  titlu: string
  fapte: { nume: string; valoare: string[]; lipsa?: string }[]
}> = (p) => (
  <section className="container sectiune doua-text">
    <h2>{p.titlu}</h2>
    <dl className="fapte">
      {p.fapte.map((f) => (
        <div key={f.nume}>
          <dt>{f.nume}</dt>
          <dd>
            <Paragrafe text={f.valoare} />
            {f.lipsa && <Lipsa>{f.lipsa}</Lipsa>}
          </dd>
        </div>
      ))}
    </dl>
  </section>
)

export const Istoric: React.FC<{ titlu: string; momente: { an: string; text: string }[] }> = (p) => (
  <section className="container sectiune">
    <h2>{p.titlu}</h2>
    <ol className="istoric">
      {p.momente.map((m) => (
        <li key={m.an}>
          <h3>{m.an}</h3>
          <p>
            <T>{m.text}</T>
          </p>
        </li>
      ))}
    </ol>
  </section>
)

/** The six houses, with addresses and directions. */
export const Case: React.FC<{ titlu: string; text?: string; doarAdrese?: boolean }> = (p) => (
  <section className="banda">
    <div className="container">
      <h2>{p.titlu}</h2>
      {p.text && <p className="intro">{p.text}</p>}
      <ul className="carduri">
        {locuri.map((l) => (
          <li key={l.id} className="card">
            <div className="card-text">
              <h3>{l.titlu}</h3>
              <Adresa loc={l} />
              {!p.doarAdrese && <p>{l.casa}</p>}
              <p className="card-jos">
                <Link href={`/cercuri/${l.id}`}>Cercurile din {l.nume}</Link>
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  </section>
)

/** Address with a map link, or the marked gap; then the caveat, if there is one. */
export const Adresa: React.FC<{ loc: Loc }> = ({ loc }) => (
  <>
    <p>
      {loc.adresa ? (
        <a
          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${loc.titlu}, ${loc.adresa}`)}`}
        >
          {loc.adresa}
          <span className="ascuns"> (deschide harta)</span>
        </a>
      ) : (
        <Lipsa>adresa clubului</Lipsa>
      )}
    </p>
    {loc.nota && <p className="mic">{loc.nota}</p>}
  </>
)

/** The teachers in the offer, by town, with their circles. */
export const Profesori: React.FC<{ nota?: string }> = (p) => (
  <>
    {locuri.map((l) => (
      <section key={l.id} id={l.id} className="container sectiune doua-text">
        <h2>{l.nume}</h2>
        <div>
          <ul className="randuri">
            {cercuri
              .filter((c) => c.loc === l.id)
              .map((c) => (
                <li key={c.slug}>
                  <h3>{c.profesor}</h3>
                  <p>
                    <Link href={`/cercuri/${c.slug}`}>{c.nume}</Link>
                    {c.paginaProfesor && (
                      <>
                        <br />
                        <A href={c.paginaProfesor} aria-label={`${c.profesor}: pagina de pe site-ul oficial`}>
                          Pagina profesorului
                        </A>
                      </>
                    )}
                  </p>
                </li>
              ))}
          </ul>
          {l.altiProfesori && (
            <p className="nota">
              <T>{l.altiProfesori}</T>
            </p>
          )}
        </div>
      </section>
    ))}
    {p.nota && (
      <div className="container sectiune">
        <p className="nota">{p.nota}</p>
      </div>
    )}
  </>
)

type Proiect = {
  nume: string
  perioada?: string
  program?: string
  text?: string
  parteneri?: string
  lipsa?: string
  url?: string
}

export const Proiecte: React.FC<{ id?: string; titlu: string; text?: string; proiecte: Proiect[] }> = (p) => (
  <section id={p.id} className="container sectiune">
    <h2>{p.titlu}</h2>
    {p.text && <p className="intro">{tipo(p.text)}</p>}
    <ul className="proiecte">
      {p.proiecte.map((x) => (
        <li key={x.nume}>
          <p className="proiect-cand">
            {x.perioada && <strong>{tipo(x.perioada)}</strong>}
            {x.program && <span>{x.program}</span>}
          </p>
          <div>
            <h3>{tipo(x.nume)}</h3>
            {x.text && (
              <p>
                <T>{x.text}</T>
              </p>
            )}
            {x.parteneri && <p className="mic">Parteneri: {x.parteneri}</p>}
            {x.lipsa && <Lipsa>{x.lipsa}</Lipsa>}
            {x.url && (
              <p>
                <A href={x.url} aria-label={`${x.nume}: pagina de pe site-ul oficial`}>
                  Pagina proiectului pe site-ul oficial
                </A>
              </p>
            )}
          </div>
        </li>
      ))}
    </ul>
  </section>
)
