import { data } from '@/data'
import type { Course, EventDoc, Nav, PageDoc, SchoolYear, Team } from './types'

/** src/data is typed for the original CMS collections; these are this site's own. */
const all = async <T>(collection: string, sort: string): Promise<T[]> => {
  const res = await data.find({ collection, sort, limit: 0, pagination: false } as never)
  return res.docs as unknown as T[]
}
const global = <T>(slug: string) => data.findGlobal({ slug } as never) as unknown as Promise<T>

export const getCourses = () => all<Course>('courses', 'order')
export const getEvents = () => all<EventDoc>('events', 'id')
export const getPages = () => all<PageDoc>('pages', 'slug')
export const getNav = () => global<Nav>('header')
export const getSchoolYear = () => global<SchoolYear>('school-year')
export const getTeam = () => global<Team>('team')
