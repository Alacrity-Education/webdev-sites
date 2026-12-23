import React from 'react'
import type { List, Section } from '@/types'
import { DataTable } from './DataTable'
import { joined, Md } from './Md'
import { Docs } from './Parts'
import { Picture } from './Picture'

const Items: React.FC<{ list: List }> = ({ list }) => (
  <ul className="dots">
    {list.items.map((i) => (
      <li key={i}>
        <Md>{i}</Md>
      </li>
    ))}
  </ul>
)

/** One model or family: picture, text, data, tables, then the maker's documents. */
export const SectionView: React.FC<{ s: Section }> = ({ s }) => (
  <section className="model" data-photo={s.photos ? '' : undefined} id={s.id}>
    <h2>{joined(s.title)}</h2>
    {s.photos && (
      <div className="model-photo">
        {s.photos.map((p) => (
          <Picture key={p.id} media={p} />
        ))}
      </div>
    )}
    <div className="model-body">
      {s.wide && (
        <div className="model-wide">
          <Picture media={s.wide} />
        </div>
      )}
      {s.text?.map((t) => (
        <p key={t}>
          <Md>{t}</Md>
        </p>
      ))}
      {s.specs && (
        <dl className="specs">
          {s.specs.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{joined(v)}</dd>
            </div>
          ))}
        </dl>
      )}
      {s.terms && (
        <dl className="terms">
          {s.terms.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{joined(v)}</dd>
            </div>
          ))}
        </dl>
      )}
      {s.lists?.map((l) => (
        <div key={l.items[0]}>
          {l.title && <h3>{l.title}</h3>}
          <Items list={l} />
        </div>
      ))}
      {s.docs && !s.tables && !s.diagram && <Docs docs={s.docs} />}
    </div>
    {s.gallery && (
      <div className="gallery">
        {s.gallery.map((g) => (
          <figure key={g.id}>
            <Picture decorative media={g} />
            <figcaption>{g.alt}</figcaption>
          </figure>
        ))}
      </div>
    )}
    {s.diagram && (
      <figure className="diagram">
        <a href={s.diagram.url}>
          <Picture media={s.diagram} />
        </a>
        <figcaption>{s.caption} Apăsați imaginea pentru dimensiunea întreagă.</figcaption>
      </figure>
    )}
    {s.tables?.map((t) => (
      <DataTable key={t.title} table={t} />
    ))}
    {s.folds?.map((f) => (
      <details key={f.title}>
        <summary>{f.title}</summary>
        <Items list={f} />
      </details>
    ))}
    {s.docs && (s.tables || s.diagram) && <Docs docs={s.docs} />}
  </section>
)
