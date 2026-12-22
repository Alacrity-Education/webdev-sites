import React from 'react'

import { ByState, CallState } from '@/components/gal/Calls.client'
import {
  callId,
  CHECKED,
  euro,
  getCalls,
  getInterventions,
  type Call,
} from '@/components/gal/content'
import { formatDate, formatRange } from '@/components/gal/dates'
import { A, DocList, Missing, Part, Rich, tie } from '@/components/gal/ui'

/** One call: period, money, documents, result. */
export const CallItem: React.FC<{ call: Call; short?: boolean }> = ({ call: c, short }) => {
  const facts: [string, string | undefined][] = [
    ['Buget', euro(c.budget)],
    ['Maximum pe proiect', c.max && euro(c.max)],
    ['Rata sprijinului', c.rate && `${c.rate}%`],
    ['Punctaj minim', c.minPoints && `${c.minPoints} de puncte`],
    ['Numărul apelului', c.number],
  ].map(([k, v]) => [k, v || undefined] as [string, string | undefined])
  return (
    <article id={callId(c)} className="call">
      <h3>
        {short ? (
          `Depunere ${formatRange(c.from, c.to)}`
        ) : (
          <A href={`/interventii/${c.intervention}`}>{tie(c.title)}</A>
        )}
      </h3>
      <p className="call__period">
        <CallState from={c.from} to={c.to} /> {!short && <span>{formatRange(c.from, c.to)}</span>}
      </p>
      <dl className="call__facts">
        {facts.map(
          ([k, v]) =>
            v && (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ),
        )}
      </dl>
      {(c.outcome || c.extendedFrom) && (
        <p>
          {c.extendedFrom && `Termenul inițial, ${formatDate(c.extendedFrom)}, a fost prelungit. `}
          {c.outcome && <Rich text={c.outcome} />}
        </p>
      )}
      <DocList items={[...c.docs, ...c.reports.map((r) => ({ ...r, note: formatDate(r.date) }))]} />
    </article>
  )
}

/** `active`: open or announced calls. `archive`: the ones that have ended. */
export const CallList: React.FC<{
  which: 'active' | 'archive'
  heading?: string
  id?: string
  none?: string
}> = async ({ which, none, ...part }) => {
  const calls = await getCalls()
  // Newest first; among the active ones, the one that closes first.
  if (which === 'active') calls.sort((a, b) => a.to.localeCompare(b.to))
  return (
    <Part {...part}>
      <ByState
        which={which}
        asOf={CHECKED}
        items={calls.map((c) => ({
          key: c.number,
          from: c.from,
          to: c.to,
          node: <CallItem call={c} />,
        }))}
        none={
          none && (
            <p>
              <Rich text={none} />
            </p>
          )
        }
      />
    </Part>
  )
}

/** The published estimated calendar, one row per intervention. */
export const Calendar: React.FC<{
  heading?: string
  rows: { intervention: string; quarter: string; session: number }[]
  note?: string
}> = async ({ heading, rows, note }) => {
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
                Buget
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => {
              const i = interventions.find((x) => x.slug === r.intervention)!
              return (
                <tr key={r.intervention}>
                  <th scope="row">
                    <A href={`/interventii/${i.slug}`}>{tie(`${i.code} – ${i.name}`)}</A>
                  </th>
                  <td>{r.quarter}</td>
                  <td className="num">{euro(r.session)}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
      {note && (
        <p className="small">
          <Rich text={note} />
        </p>
      )}
    </Part>
  )
}

/** Selection reports, grouped by call, newest call first. */
export const ReportList: React.FC<{ missing?: string }> = async ({ missing }) => (
  <>
    {(await getCalls())
      .filter((c) => c.reports.length)
      .map((c) => (
        <Part key={c.id} heading={c.title}>
          <p className="small">Depunere {formatRange(c.from, c.to)}</p>
          {c.outcome && (
            <p>
              <Rich text={c.outcome} />
            </p>
          )}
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
