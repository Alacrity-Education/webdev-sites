/** Keeps "nr. 13-15", "km 23" and "autostrada A1" on one line. For visible text only, never for addresses. */
export const glue = (s: string) =>
  s
    .replace(/\b(nr\.|km|Str\.|autostrada) (?=\S)/g, '$1 ')
    .replace(/(\d)-(\d)/g, '$1⁠-⁠$2')
