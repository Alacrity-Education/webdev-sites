import React from 'react'
import { Call } from '@/components/Call'
import { Buttons, joined, Md, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import { SpecTable } from '@/components/Specs'
import { getContact } from '@/data/site'
import type { Block } from '@/types'

const Dots: React.FC<{ items?: string[] }> = ({ items }) =>
  items ? (
    <ul className="dots">
      {items.map((i) => (
        <li key={i}>
          <Md>{i}</Md>
        </li>
      ))}
    </ul>
  ) : null

const Departments: React.FC = async () => {
  const c = await getContact()
  return (
    <ul className="departments">
      {c.departments.map((d) => (
        <li key={d.name}>
          <h3>{d.name}</h3>
          {d.note && <p>{d.note}</p>}
          <ul>
            {d.phones.map((p) => (
              <li key={p.href}>
                <a href={p.href}>{p.label}</a>
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  )
}

const Body: React.FC<{ block: Block }> = ({ block: b }) => {
  switch (b.blockType) {
    case 'split':
      return (
        <div className={b.image ? 'split' : 'narrow'}>
          <div>
            {b.title && <h2>{joined(b.title)}</h2>}
            <Paragraphs text={b.text} />
            <Dots items={b.list} />
            <Buttons actions={b.actions} />
          </div>
          {b.image && <Picture media={b.image} />}
        </div>
      )
    case 'lists':
      return (
        <>
          {b.title && <h2>{joined(b.title)}</h2>}
          {b.text && (
            <p className="intro">
              <Md>{b.text}</Md>
            </p>
          )}
          <div className="lists">
            {b.columns.map((c) => (
              <div key={c.title}>
                <h3>{c.title}</h3>
                <Paragraphs text={c.text} />
                <Dots items={c.list} />
              </div>
            ))}
          </div>
        </>
      )
    case 'spec':
      return (
        <>
          {b.title && <h2>{joined(b.title)}</h2>}
          <SpecTable label={b.title ?? 'Date tehnice'} spec={b.spec} />
          {b.note && <p className="note">{b.note}</p>}
        </>
      )
    case 'placeholder':
      return (
        <p className="placeholder">
          <Md>{b.text}</Md>
        </p>
      )
    case 'departments':
      return (
        <>
          {b.title && <h2>{joined(b.title)}</h2>}
          <Departments />
        </>
      )
    case 'call':
      return <Call />
    default:
      throw new Error(`RenderBlocks: unknown blockType "${(b as { blockType: string }).blockType}"`)
  }
}

export const RenderBlocks: React.FC<{ blocks: Block[] }> = ({ blocks }) => (
  <>
    {blocks.map((b, i) => (
      <section className={b.tone === 'pale' ? 'section pale' : 'section'} id={b.id} key={i}>
        <div className="wrap">
          <Body block={b} />
        </div>
      </section>
    ))}
  </>
)
