import React from 'react'
import { A, joined, Md, Paragraphs } from '@/components/Md'
import type { Action } from '@/types'
import { Source } from './Section'
import { FactList } from './Simple'

type Item = { id: string; title: string; text?: string[]; list?: string[]; facts?: { label: string; text: string }[]; links?: Action[] }

/** A page of short articles: links to each at the top, then the title on the left and the text on the right. */
export const Articles: React.FC<{ items: Item[]; source?: string; jump?: boolean }> = ({ items, source, jump }) => (
  <div className="wrap articles">
    {jump && (
      <nav aria-label="Pe această pagină" className="jump">
        <ul>
          {items.map((i) => (
            <li key={i.id}>
              <a href={`#${i.id}`}>{i.title}</a>
            </li>
          ))}
        </ul>
      </nav>
    )}
    {items.map((i) => (
      <article className="article" id={i.id} key={i.id}>
        <h2>{i.title}</h2>
        <div className="stack">
          <Paragraphs text={i.text} />
          {i.list && (
            <ul className="dots">
              {i.list.map((t) => (
                <li key={t}>{joined(t)}</li>
              ))}
            </ul>
          )}
          {i.facts && <FactList items={i.facts} />}
          {i.links && (
            <ul className="links">
              {i.links.map((l) => (
                <li key={l.href}>
                  <A href={l.href}>{l.label}</A>
                </li>
              ))}
            </ul>
          )}
        </div>
      </article>
    ))}
    {source && (
      <Source>
        <Md>{source}</Md>
      </Source>
    )}
  </div>
)
