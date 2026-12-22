import type { Metadata } from 'next'

import { photos } from '@content/photos'
import { PageHead, Picture } from '@/components/Bits'

export const metadata: Metadata = { title: 'Despre noi', description: 'SC ROMDANTRANS SRL, companie de transport de persoane din Bârlad, înființată în 2001.' }

export default function Page() {
  return (
    <>
      <PageHead title="Despre noi" lead="SC ROMDANTRANS SRL este o companie specializată în transportul de persoane, înființată în anul 2001." />
      <div className="wrap section hire">
        <Picture photo={photos.p6} sizes="(max-width: 900px) 100vw, 600px" />
        <div className="prose">
          <p>Firma realizează transport de persoane pe plan intern, atât cu microbuze, cât și cu autocare.</p>
          <p>Transportul de persoane este o activitate cu un înalt grad de responsabilitate față de viața și sănătatea celor transportați. De aceea societatea verifică permanent starea tehnică a mașinilor și gradul de oboseală al șoferilor.</p>
          <p>Societatea vine în întâmpinarea organizațiilor de elevi și studenți, a caselor de pensii și a pensionarilor: <a href="/inchirieri-autocare#grupuri">grupurile organizate</a> primesc o reducere a tarifelor de transport.</p>
          <p className="buttons"><a className="btn" href="/curse">Orarul curselor</a> <a className="btn btn-line" href="/flota">Flota</a></p>
        </div>
      </div>
    </>
  )
}
