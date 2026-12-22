/** Word joiners keep 2006–2013, IMC-ul, star-party-uri and într-o on one line; dates keep their day and month together. */
export const fmt = (t: string) =>
  t
    .replace(/(\d)–(?=\d)/g, '$1⁠–⁠')
    .replace(/(?<!\p{L})a (\d+)-(?=a(?!\p{L}))/gu, 'a $1⁠-⁠') // a 33-a
    .replace(/(\p{L})-(?=\p{L}{1,3}(?!\p{L}))/gu, '$1⁠-⁠')
    .replace(/((?:^|[^\p{L}])(?:într|dintr|printr|s|l|i|ne|v))-(?=\p{L})/giu, '$1⁠-⁠')
    .replace(
      /(\d) (?=(?:ianuarie|februarie|martie|aprilie|mai|iunie|iulie|august|septembrie|octombrie|noiembrie|decembrie|lei|euro|km|m)(?!\p{L}))/gu,
      '$1 ',
    )
