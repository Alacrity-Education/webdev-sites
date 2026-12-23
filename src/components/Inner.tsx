import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import React from 'react'
import { getCatalog, texts } from '@/data/site'
import { INNER, keyOf, slugOf } from '@/routes'
import type { CatalogKey, Lang } from '@/types'
import { pageMetadata } from '@/utilities/siteMetadata'
import { CatalogPage } from './CatalogPage'
import { ContactPage } from './ContactPage'
import { OrderPage } from './OrderPage'

type Args = { params: Promise<{ slug: string }> }

/** The inner pages of one language: src/app/(ro)/[slug] and src/app/(en)/en/[slug] use it. */
export const innerPages = (lang: Lang) => ({
  params: () => INNER.map((k) => ({ slug: slugOf(k, lang) })),
  Page: async ({ params }: Args) => {
    const key = keyOf((await params).slug, lang)
    if (!key) notFound()
    if (key === 'order') return <OrderPage lang={lang} />
    if (key === 'contact') return <ContactPage lang={lang} />
    return <CatalogPage catalog={await getCatalog(key as CatalogKey)} lang={lang} />
  },
  metadata: async ({ params }: Args): Promise<Metadata> => {
    const key = keyOf((await params).slug, lang)
    if (!key) return {}
    const { title, lead } = key === 'order' || key === 'contact' ? texts[key] : await getCatalog(key as CatalogKey)
    return pageMetadata(key, lang, title[lang], `${lead[lang]} Ramina, Reghin.`)
  },
})
