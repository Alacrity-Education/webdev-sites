'use client'
import React from 'react'

import { formatDate } from './dates'
import { useNow } from './useNow'

/** Course periods 2026–2027, from the 2026 internal regulation (ROF, art. 10). */
export const MODULE: [string, string][] = [
  ['2026-09-07', '2026-10-23'],
  ['2026-11-02', '2026-12-22'],
  ['2027-01-11', '2027-02-13'],
  ['2027-02-23', '2027-04-23'],
  ['2027-05-05', '2027-06-18'],
]

/** Says whether courses are running today. Empty until the browser knows the date. */
export function AnScolar() {
  const now = useNow()
  if (!now) return <p className="an" aria-hidden="true">&nbsp;</p>
  const acum = MODULE.findIndex(([a, b]) => a <= now.ymd && now.ymd <= b)
  const urmator = MODULE.find(([a]) => a > now.ymd)
  return (
    <p className="an">
      {acum >= 0 ? (
        <>
          <strong>{MODULE[acum]![1] === now.ymd ? 'Astăzi este ultima zi de cursuri din acest modul.' : `Cursurile acestui modul țin până pe ${formatDate(MODULE[acum]![1])}.`}</strong>
          {urmator && ` Modulul următor începe pe ${formatDate(urmator[0])}.`}
        </>
      ) : urmator ? (
        <><strong>Acum este vacanță.</strong> Cursurile încep pe {formatDate(urmator[0])}.</>
      ) : (
        <strong>Anul școlar 2026–2027 s-a încheiat.</strong>
      )}
    </p>
  )
}
