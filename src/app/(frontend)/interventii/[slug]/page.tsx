import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import React from 'react'

import { CallItem } from '@/blocks/gal/Calls'
import { InnerPage } from '@/blocks/gal/InnerPage'
import { Rows } from '@/blocks/gal/Text'
import { euro, getCalls, getInterventions } from '@/components/gal/content'
import { DocList, Part, Rich } from '@/components/gal/ui'
import { generateMeta } from '@/utilities/generateMeta'

type Args = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export async function generateStaticParams() {
  return (await getInterventions()).map(({ slug }) => ({ slug }))
}

const Bullets: React.FC<{ heading: string; items: string[] }> = ({ heading, items }) =>
  items.length ? (
    <Part heading={heading}>
      <ul className="bullets">
        {items.map((i) => (
          <li key={i}>
            <Rich text={i} />
          </li>
        ))}
      </ul>
    </Part>
  ) : null

export default async function InterventionPage({ params }: Args) {
  const { slug } = await params
  const item = (await getInterventions()).find((i) => i.slug === slug)
  if (!item) notFound()
  const calls = (await getCalls()).filter((c) => c.intervention === slug)
  const money = [
    ['Alocare totală', euro(item.total)],
    ['Sprijin pe proiect', item.perProject],
    ['Rata sprijinului', item.rate],
  ].filter((r): r is [string, string] => Boolean(r[1]))
  const guide = item.guide ? [{ label: 'Ghidul solicitantului', href: item.guide }] : []
  const official = [
    { label: 'Pagina oficială a intervenției', href: item.source },
    ...(item.guides ? [{ label: 'Pagina oficială cu ghiduri și anexe', href: item.guides }] : []),
  ]
  return (
    <InnerPage path={`/interventii/${slug}`} title={item.title} lead={item.lead}>
      <Rows items={[...money, ...item.facts]} />
      <Bullets heading="Cine poate depune" items={item.who} />
      <Part heading="Sesiuni" id="apeluri">
        {item.planned && <p>{item.planned}</p>}
        {calls.map((c) => (
          <CallItem key={c.id} call={c} short />
        ))}
      </Part>
      <Part heading="Ce urmărește">
        {item.description.map((p) => (
          <p key={p}>
            <Rich text={p} />
          </p>
        ))}
      </Part>
      <Bullets heading="Ce se finanțează" items={item.actions} />
      <Bullets heading="Ce nu se finanțează" items={item.notEligible} />
      <Bullets heading="Condiții" items={item.conditions} />
      <Bullets heading="Principii de selecție" items={item.principles} />
      <Part heading="Ghid și anexe" id="documente">
        {item.docsFor && <p>Documente pentru {item.docsFor}.</p>}
        <DocList items={[...guide, ...(item.annexes ?? [])]} />
      </Part>
      <Part>
        <p className="small">
          Aceasta este o prezentare pe scurt. Condițiile complete sunt în Ghidul solicitantului.
        </p>
        <DocList items={official} />
      </Part>
    </InnerPage>
  )
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const { slug } = await params
  const item = (await getInterventions()).find((i) => i.slug === slug)
  return generateMeta({
    doc: { meta: { title: item ? `${item.code} – ${item.name}` : '', description: item?.lead } } as never,
    path: `/interventii/${slug}`,
  })
}
