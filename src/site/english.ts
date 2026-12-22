import type { Show } from './content'
import type { CardShow } from './ShowCard'

/** Shows that have a page in English, with the English title. */
export const inEnglish = (shows: Show[]) => shows.filter((s) => s.en)
export const card = (s: Show): CardShow => ({ ...s, title: s.en!.title })
/** The director line of the Romanian credits. */
export const director = (s: Show) =>
  s.credits.find(([role]) => /^(regi|regie|direcția|dramatizare și regie|dramatizarea, versuri și regia|scenariu, versuri și regie|scenariul, regia|scenariul și direcția)/i.test(role))?.[1].replaceAll(' și ', ' and ')
