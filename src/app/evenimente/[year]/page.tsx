import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import React from 'react'

import { RenderBlocks } from '@/blocks/RenderBlocks'
import { Entries, PageHead } from '@/site/blocks'
import { getYears } from '@/site/data'
import { A, Paras } from '@/site/ui'
import { mergeOpenGraph } from '@/utilities/mergeOpenGraph'
import { titleFor } from '@/utilities/siteMetadata'

type Args = { params: Promise<{ year: string }> }

export const dynamicParams = false

export async function generateStaticParams() {
  return (await getYears()).map((y) => ({ year: String(y.id) }))
}

export default async function YearPage({ params }: Args) {
  const { year } = await params
  const years = await getYears()
  const doc = years.find((y) => String(y.id) === year)
  if (!doc) notFound()
  return (
    <>
      <PageHead parent={{ label: 'Evenimente OCM-SCM', href: '/evenimente' }} title={doc.title} />
      <div className="wrap chronicle">
        <div className="prose">
          <Paras items={doc.intro} />
        </div>
        {doc.entries.length > 0 && <Entries items={doc.entries} />}
      </div>
      <RenderBlocks blocks={doc.layout ?? []} />
      <nav aria-label="Toți anii cronicii" className="wrap year-nav">
        <h2>Anno</h2>
        <ul>
          {years.map((y) => (
            <li key={y.id}>
              {y.id === doc.id ? (
                <strong aria-current="page">{y.id}</strong>
              ) : (
                <A href={`/evenimente/${y.id}`}>{y.id}</A>
              )}
            </li>
          ))}
        </ul>
      </nav>
    </>
  )
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const { year } = await params
  const doc = (await getYears()).find((y) => String(y.id) === year)
  if (!doc) return {}
  const title = titleFor(doc.title)
  const url = `/evenimente/${year}`
  return {
    title,
    description: doc.description,
    alternates: { canonical: url },
    openGraph: mergeOpenGraph({ title, description: doc.description, url }),
  }
}
