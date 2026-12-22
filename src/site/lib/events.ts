import type { EventDoc } from '../content'
import type { Now } from './dates'

export type Card = Pick<
  EventDoc,
  | 'slug'
  | 'title'
  | 'festival'
  | 'start'
  | 'end'
  | 'time'
  | 'last'
  | 'place'
  | 'intro'
  | 'program'
  | 'pic'
>
/** Only what the cards need, so that whole articles are not sent to the browser. */
export const toCard = ({
  slug,
  title,
  festival,
  start,
  end,
  time,
  last,
  place,
  intro,
  program,
  pic,
}: EventDoc): Card => ({
  slug,
  title,
  festival,
  start,
  end,
  time,
  last,
  place,
  intro,
  program,
  pic,
})

/** Over once its last day has passed, or three hours after its last item starts that day. */
export const over = (e: { end: string; time?: string; last?: string }, now: Now) => {
  if (e.end !== now.ymd) return e.end < now.ymd
  const t = e.last ?? e.time
  if (!t) return false
  const [h, m] = t.split(':').map(Number)
  return now.minutes > h! * 60 + m! + 180
}
export const eventHref = (e: Pick<EventDoc, 'festival' | 'slug'>) =>
  e.festival ? `/festivaluri/${e.festival}` : `/evenimente/${e.slug}`
export const hour = (t: string) => t.replace(':', '.').replace(/^0/, '')
