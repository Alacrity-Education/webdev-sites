/** Keeps "într-o", "22–23 noiembrie", "200 lei" and "nr. 11" on one line. */
export const nb = (s: string) =>
  s
    .replace(/([\p{L}\d])-(?=[\p{L}\d])/gu, '$1-⁠')
    .replace(/(\d)–(?=\d)/g, '$1⁠–⁠')
    .replace(
      /(\d) (?=(?:de|lei|ani|puncte|membri|ianuarie|februarie|martie|aprilie|mai|iunie|iulie|august|septembrie|octombrie|noiembrie|decembrie)(?!\p{L}))/gu,
      '$1 ',
    )
    .replace(/\b(0\d{3}) (\d{3}) (\d{3})\b/g, '$1\u00a0$2\u00a0$3')
    .replace(/(nr|art|str|Str|bl|sc|et|ap|alin|lit|av|Av|Tel)\. (?=[\p{L}\d])/gu, '$1. ')
