import type { Metadata } from 'next'
import React from 'react'

import { Antet } from '@/site/blocuri'
import { CardCerc } from '@/site/CardCerc'
import { adresaCerc, cercuri, domenii, formulareOnlineDeschise, locuri } from '@/site/date'
import { Poza } from '@/site/Poza'
import { A, Lipsa, SITE_OFICIAL, T, tipo } from '@/site/Text'
import { generateMeta } from '@/utilities/generateMeta'

type Args = { params: Promise<{ loc: string; cerc: string }> }

export const dynamicParams = false
export const generateStaticParams = () => cercuri.map(({ loc, slug }) => ({ loc, cerc: slug }))

const gaseste = async (params: Args['params']) => {
  const { loc, cerc } = await params
  return {
    c: cercuri.find((x) => x.loc === loc && x.slug === cerc)!,
    l: locuri.find((x) => x.id === loc)!,
  }
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const { c, l } = await gaseste(params)
  return generateMeta({
    doc: {
      meta: {
        title: `${c.nume}, ${l.nume}`,
        description: `Cercul ${c.nume} de la Palatul Copiilor Deva, ${l.nume}: ${c.prof ? `coordonator ${c.prof}, ` : ''}activități, adresă și înscriere pentru 2026–2027.`,
      },
    },
    path: adresaCerc(c),
  })
}

export default async function PaginaCerc({ params }: Args) {
  const { c, l } = await gaseste(params)
  const inrudite = cercuri.filter((x) => x.domeniu === c.domeniu && x !== c).slice(0, 6)
  return (
    <>
      <Antet titlu={c.nume} sus={[{ label: 'Cercuri', url: '/cercuri' }, { label: l.nume, url: `/cercuri/${l.id}` }]} />
      <div className="container sectiune doua">
        <div className="proza">
          {c.motto && <blockquote>{tipo(c.motto)}</blockquote>}
          {c.text.map((p) => <p key={p}><T>{p}</T></p>)}
          {c.text.length === 0 && <p><Lipsa>descrierea cercului. Pe site-ul oficial nu este publicată încă.</Lipsa></p>}
          {c.liste?.map((x) => (
            <React.Fragment key={x.titlu}>
              <h2>{tipo(x.titlu)}</h2>
              <ul className="lista">{x.linii.map((y) => <li key={y}>{tipo(y)}</li>)}</ul>
            </React.Fragment>
          ))}
          {c.nota && <p className="mic">{tipo(c.nota)}</p>}
          {c.poze && (
            <ul className={`galerie galerie-${c.poze.length}`}>
              {c.poze.map((id) => <li key={id}><Poza id={id} sizes="(min-width: 1024px) 680px, 92vw" /></li>)}
            </ul>
          )}
        </div>
        <aside className="lateral">
          <dl className="fapte">
            <div><dt>Coordonator</dt><dd>{c.prof ? tipo(c.prof) : <Lipsa>numele profesorului</Lipsa>}</dd></div>
            <div><dt>Vârsta</dt><dd>{c.varsta ? tipo(c.varsta) : 'În general 5–19 ani. Vârsta minimă depinde de cerc.'}</dd></div>
            <div><dt>Unde</dt><dd><A href={`/cercuri/${l.id}`}>{l.nume}</A>, {tipo(l.adresa)}</dd></div>
            <div><dt>Orar</dt><dd><Lipsa>orarul 2026–2027, anunțat ca „în lucru”</Lipsa></dd></div>
          </dl>
          <p className="actiuni">
            {formulareOnlineDeschise && <A href={l.formular} className="buton">Formular online</A>}
            <A href={l.fisa} className={formulareOnlineDeschise ? 'buton buton-simplu' : 'buton'}>Fișa de înscriere</A>
          </p>
          {!formulareOnlineDeschise && <p>Formularul online nu mai primea răspunsuri la 22 decembrie 2026.</p>}
          <p><A href="/inscrieri">Cum te înscrii</A></p>
          {c.oficial && <p><A href={SITE_OFICIAL + c.oficial}>Pagina cercului pe site-ul oficial</A></p>}
        </aside>
      </div>
      <div className="pal">
        <section className="container sectiune">
          <h2>{domenii.find((d) => d.id === c.domeniu)!.nume}: alte cercuri</h2>
          <ul className="carduri">
            {inrudite.map((x) => (
              <CardCerc key={x.loc + x.slug} cerc={{ ...x, oras: locuri.find((y) => y.id === x.loc)!.nume }} />
            ))}
          </ul>
        </section>
      </div>
    </>
  )
}
