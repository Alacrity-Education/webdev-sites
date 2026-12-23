import React from 'react'
import { joined, Md } from '@/components/Md'

type Part = string | { list: string[]; steps?: boolean } | { note: string } | { missing: string } | { sub: string }
type Chapter = { id: string; title: string; body: Part[] }

const Body: React.FC<{ part: Part }> = ({ part }) => {
  if (typeof part === 'string')
    return (
      <p>
        <Md>{part}</Md>
      </p>
    )
  if ('sub' in part) return <h3>{joined(part.sub)}</h3>
  if ('note' in part)
    return (
      <p className="note">
        <Md>{part.note}</Md>
      </p>
    )
  if ('missing' in part)
    return (
      <p className="placeholder">
        <strong>De completat:</strong> {part.missing}
      </p>
    )
  const List = part.steps ? 'ol' : 'ul'
  // Short items (foods, spices) sit in columns.
  const short = !part.steps && part.list.length > 4 && part.list.every((i) => i.length < 32)
  return (
    <List className={part.steps ? 'steps' : short ? 'dots short' : 'dots'}>
      {part.list.map((i) => (
        <li key={i}>
          <Md>{i}</Md>
        </li>
      ))}
    </List>
  )
}

/** A long text in chapters, with a list of the chapters first when there are three or more. */
export const Guide: React.FC<{ chapters: Chapter[] }> = ({ chapters }) => (
  <>
    {chapters.length > 2 && (
      <nav aria-label="Pe această pagină" className="toc">
        <h2>Pe această pagină</h2>
        <ul>
          {chapters.map((c) => (
            <li key={c.id}>
              <a href={`#${c.id}`}>{joined(c.title)}</a>
            </li>
          ))}
        </ul>
      </nav>
    )}
    {chapters.map((c) => (
      <section className="chapter stack" id={c.id} key={c.id}>
        <h2>{joined(c.title)}</h2>
        {c.body.map((p, i) => (
          <Body key={i} part={p} />
        ))}
      </section>
    ))}
  </>
)
