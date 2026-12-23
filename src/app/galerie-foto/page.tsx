import type { Metadata } from 'next'

import { albums } from '@content/photos'
import { PageHead, Picture } from '@/components/Bits'

export const metadata: Metadata = {
  title: 'Galerie foto',
  description: 'Fotografii cu mașinile Kargo Express, din 2005 până în 2011: autoutilitare, camioane, microbuze, autocare și autoturisme.',
}
const id = (year: string) => `a${year.slice(0, 4)}`

export default function Gallery() {
  return (
    <>
      <PageHead title="Galerie foto" lead="Timpul trece, fotografiile rămân." />
      <div className="wrap section">
        <nav className="jump" aria-label="Albume">{albums.map((a) => <a key={a.year} href={`#${id(a.year)}`}>{a.year}</a>)}</nav>
        {albums.map((a, i) => (
          <section key={a.year} id={id(a.year)} className="album">
            <h2>{a.year}</h2>
            <div className="grid">{a.photos.map((p, j) => <Picture key={p.url} photo={p} eager={i === 0 && j < 3} />)}</div>
          </section>
        ))}
      </div>
    </>
  )
}
