import type { Metadata } from 'next'

import { docs, OFFICE } from '@content/company'
import { Ext, Head, Mail, Source, Tel } from '@/components/Bits'

export const metadata: Metadata = {
  title: 'Cariere',
  description: 'Transilvania Post angajează curieri în Cluj-Napoca, Timișoara și Sibiu și manipulanți în Sibiu și Cluj-Napoca.',
}

export default function Page() {
  return (
    <>
      <Head title="Cariere" lead="Fă parte din echipă! Suntem în continuă dezvoltare și angajăm personal." />
      <section className="wrap section two">
        <div>
          <ul className="grid grid-2">
            <li><h2>Curieri</h2><p>Cluj-Napoca, Timișoara, Sibiu</p></li>
            <li><h2>Manipulanți</h2><p>Sibiu, Cluj-Napoca</p></li>
          </ul>
        </div>
        <div className="prose">
          <p>Experiența în domeniu este un avantaj. Cerem seriozitate, responsabilitate și cazier curat.</p>
          <p>Trimiteți CV-ul la <Mail to={OFFICE} />.</p>
          <p>Anunțul nu este datat. Întrebați la <Tel /> dacă posturile mai sunt libere.</p>
          <p><Ext href={docs.recruit}>Notă de informare recrutare (PDF)</Ext></p>
          <Source page="pagini/cariere.html" />
        </div>
      </section>
    </>
  )
}
