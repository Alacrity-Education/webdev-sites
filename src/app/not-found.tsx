import type { Metadata } from 'next'
import { PageHead } from '@/components/RenderPage'

export const metadata: Metadata = { title: 'Page not found | Cerurim', description: 'There is no page at this address.' }

export default function NotFound() {
  return (
    <div className="lost">
      <PageHead
        hero={{
          title: 'Page not found',
          lead: 'There is no page at this address. Use the menu or one of the pages below.',
          actions: [
            { label: 'See the rims', href: '/rims' },
            { label: 'Contact', href: '/contact' },
          ],
        }}
      />
    </div>
  )
}
