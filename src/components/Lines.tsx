import React from 'react'
import { getCompany } from '@/data/site'
import { tel, tight } from '@/site/strings'

/** Whom to call: one row for each direct number, the whole row is the link. */
export const Lines = async ({ ids }: { ids: string[] }) => {
  const { lines } = await getCompany()
  return (
    <ul className="lines">
      {ids.map((id) => {
        const l = lines.find((x) => x.id === id)
        if (!l) throw new Error(`content: no direct number "${id}" in company.json`)
        return (
          <li key={id}>
            <a href={tel(l.phone)}>
              <span className="line-what">
                <strong>{l.label}</strong>
                <span className="sr">, </span>
                <span>{l.text}</span>
              </span>
              <span className="line-phone">{tight(l.phone)}</span>
            </a>
          </li>
        )
      })}
    </ul>
  )
}
