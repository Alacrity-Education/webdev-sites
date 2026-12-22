import React from 'react'

import { Shell } from '../Shell'

export { shellMetadata as metadata, shellViewport as viewport } from '../Shell'

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Shell lang="ro">{children}</Shell>
}
