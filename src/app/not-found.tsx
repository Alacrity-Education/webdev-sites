import type { Metadata } from 'next'
import { Buttons, Head } from '@/components/Blocks'
import { SITE_NAME } from '@/site/config'

export const metadata: Metadata = {
  title: `Pagina nu a fost găsită | ${SITE_NAME}`,
  description: 'Adresa nu există sau a fost schimbată.',
}

export default function NotFound() {
  return (
    <Head title="Pagina nu a fost găsită" text="Adresa nu există sau a fost schimbată.">
      <Buttons
        actions={[
          { label: 'Pagina de început', href: '/' },
          { label: 'Contact', href: '/contact' },
        ]}
      />
    </Head>
  )
}
