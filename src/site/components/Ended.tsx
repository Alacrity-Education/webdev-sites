'use client'
import React from 'react'
import { CHECKED } from '../facts'
import { useNow } from '../lib/useNow'
import { over } from './Events'

type When = { end: string; time?: string }

/** Whether the event is over: in the visitor's browser by the time in Romania, before that by the
 *  day the site was last checked, so that the built page never offers a past event. */
const useOver = (e: When) => over(e, useNow() ?? { ymd: CHECKED, minutes: 0 })

/** Shown once the event is over. */
export function Ended(e: When) {
  if (!useOver(e)) return null
  return (
    <div className="notice">
      <p>
        <strong>Evenimentul s-⁠a încheiat.</strong>
      </p>
    </div>
  )
}

/** One text until the event is over, another one afterwards. */
export function ByDate({ before, after, ...e }: When & { before: string; after: string }) {
  return <>{useOver(e) ? after : before}</>
}
