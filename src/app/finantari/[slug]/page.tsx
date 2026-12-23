import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import React from 'react'

import { CallBadge } from '@/components/CallStatus'
import { InnerPage } from '@/components/InnerPage'
import { DocList, Missing, Prose, Section, tie } from '@/components/ui'
import { SDL, SessionFacts } from '@/components/views'
import { euro, getInterventions } from '@/lib/content'
import { pageMeta } from '@/lib/meta'

type Args = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export async function generateStaticParams() {
  return (await getInterventions()).map(({ slug }) => ({ slug }))
}

const load = async ({ params }: Args) => {
  const { slug } = await params
  return (await getInterventions()).find((i) => i.slug === slug) ?? notFound()
}

const bullets = (items: string[]) => items.map((t) => `- ${t}`)

export default async function Page(args: Args) {
  const i = await load(args)
  const last = i.sessions[0]?.perProject
  return (
    <InnerPage path={`/finantari/${i.slug}`} title={i.title} lead={i.short}>
      <dl className="facts facts--box">
        <div>
          <dt>Intervenția</dt>
          <dd>
            {i.number}, cod {i.code}
          </dd>
        </div>
        <div>
          <dt>Sprijin maxim din strategie</dt>
          <dd>
            {euro(i.max)}
            {last && last !== i.max && (
              <>
                <br />
                {euro(last)} la ultimul apel
              </>
            )}
          </dd>
        </div>
        <div>
          <dt>Rata sprijinului</dt>
          <dd>{i.rate}</dd>
        </div>
        <div>
          <dt>Următorul apel</dt>
          <dd>
            {i.calendar.session ? (
              <>
                {i.calendar.quarter}, estimare
                <br />
                <a href="/calendar-apeluri">{euro(i.calendar.session)} alocați</a>
              </>
            ) : (
              <a href="/calendar-apeluri">Intervenție închisă în calendarul 2027</a>
            )}
          </dd>
        </div>
      </dl>
      <Section id="beneficiari" heading="Cine poate depune">
        <Prose body={[...bullets(i.beneficiaries), ...(i.beneficiariesNote ? [i.beneficiariesNote] : [])]} />
      </Section>
      <Section id="actiuni" heading="Ce se finanțează">
        <Prose body={bullets(i.actions)} />
      </Section>
      {i.excluded.length > 0 && (
        <Section id="excluse" heading="Ce nu se finanțează">
          <Prose body={bullets(i.excluded)} />
        </Section>
      )}
      <Section id="conditii" heading="Condiții principale">
        <Prose body={[...bullets(i.conditions), `Plata: ${i.advance.charAt(0).toLowerCase()}${i.advance.slice(1)}`]} />
        <p className="source">
          Condițiile sunt din <a href={SDL}>Strategia de Dezvoltare Locală 2023–2027</a>. Lista completă este în ghidul fiecărui apel.
        </p>
      </Section>
      <Section id="sesiuni" heading="Apeluri și documente">
        {i.missing && <Missing text={i.missing} />}
        {i.sessions.map((s, n) => (
          <div key={s.name} className="session">
            <h3>
              {s.name} <CallBadge start={s.start} end={s.end} closes={s.closes} />
            </h3>
            <SessionFacts s={s} />
            {s.timeline.length > 1 && <Prose body={bullets(s.timeline)} />}
            {s.result && <p>{tie(s.result)}</p>}
            {s.missing && <Missing text={s.missing} />}
            {s.resultDocs && <DocList docs={s.resultDocs} />}
            <details open={n === 0}>
              <summary>Ghid, anunțuri și formulare</summary>
              {s.docs.map((g) => (
                <div key={g.heading} className="sub">
                  <h4>{g.heading}</h4>
                  <DocList docs={g.docs} />
                </div>
              ))}
            </details>
          </div>
        ))}
        <p>
          <a href="/cum-depui-un-proiect">Cum depui un proiect, pas cu pas</a>
        </p>
      </Section>
    </InnerPage>
  )
}

export async function generateMetadata(args: Args): Promise<Metadata> {
  const i = await load(args)
  return pageMeta(
    `/finantari/${i.slug}`,
    i.title,
    `${i.title}, intervenția ${i.number} a GAL Terasa Brăilei: cine poate depune, ce se finanțează, termene, ghid și formulare.`,
  )
}
