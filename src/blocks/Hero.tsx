import React from 'react'
import { A, Buttons, Picture, Text } from '@/components/ui'
import type { Action, Media } from '@/types'

type Unit = { title: string; href: string; text: string; image: Media }

/** First screen of the home page: a blue band with the title, and the three units standing on its lower edge. */
export const Hero: React.FC<{ title: string; lead: string; actions: Action[]; units: Unit[]; source: string }> = ({
  title,
  lead,
  actions,
  units,
  source,
}) => (
  <section className="hero">
    <div className="hero-band">
      <div className="wrap">
        <h1>{title}</h1>
        <p className="lead">{lead}</p>
        <Buttons actions={actions} />
      </div>
    </div>
    <div className="wrap">
      <ul className="tiles">
        {units.map((u) => (
          <li key={u.title}>
            <Picture eager media={u.image} />
            <h2 className="barred">
              <A href={u.href}>{u.title}</A>
            </h2>
            <p>{u.text}</p>
          </li>
        ))}
      </ul>
      <p className="small source">
        <Text>{source}</Text>
      </p>
    </div>
  </section>
)
