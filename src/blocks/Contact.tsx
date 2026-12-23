import React from 'react'
import { joined, Md } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'

type Fact = { label: string; value: string; todo?: boolean }

export const Contact: React.FC<{ facts: Fact[]; image: Media; caption: string }> = ({ facts, image, caption }) => (
  <section className="band">
    <div className="wrap split">
      <div>
        <h2>Date de contact</h2>
        <dl className="facts">
          {facts.map((f) => (
            <div key={f.label}>
              <dt>{f.label}</dt>
              <dd>
                {f.todo ? (
                  <span className="placeholder">{f.value}</span>
                ) : (
                  <Md>{f.value}</Md>
                )}
              </dd>
            </div>
          ))}
        </dl>
      </div>
      <figure>
        <Picture media={image} />
        <figcaption>{joined(caption)}</figcaption>
      </figure>
    </div>
  </section>
)
