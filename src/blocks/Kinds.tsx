import React from 'react'
import { Buttons, joined, Paragraphs } from '@/components/Md'
import { Framed } from '@/components/Picture'
import type { Action, Photo } from '@/types'

type Kind = { id: string; title: string; text: string[]; photo?: Photo; actions?: Action[] }

/** Sections with their own address, each with a framed photo at the left. */
export const Kinds: React.FC<{ items: Kind[] }> = ({ items }) => (
  <div className="wrap kinds">
    {items.map((k) => (
      <section id={k.id} key={k.id}>
        {k.photo && <Framed photo={k.photo} />}
        <div className="prose">
          <h2>{joined(k.title)}</h2>
          <Paragraphs text={k.text} />
          <Buttons actions={k.actions} />
        </div>
      </section>
    ))}
  </div>
)
