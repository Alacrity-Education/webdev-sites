import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import React from 'react'

import { CallItem } from '@/blocks/site/Calls'
import { InnerPage } from '@/blocks/site/InnerPage'
import { Rows } from '@/blocks/site/Text'
import { euro, getCalls, getGlobal, getInterventions, type CalendarData } from '@/components/site/content'
import { DocList, Missing, Part, Rich } from '@/components/site/ui'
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
  const calendar = await getGlobal<CalendarData>('calendar')
  const next = calendar.sessions.find((s) => s.intervention === slug)
  return (
    <InnerPage path={`/interventii/${slug}`} title={item.name} lead={item.lead}>
      <Rows
        items={[
          ['Codul intervenției', item.code],
          ['Cine poate cere', item.who.join('; ')],
          ...item.facts,
          ...(next
            ? ([
                [
                  'Următoarea sesiune',
                  next.closed
                    ? 'Intervenție închisă în [calendarul 2027](/calendar)'
                    : `${next.quarter} (estimativ), ${euro(next.session!)}. [Calendar 2027](/calendar)`,
                ],
              ] as [string, string][])
            : []),
        ]}
      />
      <Part heading="Ghid și formulare" id="documente">
        {item.docsFrom && <p>{item.docsFrom}</p>}
        <DocList items={item.docs} />
        {item.missing && <Missing>{item.missing}</Missing>}
        {item.olderDocs?.map((g) => (
          <details key={g.title} className="older">
            <summary>{g.title}</summary>
            <DocList items={g.items} />
          </details>
        ))}
      </Part>
      {!!calls.length && (
        <Part heading="Apeluri lansate" id="apeluri">
          {calls.map((c) => (
            <CallItem key={c.id} call={c} />
          ))}
        </Part>
      )}
      <Bullets heading="Ce se finanțează" items={item.actions} />
      <Bullets heading="Ce nu se finanțează" items={item.notEligible} />
      <Bullets heading="Condiții" items={item.conditions} />
      <Bullets heading="Principii de selecție" items={item.principles} />
      <Part heading="Ce urmărește">
        {item.description.map((p) => (
          <p key={p}>
            <Rich text={p} />
          </p>
        ))}
        <p className="small">
          <Rich text="Rezumat după fișa intervenției din [Strategia de Dezvoltare Locală 2023-2027](/strategia). Condițiile complete sunt în ghidul solicitantului al fiecărui apel." />
        </p>
      </Part>
    </InnerPage>
  )
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const { slug } = await params
  const item = (await getInterventions()).find((i) => i.slug === slug)
  return generateMeta({
    doc: { meta: { title: item?.name ?? '', description: item?.lead } } as never,
    path: `/interventii/${slug}`,
  })
}
