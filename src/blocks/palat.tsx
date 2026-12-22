import Link from 'next/link'
import React from 'react'

import { asezare, raportMare, raportMic } from '@/palat/asezare'
import { Cautator } from '@/palat/Cautator'
import { cercuri, culoareDomeniu, dataRo, domenii, locuri, noutati } from '@/palat/date'
import { Disc } from '@/palat/Disc'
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

/** Home hero: the headline beside a field of discs, each one a link to a circle. */
export const Erou: React.FC<{ titlu: string; text: string; actiuni: Actiune[] }> = (p) => (
  <section className="erou">
    <div className="erou-text">
      <h1>{tipo(p.titlu)}</h1>
      <p className="intro">
        <T>{p.text}</T>
      </p>
      <Actiuni actiuni={p.actiuni} />
    </div>
    <ul
      className="camp"
      aria-label="Câteva dintre cercuri"
      style={{ '--mare': raportMare, '--mic': raportMic } as React.CSSProperties}
    >
      {asezare.map(({ cerc: slug, mare, mic }, i) => {
        const cerc = cercuri.find((c) => c.slug === slug)
        if (!cerc) throw new Error(`asezare.ts: no circle "${slug}" in content/cercuri.json`)
        const nume = faraNumar(cerc.nume)
        const loc = {
          '--x': `${mare[0]}%`,
          '--y': `${mare[1]}%`,
          '--d': `${mare[2]}%`,
          ...(mic && { '--mx': `${mic[0]}%`, '--my': `${mic[1]}%`, '--md': `${mic[2]}%` }),
          '--i': i,
        } as React.CSSProperties
        return (
          <li key={slug} className={mic ? undefined : 'doar-mare'} style={loc}>
            <Link href={`/cercuri/${slug}`} aria-label={nume}>
              <Disc desen={cerc.desen} culoare={culoareDomeniu(cerc.domeniu)} eticheta={nume} />
            </Link>
          </li>
        )
      })}
    </ul>
  </section>
)

/** Top of an inner page. */
export const Antet: React.FC<{
  titlu: string
  text?: string
  desen: string
  culoare: string
  actiuni?: Actiune[]
}> = (p) => (
  <header className="antet">
    <div className="container">
      <div>
        <h1>{tipo(p.titlu)}</h1>
        {p.text && (
          <p className="intro">
            <T>{p.text}</T>
          </p>
        )}
        <Actiuni actiuni={p.actiuni} />
      </div>
      <Disc desen={p.desen} culoare={p.culoare} className="antet-disc" />
    </div>
  </header>
)

/** Enrolment, as the real sequence it is, on a yellow band. */
export const Pasi: React.FC<{
  titlu: string
  text?: string[]
  pasi: { titlu: string; text: string }[]
  actiuni?: Actiune[]
}> = (p) => (
  <section className="banda banda-galben">
    <div className="container doua">
      <div>
        <h2>{p.titlu}</h2>
        <Paragrafe text={p.text} />
        <Actiuni actiuni={p.actiuni} />
      </div>
      <ol className="pasi">
        {p.pasi.map((s) => (
          <li key={s.titlu}>
            <h3>{s.titlu}</h3>
            <p>
              <T>{s.text}</T>
            </p>
          </li>
        ))}
      </ol>
    </div>
  </section>
)

export const Domenii: React.FC<{ titlu: string; text?: string }> = (p) => (
  <section className="container sectiune">
    <h2>{p.titlu}</h2>
    {p.text && <p className="intro">{p.text}</p>}
    <ul className="domenii">
      {domenii.map((d) => {
        const aici = cercuri.filter((c) => c.domeniu === d.id)
        const nume = [...new Set(aici.map((c) => faraNumar(c.nume)))]
        const desene = [...new Set(aici.map((c) => c.desen))].slice(0, 3)
        return (
          <li key={d.id}>
            <Link href={`/cercuri?domeniu=${d.id}`}>
              <span className="domeniu-discuri">
                {desene.map((x) => (
                  <Disc key={x} desen={x} culoare={d.culoare} />
                ))}
              </span>
              <span>
                <span className="domeniu-nume">{d.nume}</span>
                <span className="domeniu-cercuri">{nume.map(laInterior).join('; ')}</span>
              </span>
            </Link>
          </li>
        )
      })}
    </ul>
  </section>
)

export const Cercurile: React.FC<{ nota?: string }> = (p) => (
  <section className="container sectiune-strans">
    <Cautator />
    {p.nota && (
      <p className="nota">
        <T>{p.nota}</T>
      </p>
    )}
  </section>
)

/** The six places at their real relative positions (from lat/lon), sized by number of circles. */
export const Harta: React.FC<{ titlu: string; text?: string }> = (p) => {
  const [W, H] = [470, 600]
  const lat = locuri.map((l) => l.lat)
  const lon = locuri.map((l) => l.lon)
  const [jos, sus, vest, est] = [Math.min(...lat), Math.max(...lat), Math.min(...lon), Math.max(...lon)]
  const puncte = locuri.map((l) => {
    const n = cercuri.filter((c) => c.loc === l.id).length
    return {
      ...l,
      n,
      r: 20 + n * 2.8,
      x: 90 + ((l.lon - vest) / (est - vest)) * (W - 190),
      y: 70 + ((sus - l.lat) / (sus - jos)) * (H - 150),
      eticheta: l.id === 'targu-ocna' ? 'stanga' : ['comanesti', 'bacau', 'onesti'].includes(l.id) ? 'jos' : 'dreapta',
    }
  })
  return (
    <section className="banda banda-pal">
      <div className="container doua">
        <div>
          <h2>{p.titlu}</h2>
          {p.text && <p>{p.text}</p>}
          <ul className="locuri">
            {puncte.map((l) => (
              <li key={l.id}>
                <Link href={`/cercuri?loc=${l.id}`}>
                  <span className="loc-numar">
                    {l.n}
                    <span className="ascuns"> cercuri</span>
                  </span>
                  <span>
                    <strong>{l.nume}</strong>
                    <span>
                      {l.adresa ? l.adresa.replace(/, [^,]+$/, '') : l.titlu}
                      {l.nota && ' (de confirmat)'}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <svg
          className="harta"
          viewBox={`0 0 ${W} ${H}`}
          role="img"
          aria-label="Schiță cu poziția celor șase localități: Buhuși la nord, Bacău la est, Moinești și Comănești la vest, Târgu Ocna și Onești la sud."
        >
          {puncte.map((l) => (
            <g key={l.id} className={l.id === 'bacau' ? 'harta-sediu' : undefined}>
              <circle cx={l.x} cy={l.y} r={l.r} />
              <text x={l.x} y={l.y + 8} textAnchor="middle" className="harta-numar">
                {l.n}
              </text>
              <text
                x={l.eticheta === 'jos' ? l.x : l.eticheta === 'stanga' ? l.x - l.r - 9 : l.x + l.r + 9}
                y={l.eticheta === 'jos' ? l.y + l.r + 25 : l.y + 7}
                textAnchor={l.eticheta === 'jos' ? 'middle' : l.eticheta === 'stanga' ? 'end' : 'start'}
                className="harta-nume"
              >
                {l.nume}
              </text>
            </g>
          ))}
        </svg>
      </div>
    </section>
  )
}

export const Citat: React.FC<{ citat: string; sursa: string; text: string[]; actiuni?: Actiune[] }> = (p) => (
  <section className="banda banda-albastru">
    <div className="container doua">
      <figure>
        <blockquote>{p.citat}</blockquote>
        <figcaption>{p.sursa}</figcaption>
      </figure>
      <div>
        <Paragrafe text={p.text} />
        <Actiuni actiuni={p.actiuni} />
      </div>
    </div>
  </section>
)

export const Stiri: React.FC<{ titlu?: string; text?: string; limita?: number; actiuni?: Actiune[] }> = (p) => (
  <section className={`container ${p.titlu ? 'sectiune' : 'sectiune-strans'}`}>
    {p.titlu && <h2>{p.titlu}</h2>}
    {p.text && (
      <p className="nota">
        <T>{p.text}</T>
      </p>
    )}
    <ul className="stiri">
      {noutati.slice(0, p.limita ?? noutati.length).map((s) => (
        <li key={s.slug}>
          <Link href={`/noutati/${s.slug}`}>
            <Disc desen={s.desen} culoare={culoareDomeniu(s.domeniu)} />
            <span>
              <time dateTime={s.data}>{dataRo(s.data)}</time>
              <span className="stire-titlu">{tipo(s.titlu)}</span>
              <span>{tipo(s.rezumat)}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
    <Actiuni actiuni={p.actiuni} />
  </section>
)

/** Text with an optional list; the heading sits in the left column. */
export const TextSimplu: React.FC<{
  titlu: string
  text?: string[]
  lista?: string[]
  lipsa?: string[]
  actiuni?: Actiune[]
}> = (p) => (
  <section className="container sectiune doua-text">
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
  <section className="banda banda-pal">
    <div className="container">
      <h2>{p.titlu}</h2>
      {p.text && <p className="intro">{p.text}</p>}
      <ul className="case">
        {locuri.map((l) => (
          <li key={l.id}>
            <h3>{l.titlu}</h3>
            <p>
              {l.adresa ? (
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${l.titlu}, ${l.adresa}`)}`}
                >
                  {l.adresa}
                  <span className="ascuns"> (deschide harta)</span>
                </a>
              ) : (
                <Lipsa>adresa clubului</Lipsa>
              )}
            </p>
            {!p.doarAdrese && <p>{l.casa}</p>}
            {l.nota && <p className="mic">{l.nota}</p>}
            <p>
              <Link href={`/cercuri?loc=${l.id}`}>Cercurile din {l.nume}</Link>
            </p>
          </li>
        ))}
      </ul>
    </div>
  </section>
)

export const Proiecte: React.FC<{
  titlu: string
  text?: string
  proiecte: { nume: string; perioada: string; program?: string; text: string; parteneri?: string; url?: string }[]
}> = (p) => (
  <section className="container sectiune">
    <h2>{p.titlu}</h2>
    {p.text && <p className="intro">{p.text}</p>}
    <ul className="proiecte">
      {p.proiecte.map((x) => (
        <li key={x.nume}>
          <p className="proiect-cand">
            <strong>{tipo(x.perioada)}</strong>
            {x.program && <span>{x.program}</span>}
          </p>
          <div>
            <h3>{tipo(x.nume)}</h3>
            <p>
              <T>{x.text}</T>
            </p>
            {x.parteneri && <p className="mic">Parteneri: {x.parteneri}</p>}
            {x.url && (
              <p>
                <a href={x.url} aria-label={`${x.nume}: pagina de pe site-ul oficial`}>
                  Pagina proiectului pe site-ul oficial
                </a>
              </p>
            )}
          </div>
        </li>
      ))}
    </ul>
  </section>
)
