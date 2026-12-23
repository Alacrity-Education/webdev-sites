import type { Metadata } from 'next'

import { places } from '@content/company'
import { Head, Offer } from '@/components/Bits'

export const metadata: Metadata = {
  title: 'Despre firmă',
  description: 'Apazol Trans SRL, societate cu capital privat românesc din Ploiești, înființată în 1997. Sediul, baza din Berceni și conducerea firmei.',
}

export default function About() {
  return (
    <>
      <Head title="Despre Apazol Trans" lead="Societate cu capital privat românesc, înființată în 1997, cu sediul în Ploiești." />
      <section className="wrap section two">
        <div className="prose">
          <h2>Ce facem</h2>
          <p>Activitățile noastre principale sunt transportul rutier de mărfuri, excavațiile și săpăturile, și intervențiile la rețele de apă și produse petroliere.</p>
          <p>Avem un parc auto și de utilaje și o echipă cu experiență în domeniu. Lucrăm și la construcții civile și industriale și la rețele de canalizare.</p>
          <p>Portofoliul de clienți a crescut de la începutul activității, datorită unui program de fidelizare care vine în întâmpinarea nevoilor clienților.</p>
          <p><a href="/servicii">Vedeți serviciile și utilajele</a></p>
        </div>
        <div>
          <h2>Unde ne găsiți</h2>
          <dl className="facts">
            {places.map((p) => <div key={p.name}><dt>{p.name}</dt><dd>{p.where}</dd></div>)}
          </dl>
          <p className="small">Sunați înainte de a veni la bază sau la parcare.</p>
        </div>
      </section>
      <section className="band section" id="conducere">
        <div className="wrap prose">
          <h2>Conducere</h2>
          <p>Activitatea este condusă din Ploiești de un director general și coordonată de directorul executiv. Lucrările sunt conduse de departamentul tehnic.</p>
          <p>Din grupul Apazol face parte și Apazol Services SRL, care se ocupă de <a href="/servicii#interventii">intervențiile la conducte</a>.</p>
        </div>
      </section>
      <Offer />
    </>
  )
}
