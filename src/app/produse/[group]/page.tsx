import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import React from 'react'
import { Ask } from '@/components/Ask'
import { Parts } from '@/components/Machines'
import { A } from '@/components/Md'
import { Models } from '@/components/Models'
import { PageHead } from '@/components/RenderPage'
import { getGroups, getMakes, makeHref } from '@/data/site'
import { pageMetadata } from '@/utilities/siteMetadata'

type Args = { params: Promise<{ group: string }> }

export const dynamicParams = false
export const generateStaticParams = async () => (await getGroups()).map((g) => ({ group: g.slug }))

const find = async ({ params }: Args) => {
  const { group } = await params
  return (await getGroups()).find((g) => g.slug === group)
}

export const generateMetadata = async (args: Args): Promise<Metadata> => {
  const g = await find(args)
  return g ? pageMetadata({ slug: `produse/${g.slug}`, title: g.title, meta: { description: `${g.title}, Cromix Prodcom, Cluj-Napoca. ${g.lead}` } }) : {}
}

export default async function GroupPage(args: Args) {
  const g = await find(args)
  if (!g) notFound()
  const makes = await getMakes(g.slug)
  return (
    <>
      <PageHead hero={{ title: g.title, lead: g.lead }} />
      <div className="band">
        <div className="wrap">
          {makes.length > 1 && (
            <ul className="tiles">
              {makes.map((m) => (
                <li key={m.id}>
                  <A href={makeHref(m)}>{m.name}</A>
                </li>
              ))}
            </ul>
          )}
          {makes.length === 1 && <Models make={{ name: makes[0]!.name, series: [{ t: makes[0]!.name, m: makes[0]!.series[0]!.m }] }} />}
          {g.also && (
            <>
              <h2 className="spaced">Alte mărci</h2>
              <ul className="tiles">
                {g.also.map(([n, h]) => (
                  <li key={h}>
                    <A href={h}>{n}</A>
                  </li>
                ))}
              </ul>
            </>
          )}
          {g.parts && <Parts />}
          {g.items && (
            <ul className="items">
              {g.items.map((p) => (
                <li key={p.href}>
                  <h2>
                    <A href={p.href}>{p.name}</A>
                  </h2>
                  {p.note && <p>{p.note}</p>}
                  {p.codes && <p>Coduri: {p.codes.join(', ')}</p>}
                </li>
              ))}
            </ul>
          )}
          {g.names && (
            <>
              <h2>Mărci de ciocane hidraulice</h2>
              <ul className="names">
                {g.names.map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </ul>
            </>
          )}
        </div>
      </div>
      <Ask about={g.title} models={makes.length > 0} official={g.official} />
    </>
  )
}
