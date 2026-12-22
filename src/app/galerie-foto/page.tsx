import type { Metadata } from 'next'

import { OFFICIAL } from '@content/company'
import { gallery } from '@content/photos'
import { Head, Picture } from '@/components/Bits'

export const metadata: Metadata = {
  title: 'Galerie foto',
  description: 'Fotografii cu autobuzele, autocarele, taxiurile, camioanele și clădirile Ali Trans Com din Călărași.',
}

export default function Page() {
  const shown = gallery.reduce((n, g) => n + g.items.length, 0)
  return (
    <>
      <Head
        title="Galerie foto"
        lead={<>{shown} de fotografii alese din cele 139 ale companiei. <a href={`${OFFICIAL}galerie_foto.html`}>Vezi toată galeria pe site-ul oficial</a></>}
      />
      <div className="wrap section-tail">
        {gallery.map((g) => (
          <section key={g.id} id={g.id} className="gallery">
            <h2>{g.title}</h2>
            <div className="shots">{g.items.map((p) => <Picture key={p.url} photo={p} />)}</div>
          </section>
        ))}
      </div>
    </>
  )
}
