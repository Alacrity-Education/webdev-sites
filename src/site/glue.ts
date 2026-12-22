/** Keeps "într-o" and "Cluj-Napoca" on one line, without touching addresses inside tags. */
export const glue = (html: string) =>
  html.split(/(<[^>]+>)/).map((t) => (t.startsWith('<') ? t : t.replace(/(\p{L})-(?=\p{L})/gu, '$1-\u2060'))).join('')
