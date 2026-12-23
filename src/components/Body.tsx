import React from 'react'
import { joined, Md } from './Md'

/** Lines that start with "## " are small headings, "- " list items; the rest are paragraphs. */
export const Body: React.FC<{ lines: string[] }> = ({ lines }) => {
  const out: React.ReactNode[] = []
  let items: string[] = []
  const flush = () => {
    if (!items.length) return
    out.push(
      <ul className="dots" key={out.length}>
        {items.map((x) => (
          <li key={x}>
            <Md>{x}</Md>
          </li>
        ))}
      </ul>,
    )
    items = []
  }
  for (const line of lines) {
    if (line.startsWith('- ')) {
      items.push(line.slice(2))
      continue
    }
    flush()
    out.push(
      line.startsWith('## ') ? (
        <h3 key={out.length}>{joined(line.slice(3))}</h3>
      ) : (
        <p key={out.length}>
          <Md>{line}</Md>
        </p>
      ),
    )
  }
  flush()
  return <>{out}</>
}
