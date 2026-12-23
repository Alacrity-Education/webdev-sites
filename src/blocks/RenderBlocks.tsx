import Link from 'next/link'
import React from 'react'

import { Facts } from '@/components/Facts'
import { RoundPhoto } from '@/components/RoundPhoto'
import type { BandBlock, Block, FactsBlock, OperationsBlock, Shot, WorkBlock } from '@/types'

/** Round photos in a chain, each cut by the one before it, as in the company's own strips. */
const Chain: React.FC<{ shots: Shot[] }> = ({ shots }) => (
  <ul className="chain" style={{ '--n': shots.length } as React.CSSProperties}>
    {shots.map((s) => (
      <li key={s.alt}>
        <RoundPhoto shot={s} />
      </li>
    ))}
  </ul>
)

/** What the shop does: one round photo, the operation, the machines it is done on. */
const Operations: React.FC<OperationsBlock> = ({ title, items }) => (
  <section className="wrap section">
    <h2>{title}</h2>
    <ul className="operations">
      {items.map((i) => (
        <li key={i.href}>
          <RoundPhoto shot={i.shot} />
          <h3>
            <Link href={i.href}>{i.title}</Link>
          </h3>
          <p>{i.text}</p>
        </li>
      ))}
    </ul>
  </section>
)

/** The one flat area in the logo's purple. */
const Band: React.FC<BandBlock> = ({ title, action, shots }) => (
  <section className="band">
    <div className="wrap band-in">
      <div>
        <h2>{title}</h2>
        <p className="actions">
          <Link className="btn btn-light" href={action.href}>
            {action.label}
          </Link>
        </p>
      </div>
      <Chain shots={shots} />
    </div>
  </section>
)

const Work: React.FC<WorkBlock> = ({ id, title, text, shots }) => (
  <section className="wrap work" id={id}>
    <div className="work-text">
      <h2>{title}</h2>
      <p>{text}</p>
    </div>
    <figure>
      <Chain shots={shots} />
      <figcaption>{shots.map((s) => s.caption).join(' · ')}</figcaption>
    </figure>
  </section>
)

const FactsSection: React.FC<FactsBlock & { todo: string }> = ({ id, title, text, list, facts, action, pale, todo }) => (
  <section className={pale ? 'pale' : undefined} id={id}>
    <div className="wrap section facts-section">
      <div>
        <h2>{title}</h2>
        {text && <p>{text}</p>}
        {list && (
          <ul className="dots">
            {list.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        )}
        {action && (
          <p className="actions">
            <Link className="btn" href={action.href}>
              {action.label}
            </Link>
          </p>
        )}
      </div>
      {facts && <Facts facts={facts} todo={todo} />}
    </div>
  </section>
)

export const RenderBlocks: React.FC<{ blocks: Block[]; todo: string }> = ({ blocks, todo }) => (
  <>
    {blocks.map((b, i) => {
      if (b.blockType === 'operations') return <Operations key={i} {...b} />
      if (b.blockType === 'band') return <Band key={i} {...b} />
      if (b.blockType === 'work') return <Work key={i} {...b} />
      if (b.blockType === 'facts') return <FactsSection key={i} todo={todo} {...b} />
      throw new Error(`content/pages: unknown blockType "${(b as { blockType: string }).blockType}"`)
    })}
  </>
)
