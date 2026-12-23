/** Typed shortcuts over the JSON reader, for the pages of this site. */
import { cache } from 'react'
import type { MenuItem, MenuLink } from '@/Header/SiteMenu'
import type { Lang } from '@/i18n'
import type { Firm, Page } from '@/types'
import { data } from '.'

const getGlobal = async <T>(slug: string) => (await data.findGlobal({ slug })) as T
export const getFirm = cache(() => getGlobal<Firm>('firm'))
export const getNav = async (lang: Lang) => (await getGlobal<Record<Lang, { items: MenuItem[]; cta: MenuLink }>>('header'))[lang]

const getAll = cache(async () => (await data.find({ collection: 'pages', sort: 'id', limit: 0 })).docs as unknown as Page[])
export const getPages = async (lang: Lang) => (await getAll()).filter((p) => p.lang === lang)
export const getPage = async (lang: Lang, slug: string) => (await getPages(lang)).find((p) => p.slug === slug)
