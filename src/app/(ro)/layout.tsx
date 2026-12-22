import type { ReactNode } from 'react'

import { Shell, shellMetadata, shellViewport } from '@/components/Shell'

export const metadata = shellMetadata
export const viewport = shellViewport

export default function Layout({ children }: { children: ReactNode }) {
  return <Shell lang="ro">{children}</Shell>
}
