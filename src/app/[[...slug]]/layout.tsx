import React from 'react'
import { Shell } from '@/components/Shell'
import { getPage, langOf } from '@/data/site'
import { baseMetadata } from '@/utilities/siteMetadata'

/** One root layout for all languages: the first part of the address gives <html lang>. */
export default async function RootLayout({ children, params }: { children: React.ReactNode; params: Promise<{ slug?: string[] }> }) {
  const slug = (await params).slug ?? []
  const page = await getPage(slug.join('/'))
  return (
    <Shell lang={langOf(slug)} pageKey={page?.key ?? 'home'}>
      {children}
    </Shell>
  )
}

export const metadata = baseMetadata
