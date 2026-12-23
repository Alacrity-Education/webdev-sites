import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import React from 'react'
import { Ask } from '@/components/Ask'
import { A } from '@/components/Md'
import { Models } from '@/components/Models'
import { PageHead } from '@/components/RenderPage'
import { getGroups, getMakes, makeHref } from '@/data/site'
import { pageMetadata } from '@/utilities/siteMetadata'

type Args = { params: Promise<{ group: string; make: string }> }

export const dynamicParams = false
export const generateStaticParams = async () =>
  (await getMakes()).filter((m) => makeHref(m) === `/produse/${m.group}/${m.slug}`).map((m) => ({ group: m.group, make: m.slug }))

const find = async ({ params }: Args) => {
  const { group, make } = await params
  const [g, all] = await Promise.all([getGroups(), getMakes(group)])
  return { g: g.find((x) => x.slug === group), m: all.find((x) => x.slug === make), all }
}

export const generateMetadata = async (args: Args): Promise<Metadata> => {
  const { g, m } = await find(args)
  if (!g || !m) return {}
  const title = `${g.title} ${m.name}`
  return pageMetadata({ slug: `produse/${g.slug}/${m.slug}`, title, meta: { description: `${title}: modelele din catalogul Cromix Prodcom, Cluj-Napoca. Alegeți modelul și vedeți lista de piese.` } })
}

export default async function MakePage(args: Args) {
  const { g, m, all } = await find(args)
  if (!g || !m) notFound()
  const title = `${g.title} ${m.name}`
  return (
    <>
      <PageHead hero={{ title, lead: 'Alegeți modelul ca să vedeți lista lui de piese în catalogul cromix.ro.' }}>
        {m.all && (
          <p className="actions">
            <A className="btn btn-dark" href={m.all}>
              Toate piesele {m.name}
            </A>
          </p>
        )}
      </PageHead>
      <div className="band">
        <div className="wrap">
          <Models make={{ name: m.name, series: m.series }} />
        </div>
      </div>
      <Ask about={title} models official={m.official} />
      <div className="band">
        <div className="wrap">
          <h2>
            <Link href={`/produse/${g.slug}`}>{g.title}</Link>, alte mărci
          </h2>
          <ul className="makes">
            {all
              .filter((x) => x !== m)
              .map((x) => (
                <li key={x.id}>
                  <A href={makeHref(x)}>{x.name}</A>
                </li>
              ))}
          </ul>
        </div>
      </div>
    </>
  )
}
