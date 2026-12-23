import type { CSSProperties } from 'react'

import { fleet } from '@content/company'

import { lengths, Vehicle } from './Vehicles'

/** The vehicles lined up on the road, biggest first, each over its number and name. */
export const Fleet = () => (
  <ul className="fleet" style={{ '--cols': fleet.map((v) => `minmax(0, ${lengths[v.kind]}fr)`).join(' ') } as CSSProperties}>
    {fleet.map((v, i) => (
      <li key={v.kind} style={{ '--l': lengths[v.kind], '--i': i + 1 } as CSSProperties}>
        <Vehicle kind={v.kind} />
        <p><b>{v.count}</b> <span><strong>{v.name}</strong>{v.detail && <> {v.detail}</>}</span></p>
      </li>
    ))}
  </ul>
)
