import React from 'react'
import { Footer } from '@/Footer/Component'
import { Header } from '@/Header/Component'
import { Shell, shellMetadata } from '../Shell'

export const metadata = shellMetadata

export default function RomanianLayout({ children }: { children: React.ReactNode }) {
  return (
    <Shell footer={<Footer />} header={<Header />} lang="ro">
      {children}
    </Shell>
  )
}
