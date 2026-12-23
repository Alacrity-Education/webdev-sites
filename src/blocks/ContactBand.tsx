import React from 'react'
import { joined, Paragraphs } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Contact, Lang } from '@/types'
import { Bullets } from './Text'

/** How to ask for an offer: what to tell the company, and every way to reach it. */
export async function ContactBand({ lang, title, text, list }: { lang: Lang; title: string; text: string[]; list: string[] }) {
  const c = await getGlobal<Contact>('contact')
  return (
    <section className="band offer" id="oferta">
      <div className="wrap">
        <div>
          <h2>{title}</h2>
          <Paragraphs text={text} />
          <Bullets list={list} />
        </div>
        <dl>
          {c.phones.map((p) => (
            <div key={p.href}>
              <dt>{p.label[lang]}</dt>
              <dd>
                <a className="offer-phone" href={p.href}>
                  {p.value[lang]}
                </a>
              </dd>
            </div>
          ))}
          <div>
            <dt>E-{'\u2060'}mail</dt>
            {c.emails.map((e) => (
              <dd key={e}>
                <a href={`mailto:${e}`}>{joined(e)}</a>
              </dd>
            ))}
          </div>
        </dl>
      </div>
    </section>
  )
}
