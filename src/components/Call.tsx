import React from 'react'
import { getContact } from '@/data/site'

/** Who to ring, with the department's own numbers. */
export const Phones: React.FC<{ department: number }> = async ({ department }) => {
  const d = (await getContact()).departments[department]!
  return (
    <>
      {d.phones.map((p, i) => (
        <React.Fragment key={p.href}>
          {i > 0 && (i === d.phones.length - 1 ? ' sau ' : ', ')}
          <a href={p.href}>{p.label}</a>
        </React.Fragment>
      ))}
    </>
  )
}

export const Call: React.FC<{ title?: string; text?: string }> = ({
  title = 'Întrebați de preț, piese și disponibilitate',
  text = 'Spuneți-ne marca, modelul și piesa sau utilajul de care aveți nevoie.',
}) => (
  <aside className="call-box">
    <div>
      <h2>{title}</h2>
      <p>{text}</p>
    </div>
    <dl>
      <div>
        <dt>Piese și service</dt>
        <dd>
          <Phones department={1} />
        </dd>
      </div>
      <div>
        <dt>Sediu central</dt>
        <dd>
          <Phones department={0} />
        </dd>
      </div>
    </dl>
  </aside>
)
