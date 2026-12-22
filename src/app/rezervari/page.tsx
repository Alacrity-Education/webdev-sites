import type { Metadata } from 'next'

import { LANDLINE, MOBILE, REZBIL } from '@content/company'
import { CallButton, Gap, PageHead, Tel } from '@/components/Bits'

export const metadata: Metadata = { title: 'Rezervări', description: 'Cum rezervați un loc la cursele Romdantrans: telefonic, cu cel puțin 24 de ore înainte, sau în aplicația mobilă RezBil.' }

export default function Page() {
  return (
    <>
      <PageHead title="Rezervări" lead="Rezervările se fac cu cel puțin 24 de ore înainte." />
      <div className="wrap section two">
        <section>
          <h2>Telefonic</h2>
          <p>Sunați la dispeceratul din Bârlad:</p>
          <p><Tel n={MOBILE} className="big" /><br /><Tel n={LANDLINE} className="big" /></p>
          <p className="buttons"><CallButton /></p>
        </section>
        <section>
          <h2>În aplicația RezBil</h2>
          <p>
            Site-ul oficial indică aplicația pentru cursele{' '}
            <a href="/curse/berezeni-brasov-sibiu">Berezeni – Brașov – Sibiu</a> și{' '}
            <a href="/curse/husi-barlad-brasov">Huși – Bârlad – Brașov</a>. Aplicația permite:
          </p>
          <ul>
            <li>informarea despre trasee și orare;</li>
            <li>rezervări cu plata la îmbarcare;</li>
            <li>urmărirea autobuzului pe hartă, în timp real;</li>
            <li>calificative, sugestii și reclamații din partea călătorilor.</li>
          </ul>
          <p className="buttons">
            <a className="btn" href={REZBIL.android}>Google Play</a>
            <a className="btn" href={REZBIL.ios}>App Store</a>
            <a className="btn btn-line" href={REZBIL.site}>rezbil.ro</a>
          </p>
          <p className="small">RezBil este un serviciu separat, al firmei SyncSys. Rezervarea se face acolo, nu pe acest site. Potrivit rezbil.ro, aplicația permite și plăți online și arată prețurile pe anumite relații.</p>
        </section>
      </div>
      <div className="wrap section-tail">
        <Gap>Prețurile biletelor, anularea rezervărilor și programul telefonic nu sunt publicate pe site-ul oficial.</Gap>
      </div>
    </>
  )
}
