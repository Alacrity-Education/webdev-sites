import { Shell } from '../shell'
import { baseMetadata, pageMetadata, SITE_TAGLINE } from '@/utilities/siteMetadata'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <Shell lang="ro">{children}</Shell>
}

export const metadata = { ...pageMetadata({ description: SITE_TAGLINE, path: '/' }), ...baseMetadata }
