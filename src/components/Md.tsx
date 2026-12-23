import React from 'react'

const TOKEN = /\[([^\]]+)\]\(([^)\s]+)\)/g

/** Keeps sizes ("22,9 × 22,9 cm") and short pairs ("într-o") on one line. */
export const joined = (s: string) =>
  s
    .replace(/ × /g, '\u00a0×\u00a0')
    .replace(/([<>]) (?=\d)/g, '$1\u00a0')
    .replace(/(\d) (?=(?:cm|mm|m|µm|µg|ml|kg|litri|°C|inch|buc|perechi|pachete|pungi|role|cutii|folii|roți|ani)(?!\p{L}))/gu, '$1\u00a0')
    .replace(/(\d)-(?=\d)/g, '$1-\u2060')

/** Text from the content files, with [link](address). */
export const Md: React.FC<{ children: string }> = ({ children }) => {
  const out: React.ReactNode[] = []
  let last = 0
  for (const m of children.matchAll(TOKEN)) {
    out.push(joined(children.slice(last, m.index)))
    out.push(
      <a href={m[2]} key={m.index}>
        {m[1]}
      </a>,
    )
    last = m.index + m[0].length
  }
  out.push(joined(children.slice(last)))
  return <>{out}</>
}
