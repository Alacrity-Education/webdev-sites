import { Ext, PageHead, Photo } from '@/components/Parts'
import { getLocations } from '@/site/data'
import { OFFICIAL, pageMeta } from '@/site/meta'

export const generateMetadata = () => pageMeta('galerie-foto')

const ALBUMS: [number, string][] = [
  [10, 'Muzeul Satului: ceramică'],
  [11, 'Muzeul Satului: port popular'],
  [21, 'Expoziția de covoare din Oltenia'],
  [23, 'Expoziția de arheologie'],
  [20, 'In memoriam Constantin Ceraceanu'],
  [12, 'Figuri de ceară: personalități'],
  [16, 'Figuri de ceară, 2006'],
  [30, 'Expoziția ASTRA 160'],
]

export default async function Galleries() {
  const locations = (await getLocations()).filter((l) => l.gallery.length)
  return (
    <>
      <PageHead title="Galerie foto" lead="Fotografii din muzee, case memoriale și cule." />
      <div className="wrap">
        <section className="section">
          <h2>Pe muzee</h2>
          <div className="cards">
            {locations.map((l) => (
              <a key={l.slug} className="card" href={`/muzee/${l.slug}#galerie`}>
                <span className="card-photo"><Photo img={{ ...l.gallery[0]!, alt: '' }} /></span>
                <span className="card-title">{l.name}</span>
                <span className="card-place">{l.gallery.length} {l.gallery.length === 1 ? 'fotografie' : 'fotografii'}</span>
              </a>
            ))}
          </div>
        </section>
        <section className="section">
          <h2>Expoziții și albume tematice</h2>
          <p>Aceste albume se deschid pe site-ul oficial al muzeului.</p>
          <ul className="docs">
            {ALBUMS.map(([g, label]) => <li key={g}><Ext href={`${OFFICIAL}/index.php?f=foto&g=${g}`}>{label}</Ext></li>)}
          </ul>
        </section>
      </div>
    </>
  )
}
