import React from 'react'
import { Frame } from '@/components/Frame'
import { baseMetadata } from '@/utilities/siteMetadata'
import '../globals.css'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <Frame lang="en">{children}</Frame>
}

export const metadata = baseMetadata
