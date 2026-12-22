import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import React from 'react'

import { getAcademicians } from '@/components/casa/content'
import { A, Button, nb, Photo } from '@/components/casa/ui'
import { generateMeta } from '@/utilities/generateMeta'

type Args = { params: Promise<{ slug: string }> }

export const dynamicParams = false
export const generateStaticParams = async () =>
  (await getAcademicians()).map(({ slug }) => ({ slug }))

const find = async ({ params }: Args) => {
  const { slug } = await params
  const all = await getAcademicians()
  const i = all.findIndex((a) => a.slug === slug)
  return { person: all[i], prev: all[i - 1], next: all[i + 1] }
}

const base = '/academicienii-nasaudeni'

export default async function AcademicianPage(args: Args) {
  const { person: p, prev, next } = await find(args)
  if (!p) notFound()
  const facts: [string, string | null][] = [
    ['Născut', p.born],
    ['Decedat', p.died],
    ['La Năsăud', p.nasaud],
    ['Academia Română', p.academy],
  ]
  return (
    <article className="section">
      <div className="wrap person">
        <Photo image={p.image} eager />
        <div className="prose">
          <h1>{p.name}</h1>
          <p className="lead">
            {nb(p.field)}, {p.years}
          </p>
          <dl className="rows">
            {facts.map(
              ([k, v]) =>
                v && (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>{nb(v)}</dd>
                  </div>
                ),
            )}
          </dl>
          {p.body.map((t) => (
            <p key={t}>{nb(t)}</p>
          ))}
          <p>
            <A href={p.source}>Biografia completă și bibliografia, pe site-ul oficial</A>
          </p>
        </div>
      </div>
      <nav className="wrap pager" aria-label="Alți academicieni">
        {prev ? <A href={`${base}/${prev.slug}`}>← {prev.name}</A> : <span />}
        <Button link={{ label: 'Toți cei 21', href: base }} line />
        {next ? <A href={`${base}/${next.slug}`}>{next.name} →</A> : <span />}
      </nav>
    </article>
  )
}

export async function generateMetadata(args: Args): Promise<Metadata> {
  const { person: p } = await find(args)
  return generateMeta({
    doc: {
      meta: {
        title: p?.name,
        description: p && `${p.name}, ${p.field.toLowerCase()} (${p.years}), academician care a învățat la Năsăud. ${p.academy}.`,
      },
    } as never,
    path: `${base}/${p?.slug ?? ''}`,
  })
}
