import { notFound } from 'next/navigation'

import { getPage } from '@/data'
import type { Lang } from '@/lib/i18n'
import { Blocks } from './Blocks'

export const PageView = ({ lang, slug }: { lang: Lang; slug: string }) => {
  const page = getPage(lang, slug)
  if (!page) notFound()
  return <Blocks blocks={page.layout} lang={lang} />
}
