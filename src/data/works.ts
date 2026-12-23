/** The company's own list of major works (content/globals/works.json). */
import { getGlobal } from './site'

export type Work = {
  no: number
  /** Kind of work, as in the list. */
  work: string
  wells: string
  client: string
  place: string
  type: string
  depth: string
  period: string
  /** Set for drilling works: they are drawn on the depth chart, down to `depth` metres. */
  chart?: { name: string; place: string; year: string; depth: number; value: string }
}

export const getWorks = async () => (await getGlobal<{ works: Work[] }>('works')).works
