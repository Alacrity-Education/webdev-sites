import type { Metadata } from 'next'
import { Buttons } from '@/components/Md'
import { PageHead } from '@/components/PageHead'
import { SITE_NAME } from '@/utilities/siteMetadata'

export const metadata: Metadata = {
  title: `Page not found | ${SITE_NAME}`,
  description: 'This address does not exist or has changed.',
}

export default function NotFound() {
  return (
    <>
      <PageHead lead="This address does not exist or has changed." title="Page not found" />
      <div className="wrap last">
        <Buttons
          actions={[
            { label: 'See the projects', href: '/projects' },
            { label: 'Contact', href: '/contact' },
          ]}
        />
      </div>
    </>
  )
}
