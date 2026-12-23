import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import React from 'react'

import { CallItem } from '@/blocks/gal/Calls'
import { InnerPage } from '@/blocks/gal/InnerPage'
import { Rows } from '@/blocks/gal/Text'
import { euro, getCalls, getInterventions } from '@/components/gal/content'
import { A, Missing, Part, Rich } from '@/components/gal/ui'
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
  return (
    <InnerPage path={`/interventii/${slug}`} title={item.title} lead={item.lead}>
      <Rows
        items={[
          ['Alocare totală', euro(item.total)],
          ...(item.perProject ? ([['Sprijin pe proiect', item.perProject]] as [string, string][]) : []),
          ...(item.rate ? ([['Rata sprijinului', item.rate]] as [string, string][]) : []),
          ['Cine poate cere', item.who.map((w, i) => (i && /^\p{Lu}\p{Ll}/u.test(w) ? w[0]!.toLowerCase() + w.slice(1) : w)).join('; ')],
          ...item.facts,
        ]}
      />
      <Part heading="Apeluri de selecție" id="apeluri">
        {calls.map((c) => (
          <CallItem key={c.id} call={c} />
        ))}
        {item.planned && <Missing>{item.planned}</Missing>}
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
      <Bullets heading="Nevoi locale la care răspunde" items={item.needs} />
      <Part>
        <p className="small">
          Rezumat după strategia în vigoare (versiunea 5, publicată la 30 octombrie 2026). Condițiile
          complete sunt în Ghidul solicitantului al fiecărui apel.{' '}
          <A href={item.source}>Intervenția, pe site-ul oficial</A>
        </p>
      </Part>
    </InnerPage>
  )
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const { slug } = await params
  const item = (await getInterventions()).find((i) => i.slug === slug)
  return generateMeta({
    doc: { meta: { title: item ? `${item.code} ${item.name}` : '', description: item?.lead } } as never,
    path: `/interventii/${slug}`,
  })
}
