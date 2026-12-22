import type { Metadata } from 'next'

import { official } from '@content/company'
import { destinations, nearby } from '@content/stations'
import { PageHead, Places, Source, TimesGap } from '@/components/Bits'
import { Finder } from '@/components/Finder'

export const metadata: Metadata = {
  title: 'Trasee',
  description: 'Cele șase trasee publicate de Obadă Trans, căutare după localitate, autogările de plecare și destinațiile din Horezu și Râmnicu Vâlcea.',
}

export default function Page() {
  return (
    <>
      <PageHead title="Trasee" lead="Șase trasee publicate, fiecare în ambele sensuri. Căutați după localitatea de plecare sau de sosire." />
      <div className="under-head"><Finder>
        <TimesGap />
        <div className="after"><Source url={official.routes} /></div>
      </Finder></div>
      <section className="band" id="plecari">
        <div className="wrap section">
          <h2>De unde plecați</h2>
          <Places />
          <p className="places-note">La București, plecările sunt trecute din Autogara Militari. La Pitești, traseul spre București oprește la Autogara Nord, iar traseul spre Brașov la Autogara Sud-Astra Tours.</p>
        </div>
      </section>
      <section className="wrap section">
        <h2>Destinații din cele două autogări</h2>
        <p className="intro">Lista companiei cuprinde și destinații fără traseu publicat. Pentru ele, sunați.</p>
        <div className="two lists">
          <div>
            <h3>Din Horezu</h3>
            <p>{destinations.Horezu!.join(', ')}.</p>
            <p>Localități din jurul orașului: {nearby.join(', ')}.</p>
          </div>
          <div>
            <h3>Din Râmnicu Vâlcea</h3>
            <p>{destinations['Râmnicu Vâlcea']!.join(', ')}.</p>
          </div>
        </div>
        <Source url={official.service} />
      </section>
    </>
  )
}
