import Link from 'next/link'
import React from 'react'

import { Card, CardCerc } from '@/site/Card'
import { cercuri, cluburi, domenii, locuri, noutati, ore, paginaOficiala, tel, type Loc } from '@/site/date'
import { formatDate } from '@/site/dates'
import { Foto, type FotoDoc } from '@/site/Foto'
import { Orar } from '@/site/Orar'
import { A, Lipsa, T, tipo } from '@/site/Text'

/**
 * The blocks of this site. Each takes its text from content/pages/<slug>.json;
 * circles, places and news come from content/{cercuri,locuri,domenii,noutati}.json.
 */
type Actiune = { label: string; url: string }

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

const Paragrafe: React.FC<{ text?: string[] }> = ({ text }) =>
  text?.map((p) => (
    <p key={p}>
      <T>{p}</T>
    </p>
  ))

/** Home: title on the logo's gold, beside the building. */
export const Erou: React.FC<{ titlu: string; text: string; actiuni: Actiune[]; foto: FotoDoc }> = (p) => (
  <section className="erou">
    <div className="erou-text">
      <h1>{tipo(p.titlu)}</h1>
      <p className="intro">
        <T>{p.text}</T>
      </p>
      <Actiuni actiuni={p.actiuni} />
    </div>
    <Foto foto={p.foto} prima />
  </section>
)

/** Top of an inner page. */
export const Antet: React.FC<{ titlu: string; text?: string; sus?: React.ReactNode }> = (p) => (
  <div className="container antet">
    {p.sus && <p className="sus">{p.sus}</p>}
    <h1>{tipo(p.titlu)}</h1>
    {p.text && (
      <p className="intro">
        <T>{p.text}</T>
      </p>
    )}
  </div>
)

/** Home: the official site's left column, four areas with every circle in Oradea. */
export const Domenii: React.FC<{ titlu: string }> = (p) => (
  <section className="container sectiune">
    <h2>{p.titlu}</h2>
    <div className="domenii">
      {domenii.map((d) => (
        <div key={d.id}>
          <h3>{d.nume}</h3>
          <ul>
            {cercuri
              .filter((c) => c.domeniu === d.id)
              .map((c) => (
                <li key={c.slug}>
                  <Link href={`/cercuri/${c.slug}`}>{tipo(c.nume)}</Link>
                </li>
              ))}
          </ul>
        </div>
      ))}
    </div>
  </section>
)

export const Pasi: React.FC<{
  titlu: string
  text?: string
  pasi: { titlu: string; text: string }[]
  actiuni?: Actiune[]
}> = (p) => (
  <section className="galben">
    <div className="container">
      <h2>{p.titlu}</h2>
      {p.text && <p className="intro">{tipo(p.text)}</p>}
      <ol className="pasi">
        {p.pasi.map((x) => (
          <li key={x.titlu}>
            <h3>{x.titlu}</h3>
            <p>
              <T>{x.text}</T>
            </p>
          </li>
        ))}
      </ol>
      <Actiuni actiuni={p.actiuni} />
    </div>
  </section>
)

export const Galerie: React.FC<{ titlu: string; cercuri: { slug: string; eticheta: string; foto: FotoDoc }[] }> = (p) => (
  <section className="container sectiune">
    <h2>{p.titlu}</h2>
    <ul className="carduri carduri-3">
      {p.cercuri.map((x) => (
        <Card
          key={x.slug}
          href={`/cercuri/${x.slug}`}
          titlu={x.eticheta}
          foto={<Foto foto={x.foto} sizes="(min-width: 40rem) 33vw, 100vw" />}
        />
      ))}
    </ul>
  </section>
)

const Telefon: React.FC<{ loc: Loc }> = ({ loc }) =>
  loc.telefon ? (
    <p>
      <a href={tel(loc.telefon)}>{loc.telefon}</a>
    </p>
  ) : (
    <Lipsa>telefonul clubului</Lipsa>
  )

const cate = (n: number) => `${n} cercuri`

export const Cluburi: React.FC<{ titlu: string; text?: string }> = (p) => (
  <section className="container sectiune">
    <h2>{p.titlu}</h2>
    {p.text && <p className="intro">{tipo(p.text)}</p>}
    <ul className="carduri carduri-5">
      {cluburi.map((l) => (
        <Card key={l.id} href={`/structuri#${l.id}`} titlu={l.nume}>
          <p>
            {tipo(l.adresa)}
            <br />
            {cate(cercuri.filter((c) => c.loc === l.id).length)}
          </p>
          <Telefon loc={l} />
        </Card>
      ))}
    </ul>
  </section>
)

export const Noutati: React.FC<{ titlu?: string; limita?: number }> = (p) => {
  const lista = noutati.slice(0, p.limita)
  const H = p.titlu ? 'h3' : 'h2'
  return (
    <section className="container sectiune">
      {p.titlu && <h2>{p.titlu}</h2>}
      <ul className="noutati">
        {lista.map((s) => (
          <li key={s.id} id={s.id}>
            <time dateTime={s.data}>{formatDate(s.data)}</time>
            <div>
              <H>{tipo(s.titlu)}</H>
              <p>{tipo(s.text)}</p>
              <p>
                <A href={s.sursa}>Anunțul</A>
              </p>
            </div>
          </li>
        ))}
      </ul>
      {p.limita && <Actiuni actiuni={[{ label: 'Toate noutățile', url: '/noutati' }]} />}
    </section>
  )
}

export const Cercuri: React.FC = () => (
  <>
    {domenii.map((d) => (
      <section key={d.id} id={d.id} className="container sectiune">
        <h2>{d.nume}</h2>
        <ul className="carduri">
          {cercuri
            .filter((c) => c.domeniu === d.id)
            .map((c) => (
              <CardCerc key={c.slug} cerc={c} />
            ))}
        </ul>
      </section>
    ))}
    <Cluburi titlu="Cercuri în județ" text="Încă 21 de cercuri se țin în cele cinci cluburi ale copiilor." />
  </>
)

export const Structuri: React.FC = () => (
  <>
    {cluburi.map((l) => (
      <section key={l.id} id={l.id} className="container sectiune">
        <h2>{l.titlu}</h2>
        <div className="club-date">
          <p>{tipo(l.adresa)}</p>
          <Telefon loc={l} />
          <p>
            {/* A plain link: the timetable reads the choice from the address when it loads. */}
            <a href={`/orar?loc=${l.id}`}>Orarul clubului</a>
          </p>
        </div>
        <ul className="carduri">
          {cercuri
            .filter((c) => c.loc === l.id)
            .map((c) => (
              <CardCerc key={c.slug} cerc={c} />
            ))}
        </ul>
      </section>
    ))}
  </>
)

export const OrarBloc: React.FC = () => (
  <div className="container">
    <Orar
      locuri={locuri.map(({ id, nume }) => ({ id, nume }))}
      randuri={cercuri.flatMap((c) =>
        c.profesori.map((p) => ({
          slug: c.slug,
          nume: tipo(c.nume),
          profesor: p.profesor,
          loc: c.loc,
          orar: p.orar,
          ore: p.orar.map(ore),
        })),
      )}
    />
  </div>
)

export const Text: React.FC<{ titlu?: string; paragrafe: string[]; lista?: string[]; lipsa?: string; foto?: FotoDoc }> = (p) => (
  <section className={p.foto ? 'container sectiune cu-foto' : 'container sectiune'}>
    <div className="proza">
      {p.titlu && <h2>{p.titlu}</h2>}
      <Paragrafe text={p.paragrafe} />
      {p.lista && (
        <ul>
          {p.lista.map((x) => (
            <li key={x}>
              <T>{x}</T>
            </li>
          ))}
        </ul>
      )}
      {p.lipsa && <Lipsa>{p.lipsa}</Lipsa>}
    </div>
    {p.foto && <Foto foto={p.foto} />}
  </section>
)

export const Istoric: React.FC<{
  titlu: string
  ani: { an: string; text: string }[]
  foto: FotoDoc
  legenda: string
}> = (p) => (
  <section className="container sectiune cu-foto">
    <div>
      <h2>{p.titlu}</h2>
      <dl className="ani">
        {p.ani.map((x) => (
          <div key={x.an}>
            <dt>{x.an}</dt>
            <dd>{tipo(x.text)}</dd>
          </div>
        ))}
      </dl>
    </div>
    <figure>
      <Foto foto={p.foto} />
      <figcaption>{p.legenda}</figcaption>
    </figure>
  </section>
)

export const Documente: React.FC<{ grupuri: { titlu: string; text?: string; linkuri: Actiune[] }[] }> = (p) => (
  <div className="container documente">
    {p.grupuri.map((g) => (
      <section key={g.titlu}>
        <h2>{g.titlu}</h2>
        {g.text && (
          <p>
            <T>{g.text}</T>
          </p>
        )}
        {g.linkuri.length > 0 && (
          <ul>
            {g.linkuri.map((l) => (
              <li key={l.label}>
                <A href={l.url}>{l.label}</A>
              </li>
            ))}
          </ul>
        )}
      </section>
    ))}
  </div>
)

export const Concursuri: React.FC<{
  lista: { titlu: string; fel: string; text: string; cerc: string; linkuri: Actiune[] }[]
}> = (p) => (
  <div className="container documente">
    {p.lista.map((x) => {
      const cerc = cercuri.find((c) => c.slug === x.cerc)
      if (!cerc) throw new Error(`concursuri: unknown circle "${x.cerc}"`)
      const club = locuri.find((l) => l.id === cerc.loc)!
      return (
        <section key={x.titlu}>
          <h2>{x.titlu}</h2>
          <div>
            <p>
              <strong>{x.fel}</strong>
            </p>
            <p>{tipo(x.text)}</p>
            <ul>
              <li>
                <Link href={`/cercuri/${cerc.slug}`}>
                  Cercul {tipo(cerc.nume)}, {club.nume}
                </Link>
              </li>
              {[...x.linkuri, { label: 'Pagina cercului', url: paginaOficiala(cerc) }].map((l) => (
                <li key={l.label}>
                  <A href={l.url}>{l.label}</A>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )
    })}
  </div>
)

export const Fapte: React.FC<{ randuri: { titlu: string; text: string[]; lipsa?: string }[]; foto: FotoDoc }> = (p) => (
  <div className="container cu-foto">
    <dl className="fapte">
      {p.randuri.map((r) => (
        <div key={r.titlu}>
          <dt>{r.titlu}</dt>
          <dd>
            <Paragrafe text={r.text} />
            {r.lipsa && <Lipsa>{r.lipsa}</Lipsa>}
          </dd>
        </div>
      ))}
    </dl>
    <Foto foto={p.foto} />
  </div>
)
