import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import React from 'react'
import { Hours } from '@/muzeu/Blocks'
import { getUnits } from '@/muzeu/content'
import { pageMeta } from '@/muzeu/meta'
import type { Unit } from '@/muzeu/types'
import { A, Actions, Card, Inline, Missing, Paragraphs, Picture, Tel, keep, mapHref } from '@/muzeu/ui'

type Args = { params: Promise<{ slug: string }> }

export const dynamicParams = false
export const generateStaticParams = async () => (await getUnits()).map((u) => ({ slug: u.slug }))

const find = async (params: Args['params']) => {
  const { slug } = await params
  return (await getUnits()).find((u) => u.slug === slug)
}

/** Units in the same town first, then the next ones in the official order. */
const nearby = (units: Unit[], u: Unit) => {
  const after = [...units.slice(u.order), ...units.slice(0, u.order - 1)]
  return [...after.filter((x) => x.town === u.town), ...after.filter((x) => x.town !== u.town)].slice(0, 3)
}

export default async function UnitPage({ params }: Args) {
  const u = await find(params)
  if (!u) notFound()
  const others = nearby(await getUnits(), u)
  return (
    <main id="continut">
      <section className="hero has-image">
        <div className="wrap">
          <div>
            <p className="crumb">
              <A href="/sectii">Secții</A> / {u.town}
            </p>
            <h1>{u.name}</h1>
            <p className="lead">{keep(u.summary)}</p>
          </div>
          <figure>
            <Picture image={u.image} eager sizes="(min-width: 960px) 34rem, 100vw" />
            {u.image.credit && <figcaption>Foto: {u.image.credit}</figcaption>}
          </figure>
        </div>
      </section>
      <section className="visit-strip" aria-label="Informații pentru vizită">
        <dl className="wrap">
          <div>
            <dt>Program</dt>
            <dd>
              <Hours unit={u} />
            </dd>
          </div>
          <div>
            <dt>Adresă</dt>
            <dd>
              {keep(u.address)} <A href={mapHref(u.map)}>Hartă</A>
              {u.addressNote && <small>{keep(u.addressNote)}</small>}
              {u.addressCheck && <small>{keep(u.addressCheck)}</small>}
            </dd>
          </div>
          <div>
            <dt>Contact</dt>
            <dd>
              {u.phone ? <Tel n={u.phone} /> : <Inline text={u.phoneNote!} />}
              {u.emails.map((e) => (
                <a key={e} href={`mailto:${e}`} className="block-link">
                  {e}
                </a>
              ))}
            </dd>
          </div>
          <div>
            <dt>Bilet</dt>
            <dd>
              {keep('10 lei; redus 5 lei')}
              <A href="/program-si-tarife#tarife" className="block-link">
                Cine plătește redus
              </A>
            </dd>
          </div>
        </dl>
      </section>
      <section className="block">
        <div className="wrap">
          <div className={`prose-grid${u.photo ? '' : ' is-single'}`}>
            <div className="prose">
              {u.note && <p className="note">{keep(u.note)}</p>}
              {u.missing && <Missing text={u.missing} />}
              <Paragraphs body={u.body} />
              <Actions links={u.links} />
              <p className="source">
                Mai multe: <a href={u.source}>pagina secției, pe site-ul oficial</a>
              </p>
            </div>
            {u.photo && (
              <figure>
                <Picture image={u.photo.image} sizes="(min-width: 960px) 28rem, 100vw" />
                <figcaption>{keep(u.photo.caption)}</figcaption>
              </figure>
            )}
          </div>
        </div>
      </section>
      <section className="block">
        <div className="wrap">
          <h2 className="block-heading">Alte secții</h2>
          <ul className="cards">
            {others.map((o) => (
              <Card key={o.slug} title={o.name} href={`/sectii/${o.slug}`} label={o.town} image={o.image} />
            ))}
          </ul>
        </div>
      </section>
    </main>
  )
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const u = await find(params)
  if (!u) return {}
  const title = u.name.includes(u.town) ? u.name : `${u.name}, ${u.town}`
  return pageMeta({ title, description: `${u.summary} ${u.address}.` }, `/sectii/${u.slug}`, u.image)
}
