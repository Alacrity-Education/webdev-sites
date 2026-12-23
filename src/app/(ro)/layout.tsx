import type { ReactNode } from 'react'

import { Html, layoutMeta, viewport } from '@/components/Html'

import '../site-menu.css'
import '../globals.css'

export const metadata = layoutMeta('ro')
export { viewport }

export default function Layout({ children }: { children: ReactNode }) {
  return <Html l="ro">{children}</Html>
}
