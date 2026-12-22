import React from 'react'

import { CallState, OpenCalls } from '@/components/gal/Calls.client'
import { euro, getCalls, getInterventions, type Call } from '@/components/gal/content'
import { formatDate, formatRange } from '@/components/gal/dates'
import { A, DocList, Missing, Part, Rich, tie } from '@/components/gal/ui'

export const callId = (c: Call) => `apel-${c.number.replaceAll('/', '-')}`

/** The day the official pages were last compared with this site. */
export const CHECKED = '2026-12-22'

/** One call: period, money, documents, result. */
export const CallItem: React.FC<{ call: Call; title?: boolean }> = ({ call: c, title }) => (
  <article id={callId(c)} className="call">
    <h3>{title ? c.title : `Apelul ${c.number}`}</h3>
    <p className="call__period">
      <CallState from={c.from} to={c.to} /> {formatRange(c.from, c.to)}
    </p>
    <dl className="call__facts">
      {title && (
        <div>
          <dt>Numărul anunțului</dt>
          <dd>{c.number}</dd>
        </div>
      )}
      <div>
        <dt>Buget</dt>
        <dd>{euro(c.budget)}</dd>
      </div>
      <div>
        <dt>Maximum pe proiect</dt>
        <dd>{euro(c.max)}</dd>
      </div>
      <div>
        <dt>Rata sprijinului</dt>
        <dd>{c.rate}%</dd>
      </div>
      <div>
        <dt>Prag minim</dt>
        <dd>{c.minPoints} de puncte</dd>
      </div>
    </dl>
    {c.extendedFrom && (
      <p className="small">Termenul inițial a fost {formatDate(c.extendedFrom)}; a fost prelungit.</p>
    )}
    <p>
      <Rich text={c.outcome} />
    </p>
    <DocList items={c.docs} />
  </article>
)

export const CallList: React.FC<{ heading?: string; id?: string; none: string }> = async ({
  heading,
  id,
  none,
}) => {
  const calls = await getCalls()
  return (
    <>
      <Part heading="Deschise acum" id="deschise">
        <div className="notice">
          <OpenCalls
            calls={calls.map((c) => ({ from: c.from, to: c.to, title: c.title, href: `#${callId(c)}` }))}
            none={
              <p>
                <strong>Niciun apel deschis.</strong> <Rich text={none} />
              </p>
            }
          />
          <p className="small">Verificat pe paginile oficiale la {formatDate(CHECKED)}.</p>
        </div>
      </Part>
      <Part heading={heading} id={id}>
        {calls.map((c) => (
          <CallItem key={c.id} call={c} title />
        ))}
      </Part>
    </>
  )
}

/** The published estimated calendar, one row per intervention. */
export const Calendar: React.FC<{
  heading?: string
  rows: { intervention: string; quarter: string; session: number; status: string }[]
}> = async ({ heading, rows }) => {
  const interventions = await getInterventions()
  return (
    <Part heading={heading}>
      <div className="table" role="region" aria-label={heading} tabIndex={0}>
        <table>
          <thead>
            <tr>
              <th scope="col">Intervenția</th>
              <th scope="col">Trimestrul</th>
              <th scope="col" className="num">
                Alocare pe sesiune
              </th>
              <th scope="col">Stadiu</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => {
              const i = interventions.find((x) => x.slug === r.intervention)!
              return (
                <tr key={r.intervention}>
                  <th scope="row">
                    <A href={`/interventii/${i.slug}`}>{tie(`${i.code} ${i.name}`)}</A>
                  </th>
                  <td>{r.quarter}</td>
                  <td className="num">{euro(r.session)}</td>
                  <td>
                    <Rich text={r.status} />
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </Part>
  )
}

/** Selection reports, grouped by call, newest call first. */
export const ReportList: React.FC<{ missing?: string }> = async ({ missing }) => {
  const calls = (await getCalls()).filter((c) => c.reports.length)
  return (
    <>
      {calls.map((c) => (
        <Part key={c.id} heading={c.title}>
          <p className="small">
            Apelul {c.number}, depunere {formatRange(c.from, c.to)}
          </p>
          <ul className="dated">
            {c.reports.map((r) => (
              <li key={r.href + r.label}>
                <time dateTime={r.date}>{formatDate(r.date)}</time>
                <A href={r.href}>{r.label}</A>
              </li>
            ))}
          </ul>
        </Part>
      ))}
      {missing && (
        <Part>
          <Missing>{missing}</Missing>
        </Part>
      )}
    </>
  )
}
