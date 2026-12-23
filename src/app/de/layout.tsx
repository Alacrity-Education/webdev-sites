import type { ReactNode } from 'react'

import { Document } from '@/components/Document'

export { viewport } from '@/components/Document'
export default function Layout({ children }: { children: ReactNode }) {
  return <Document l="de">{children}</Document>
}
