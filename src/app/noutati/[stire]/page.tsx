import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import React from 'react'

import { culoareDomeniu, dataRo, noutati } from '@/palat/date'
import { Disc } from '@/palat/Disc'
import { T } from '@/palat/Text'
import { generateMeta } from '@/utilities/generateMeta'

type Args = { params: Promise<{ stire: string }> }

export const generateStaticParams = () => noutati.map((s) => ({ stire: s.slug }))

const dupaSlug = async (params: Args['params']) => {
  const { stire } = await params
  return noutati.find((s) => s.slug === stire)
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const s = await dupaSlug(params)
  if (!s) return {}
  return generateMeta({
    path: `/noutati/${s.slug}`,
    doc: { meta: { title: s.titlu, description: s.rezumat } },
  })
}

export default async function PaginaStire({ params }: Args) {
  const s = await dupaSlug(params)
  if (!s) notFound()
  return (
    <article>
      <header className="antet antet-stire">
        <div className="container">
          <div>
            <p className="inapoi">
              <Link href="/noutati">Toate noutățile</Link>
            </p>
            <h1>{s.titlu}</h1>
            <p className="intro">
              <time dateTime={s.data}>{dataRo(s.data)}</time>
            </p>
          </div>
          <Disc desen={s.desen} culoare={culoareDomeniu(s.domeniu)} className="antet-disc" />
        </div>
      </header>
      <div className="container sectiune-strans">
        <div className="proza">
          {s.text.map((p) => (
            <p key={p}>
              <T>{p}</T>
            </p>
          ))}
          <p className="mic">
            Rezumat după <a href={s.sursa}>textul publicat pe site-ul oficial</a>.
          </p>
        </div>
      </div>
    </article>
  )
}
