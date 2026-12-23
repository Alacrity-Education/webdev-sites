'use client'
import React from 'react'
import type { Item } from '@/types'
import { toggle, useRequest } from './request'

/** Products with a box to tick; ticked ones go to the request for an offer. */
export const PickList: React.FC<{ items: Item[] }> = ({ items }) => {
  const picked = useRequest()
  return (
    <ul className="picks">
      {items.map((i) => (
        <li key={i.ask}>
          <label>
            <input checked={picked.includes(i.ask)} onChange={() => toggle(i.ask)} type="checkbox" />
            <span>{i.name}</span>
          </label>
        </li>
      ))}
    </ul>
  )
}
