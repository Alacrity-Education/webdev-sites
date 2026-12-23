import type { Metadata } from 'next'

import { gallery } from '@content/photos'
import { Head } from '@/components/Bits'
import { Gallery } from '@/components/Gallery'

export const metadata: Metadata = {
  title: 'Galerie foto',
  description: 'Fotografii cu camioanele GRIGMAN Spedition și cu sediul din Arbore, publicate în 2012.',
}

export default function Page() {
  return (
    <>
      <Head title="Galerie foto"><p>Camioanele și sediul firmei, în fotografii publicate în 2012.</p></Head>
      <div className="wrap section"><Gallery groups={gallery} /></div>
    </>
  )
}
