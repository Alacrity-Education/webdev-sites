import React from 'react'

import { CallState, OpenCalls } from '@/components/site/Calls.client'
import {
  euro,
  getCalls,
  getGlobal,
  getInterventions,
  type CalendarData,
  type Call,
  type Intervention,
} from '@/components/site/content'
import { formatDate, formatRange } from '@/components/site/dates'
import { A, DocList, Missing, Part, Rich, tie } from '@/components/site/ui'

export const callId = (c: Call) => `apel-${c.number.replaceAll('/', '-')}`
const nameOf = (items: Intervention[], slug: string) => {
  const found = items.find((i) => i.slug === slug)
  if (!found) throw new Error(`No intervention "${slug}" in content/interventions`)
  return found
}

/** One call: period, money, documents, result. */
export const CallItem: React.FC<{ call: Call; name?: string }> = ({ call: c, name }) => (
  <article id={callId(c)} className="call">
    <h3>{name ? <A href={`/interventii/${c.intervention}`}>{tie(name)}</A> : `Apelul ${c.number}`}</h3>
    <p className="call__period">
      <CallState from={c.from} to={c.to} />
      {tie(formatRange(c.from, c.to))}
    </p>
    <dl className="call__facts">
      <div>
        <dt>Fonduri în sesiune</dt>
        <dd>{euro(c.budget)}</dd>
      </div>
      <div>
        <dt>Maximum pe proiect</dt>
        <dd>{euro(c.max)}</dd>
      </div>
      <div>
        <dt>Rata sprijinului</dt>
        <dd>100%</dd>
      </div>
      <div>
        <dt>Punctaj minim</dt>
        <dd>{c.minPoints} de puncte</dd>
      </div>
      {name && (
        <div>
          <dt>Numărul anunțului</dt>
          <dd>{c.number}</dd>
        </div>
      )}
    </dl>
    {c.extendedFrom && (
      <p className="small">Termenul inițial, {tie(formatDate(c.extendedFrom))}, a fost prelungit.</p>
    )}
    {c.outcome && (
      <p>
        <Rich text={c.outcome} />
      </p>
    )}
    <DocList items={[...c.docs, ...c.reports.map(({ label, href }) => ({ label, href }))]} />
    {c.missing && <Missing>{c.missing}</Missing>}
  </article>
)

export const NoOpenCall: React.FC = async () => {
  const { checked } = await getGlobal<CalendarData>('calendar')
  const [calls, items] = [await getCalls(), await getInterventions()]
  return (
    <>
      <OpenCalls
        calls={calls.map((c) => ({
          from: c.from,
          to: c.to,
          title: nameOf(items, c.intervention).name,
          href: `/apeluri#${callId(c)}`,
        }))}
        none={
          <p>
            <strong>Niciun apel deschis.</strong> Ultimul termen a fost {tie(formatDate(calls[0]!.to))}.
          </p>
        }
      />
      <p className="small">Verificat pe site-ul oficial la {tie(formatDate(checked))}.</p>
    </>
  )
}

/** What opens next according to the newest estimated calendar. */
export const NextSessions: React.FC = async () => {
  const { sessions } = await getGlobal<CalendarData>('calendar')
  const items = await getInterventions()
  return (
    <ul className="lines">
      {sessions
        .filter((s) => !s.closed)
        .map((s) => {
          const i = nameOf(items, s.intervention)
          return (
            <li key={s.intervention}>
              <div>
                <h3>
                  <A href={`/interventii/${i.slug}`}>{tie(i.name)}</A>
                </h3>
                <p>{i.whoShort}</p>
              </div>
              <p className="lines__sum">
                <strong>{euro(s.session!)}</strong>
                <span>{s.quarter}</span>
              </p>
            </li>
          )
        })}
    </ul>
  )
}

export const CallList: React.FC = async () => {
  const [calls, items] = [await getCalls(), await getInterventions()]
  return (
    <>
      <Part heading="Deschise acum" id="deschise">
        <div className="notice">
          <NoOpenCall />
        </div>
      </Part>
      <Part heading="Urmează" id="urmeaza">
        <CalendarSource />
        <NextSessions />
      </Part>
      <Part heading="Apeluri lansate în 2025 și 2026" id="lansate">
        <p>
          Apelurile se deschid la ora 09:00 și se închid la 23:59. Când proiectele depuse ajung la 200% din
          fondurile sesiunii, aceasta se închide automat.
        </p>
        {calls.map((c) => (
          <CallItem key={c.id} call={c} name={nameOf(items, c.intervention).name} />
        ))}
      </Part>
    </>
  )
}

export const CalendarSource: React.FC = async () => {
  const c = await getGlobal<CalendarData>('calendar')
  return (
    <p>
      Calendar estimativ, versiunea {c.version} din {tie(formatDate(c.published))}. Datele exacte apar în
      anunțul fiecărui apel. <A href={c.source}>Calendarul semnat</A>
    </p>
  )
}

/** The whole published calendar, closed interventions included. */
export const Calendar: React.FC = async () => {
  const { sessions } = await getGlobal<CalendarData>('calendar')
  const items = await getInterventions()
  return (
    <Part heading="Calendar 2027, intervenții FEADR" id="calendar-2027">
      <CalendarSource />
      <div className="table table--stack">
        <table role="table">
          <thead role="rowgroup">
            <tr role="row">
              <th role="columnheader" scope="col">Intervenția</th>
              <th role="columnheader" scope="col">Lansare</th>
              <th role="columnheader" scope="col" className="num">
                În sesiune
              </th>
              <th role="columnheader" scope="col" className="num">
                Total intervenție
              </th>
            </tr>
          </thead>
          <tbody role="rowgroup">
            {sessions.map((s) => {
              const i = nameOf(items, s.intervention)
              return (
                <tr key={s.intervention} role="row">
                  <th role="rowheader" scope="row">
                    <A href={`/interventii/${i.slug}`}>{tie(i.name)}</A>{' '}
                    <span className="small">{i.code}</span>
                  </th>
                  <td role="cell" data-label="Lansare">{s.quarter}</td>
                  <td role="cell" data-label="În sesiune" className="num">{s.session ? euro(s.session) : 'fără sesiune'}</td>
                  <td role="cell" data-label="Total intervenție" className="num">{s.total ? euro(s.total) : 'închisă'}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </Part>
  )
}

/** Submitted and selected projects, one row per call with a published report. */
export const ResultsTable: React.FC = async () => {
  const calls = (await getCalls()).filter((c) => c.selected !== undefined)
  const items = await getInterventions()
  return (
    <div className="table table--stack">
      <table role="table" aria-label="Rezultatele apelurilor">
        <thead role="rowgroup">
          <tr role="row">
            <th role="columnheader" scope="col">Intervenția</th>
            <th role="columnheader" scope="col">Termen de depunere</th>
            <th role="columnheader" scope="col" className="num">
              Depuse
            </th>
            <th role="columnheader" scope="col" className="num">
              Selectate
            </th>
            <th role="columnheader" scope="col" className="num">
              Valoare
            </th>
          </tr>
        </thead>
        <tbody role="rowgroup">
          {calls.map((c) => (
            <tr key={c.id} role="row">
              <th role="rowheader" scope="row">
                <A href={`/apeluri#${callId(c)}`}>{tie(nameOf(items, c.intervention).name)}</A>
              </th>
              <td role="cell" data-label="Termen de depunere">{tie(formatDate(c.to))}</td>
              <td role="cell" data-label="Proiecte depuse" className="num">{c.submitted}</td>
              <td role="cell" data-label="Proiecte selectate" className="num">{c.selected}</td>
              <td role="cell" data-label="Valoare" className="num">{euro(c.value!)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/** Results and reports, grouped by call, newest first. */
export const ReportList: React.FC<{ note?: string }> = async ({ note }) => {
  const [calls, items] = [await getCalls(), await getInterventions()]
  return (
    <>
      <Part heading="Proiecte depuse și selectate">
        <ResultsTable />
        {note && (
          <p className="small">
            <Rich text={note} />
          </p>
        )}
      </Part>
      {calls.map((c) => (
        <Part key={c.id} heading={nameOf(items, c.intervention).name}>
          <p className="small">
            Apelul {c.number}, depunere {tie(formatRange(c.from, c.to))}
          </p>
          {c.outcome && (
            <p>
              <Rich text={c.outcome} />
            </p>
          )}
          {!!c.reports.length && (
            <ul className="dated">
              {c.reports.map((r) => (
                <li key={r.href}>
                  {r.date ? <time dateTime={r.date}>{tie(formatDate(r.date))}</time> : <span>fără dată</span>}
                  <A href={r.href}>{r.label}</A>
                </li>
              ))}
            </ul>
          )}
          {c.missing && <Missing>{c.missing}</Missing>}
        </Part>
      ))}
    </>
  )
}

/** Every intervention with its guide and forms; the whole set is on the intervention's page. */
export const GuideList: React.FC = async () => {
  const items = await getInterventions()
  return (
    <>
      {items
        .filter((i) => i.docs.length)
        .map((i) => (
          <Part key={i.id} heading={i.name} id={i.slug}>
            <p>
              {i.whoShort}. {i.docsFrom}
            </p>
            <DocList items={i.docs} />
            <p>
              <A href={`/interventii/${i.slug}`}>Condiții și apeluri</A>
            </p>
          </Part>
        ))}
      {items
        .filter((i) => !i.docs.length)
        .map((i) => (
          <Part key={i.id} heading={i.name} id={i.slug}>
            <Missing>{i.missing}</Missing>
            <p>
              <A href={`/interventii/${i.slug}`}>Condițiile din strategie</A>
            </p>
          </Part>
        ))}
    </>
  )
}
