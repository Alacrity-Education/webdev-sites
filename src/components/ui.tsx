import React from 'react'

import { formatDate } from '@/lib/dates'
import type { Doc } from '@/lib/content'

export const isExternal = (href: string) => /^https?:/.test(href)

/** Keeps dates, sums and hyphenated words on one line. */
export const tie = (s: string) =>
  s
    .replace(/(\d) (ianuarie|februarie|martie|aprilie|mai|iunie|iulie|august|septembrie|octombrie|noiembrie|decembrie)/g, '$1 $2')
    .replace(/(\d) (euro|de ani|km²|ha|puncte|zile)/g, '$1 $2')
    .replace(/([Tt]rimestrul I+V?) (\d{4})/g, '$1\u00a0$2')
    .replace(/(\p{L})-(\p{L})/gu, '$1⁠-⁠$2')

export const A = ({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) => (
  <a href={href} className={className}>
    {children}
    {isExternal(href) && (
      <>
        <span aria-hidden="true" className="ext">
          {' '}↗
        </span>
        <span className="hidden"> (pe alt site)</span>
      </>
    )}
  </a>
)

/** Text with [links](/address). */
export const Rich = ({ text }: { text: string }) => (
  <>
    {text.split(/(\[[^\]]+\]\([^\s)]+\))/).map((part, i) => {
      const m = part.match(/^\[([^\]]+)\]\(([^\s)]+)\)$/)
      return m ? (
        <A key={i} href={m[2]!}>
          {tie(m[1]!)}
        </A>
      ) : (
        <React.Fragment key={i}>{tie(part)}</React.Fragment>
      )
    })}
  </>
)

/** Paragraphs; neighbouring lines that start with "- " become one list. */
export const Prose = ({ body }: { body: string[] }) => {
  const out: React.ReactNode[] = []
  let list: string[] = []
  const flush = () => {
    if (list.length)
      out.push(
        <ul key={`l${out.length}`}>
          {list.map((t) => (
            <li key={t}>
              <Rich text={t} />
            </li>
          ))}
        </ul>,
      )
    list = []
  }
  for (const line of body) {
    if (line.startsWith('- ')) list.push(line.slice(2))
    else {
      flush()
      out.push(
        <p key={`p${out.length}`}>
          <Rich text={line} />
        </p>,
      )
    }
  }
  flush()
  return <div className="prose">{out}</div>
}

const kind = (href: string) => {
  const ext = href.match(/\.([a-z]{3,4})$/i)?.[1]?.toLowerCase()
  if (!ext || !isExternal(href)) return 'Pagină'
  if (ext.startsWith('doc')) return 'Word'
  if (ext.startsWith('xl')) return 'Excel'
  if (/jpe?g|png/.test(ext)) return 'Imagine'
  return ext === 'pdf' ? 'PDF' : 'Pagină'
}

export const DocList = ({ docs }: { docs: Doc[] }) => (
  <ul className="docs">
    {docs.map((d) => (
      <li key={d.href + d.label}>
        <span className="docs__kind">{kind(d.href)}</span>
        <span className="docs__name">
          <A href={d.href}>{tie(d.label)}</A>
          {d.size && <span className="docs__size"> ({d.size})</span>}
        </span>
        {d.date && <time dateTime={d.date}>{formatDate(d.date).replace(/ /g, ' ')}</time>}
      </li>
    ))}
  </ul>
)

export const Missing = ({ text }: { text: string }) => (
  <p className="missing">
    <strong>De completat:</strong> {tie(text)}.
  </p>
)

export const Section = ({ id, heading, children }: { id?: string; heading?: string; children: React.ReactNode }) => (
  <section id={id} className="block">
    {heading && <h2>{tie(heading)}</h2>}
    {children}
  </section>
)

/** Wide tables scroll inside their own box on phones; the cells carry their column name for the stacked layout. */
export const Table = ({ head, rows, numeric = [], caption }: { head: string[]; rows: React.ReactNode[][]; numeric?: number[]; caption?: string }) => (
  <table className="table">
    {caption && <caption className="hidden">{caption}</caption>}
    <thead>
      <tr>
        {head.map((h, i) => (
          <th key={h} scope="col" className={numeric.includes(i) ? 'num' : undefined}>
            {h}
          </th>
        ))}
      </tr>
    </thead>
    <tbody>
      {rows.map((r, i) => (
        <tr key={i}>
          {r.map((c, j) => (
            <td key={j} data-label={head[j]} className={numeric.includes(j) ? 'num' : undefined}>
              <span>{typeof c === 'string' ? <Rich text={c} /> : c}</span>
            </td>
          ))}
        </tr>
      ))}
    </tbody>
  </table>
)
