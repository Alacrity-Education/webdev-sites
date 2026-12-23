import type { Metadata } from 'next'

import { FACEBOOK_PHOTOS, official } from '@content/company'
import { gallery } from '@content/photos'
import { PageHead, Picture, Source } from '@/components/Bits'

export const metadata: Metadata = { title: 'Galerie foto', description: 'Fotografii din excursiile Viltrans: grupuri, popasuri la munte și microbuzele firmei din Râmnicu Vâlcea.' }

export default function Page() {
  return (
    <>
      <PageHead title="Galerie foto" lead={<>Câteva fotografii din excursiile noastre. Pe <a href={FACEBOOK_PHOTOS}>pagina de Facebook</a> găsești mai multe.</>} />
      <div className="wrap section">
        <ul className="gallery">{gallery.map((p, i) => <li key={p.id}><Picture photo={p} eager={i < 2} /></li>)}</ul>
        <p className="buttons"><a className="btn" href="/excursii">Vezi excursiile</a> <a className="btn btn-line" href="/inchirieri">Fotografii cu microbuzele</a></p>
        <Source page={official.gallery} />
      </div>
    </>
  )
}
