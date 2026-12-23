import type { ReactNode } from 'react'

import { Html, layoutMeta, viewport } from '@/components/Html'

import '../site-menu.css'
import '../globals.css'

export const metadata = layoutMeta('en')
export { viewport }

export default function Layout({ children }: { children: ReactNode }) {
  return <Html l="en">{children}</Html>
}
