import React from 'react'
import { notFound } from 'next/navigation'
import { Site } from '@/components/Site'
import { getPage } from '@/data/site'
import { baseMetadata } from '@/utilities/siteMetadata'
import '../globals.css'

type Props = { children: React.ReactNode; params: Promise<{ slug?: string[] }> }

/** The root layout stands here, not above, because <html lang> depends on the address. */
export default async function RootLayout({ children, params }: Props) {
  const page = await getPage((await params).slug?.[0])
  if (!page) notFound()
  return <Site page={page}>{children}</Site>
}

export const metadata = baseMetadata
