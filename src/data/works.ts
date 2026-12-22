/** The works in content/works.json, in the order of the company's own list. */
import works from '../../content/works.json'

export type Work = { name: string; text: string; kinds: string[] }
export const WORKS = works as Work[]
