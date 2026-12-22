import React from 'react'
import { Buttons, joined, Md } from '@/components/Md'
import { Phones } from '@/components/Phones'
import { getContact } from '@/data/site'
import type { Action, Lang } from '@/types'

/** The two steps to an offer, in the order the company asks for: phone first, then its form. */
export const Steps: React.FC<{ lang: Lang; items: { title: string; text: string; phones?: boolean; list?: string[]; actions?: Action[] }[] }> = async ({ lang, items }) => {
  const { phones } = await getContact()
  return (
    <section className="wrap steps-wrap">
      <ol className="steps">
        {items.map((s) => (
          <li key={s.title}>
            <h2>{joined(s.title)}</h2>
            <p>
              <Md lang={lang}>{s.text}</Md>
            </p>
            {s.phones && <Phones phones={phones} />}
            {s.list && (
              <ul className="bullets">
                {s.list.map((l) => (
                  <li key={l}>{joined(l)}</li>
                ))}
              </ul>
            )}
            <Buttons actions={s.actions} lang={lang} />
          </li>
        ))}
      </ol>
    </section>
  )
}
