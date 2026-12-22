import { Shell } from '../../shell'
import { baseMetadata } from '@/utilities/siteMetadata'

export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return <Shell lang="en">{children}</Shell>
}

export const metadata = baseMetadata
