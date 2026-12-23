import { notFound } from 'next/navigation'

import { findRoute } from '@/data'
import type { Lang } from '@/lib/i18n'
import { Blocks } from './Blocks'
import { CategoryView } from './CategoryView'

export const PageView = ({ lang, href }: { lang: Lang; href: string }) => {
  const route = findRoute(lang, href)
  if (!route) notFound()
  return route.page ? <Blocks blocks={route.page.layout} lang={lang} /> : <CategoryView category={route.category} lang={lang} />
}
