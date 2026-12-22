import React from 'react'

import { CallState, OpenCalls, type Period } from '@/components/flag/Calls.client'
import { CHECKED, getCalls, MEASURES, type Call } from '@/components/flag/content'
import { formatDate } from '@/components/flag/dates'
import { A, DocList, Part, Rich, tie } from '@/components/flag/ui'

export const callId = (c: Call) => `sesiunea-${c.session}`

/** From the opening to the last deadline of any of its measures. */
export const callPeriod = (c: Call): Period => {
  const last = [...c.parts].sort((a, b) => b.to.localeCompare(a.to))[0]!
  return { from: c.from, fromHour: c.fromHour, to: last.to, toHour: last.toHour }
}

const at = (ymd: string, hour?: string) => `${formatDate(ymd)}${hour ? `, ora ${hour}` : ''}`

export const openCallProps = (calls: Call[], base = '') =>
  calls.map((c) => ({ ...callPeriod(c), title: `Sesiunea ${c.session}`, href: `${base}#${callId(c)}` }))

const CallItem: React.FC<{ call: Call }> = ({ call: c }) => {
  const heading = `Sesiunea ${c.session}`
  return (
    <article id={callId(c)} className="call">
      <header className="call__head">
        <h3>{heading}</h3>
        <CallState {...callPeriod(c)} checked={CHECKED} />
      </header>
      <p>Depunere din {tie(at(c.from, c.fromHour))}.</p>
      <div className="table table--cards" role="region" aria-label={`Măsuri și termene, ${heading}`} tabIndex={0}>
        <table>
          <thead>
            <tr>
              <th scope="col">Măsura</th>
              <th scope="col">Termen limită</th>
              <th scope="col" className="num">Alocare</th>
            </tr>
          </thead>
          <tbody>
            {c.parts.map((p) => (
              <tr key={p.measure}>
                <th scope="row">
                  <strong>Măsura {p.measure}</strong> {MEASURES[p.measure]}
                </th>
                <td data-label="Termen limită">
                  <span>
                    <strong>{tie(at(p.to, p.toHour))}</strong>
                  {p.initial && <span className="small under">prelungit; inițial {tie(formatDate(p.initial))}</span>}
                  </span>
                </td>
                <td className="num" data-label="Alocare">
                  <span>
                    {p.euro} euro
                    {p.lei && <span className="small under">{p.lei} lei</span>}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {c.note && (
        <p>
          <Rich text={c.note} />
        </p>
      )}
      <DocList items={c.docs} />
      <p>
        <A href={`/rezultate#${callId(c)}`}>Rezultatele sesiunii {c.session}</A>
      </p>
    </article>
  )
}

export const CallList: React.FC<{ none: string; heading: string; intro?: string }> = async ({
  none,
  heading,
  intro,
}) => {
  const calls = await getCalls()
  return (
    <>
      <Part heading="Apeluri deschise" id="deschise">
        <div className="notice">
          <OpenCalls
            calls={openCallProps(calls)}
            none={
              <p>
                <strong>Niciun apel deschis.</strong> <Rich text={none} />
              </p>
            }
          />
          <p className="small">Verificat pe site-ul oficial la {tie(formatDate(CHECKED))}.</p>
        </div>
      </Part>
      <Part heading={heading} id="inchise">
        {intro && (
          <p>
            <Rich text={intro} />
          </p>
        )}
        {calls.map((c) => (
          <CallItem key={c.id} call={c} />
        ))}
      </Part>
    </>
  )
}

/** The projects selected in each session, with the lists they come from. */
export const ResultList: React.FC = async () => {
  const calls = await getCalls()
  return (
    <>
      {calls.map((c) => {
        const heading = `Sesiunea ${c.session}`
        return (
          <Part key={c.id} id={callId(c)} heading={heading}>
            <p>
              Lista finală din {tie(formatDate(c.selectedDate))}. <A href={`/apeluri#${callId(c)}`}>Vezi apelul</A>
            </p>
            <div className="table table--cards" role="region" aria-label={`Proiecte selectate, ${heading}`} tabIndex={0}>
              <table>
                <thead>
                  <tr>
                    <th scope="col">Solicitant și proiect</th>
                    <th scope="col">Măsura</th>
                    <th scope="col" className="num">Valoare eligibilă (lei)</th>
                    <th scope="col" className="num">Ajutor nerambursabil (lei)</th>
                    <th scope="col" className="num">Punctaj</th>
                  </tr>
                </thead>
                <tbody>
                  {c.selected.map((s) => (
                    <tr key={s.applicant + s.measure}>
                      <th scope="row">
                        <strong>{tie(s.applicant)}</strong>
                        {s.project && <span className="under">{tie(s.project)}</span>}
                      </th>
                      <td data-label="Măsura">{s.measure}</td>
                      <td className="num" data-label="Valoare eligibilă (lei)">{s.eligible}</td>
                      <td className="num" data-label="Ajutor nerambursabil (lei)">{s.aid}</td>
                      <td className="num" data-label="Punctaj">{s.points}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {c.selectedNote && (
              <p className="small">
                <Rich text={c.selectedNote} />
              </p>
            )}
            <ul className="dated">
              {c.reports.map((r) => (
                <li key={r.href}>
                  {r.date ? <time dateTime={r.date}>{tie(formatDate(r.date))}</time> : <span>fără dată</span>}
                  <div>
                    <A href={r.href}>{r.label}</A>
                  </div>
                </li>
              ))}
            </ul>
          </Part>
        )
      })}
    </>
  )
}
