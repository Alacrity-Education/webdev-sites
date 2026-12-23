import type { Metadata } from 'next'

import { MAP, MOBILE, STREET, TOWN } from '@content/company'
import { yard } from '@content/photos'
import { Head, Picture, Tel } from '@/components/Bits'

export const metadata: Metadata = {
  title: 'Localizare',
  description: 'GRIGMAN Spedition se află în comuna Arbore, în nordul județului Suceava, la 14 km sud de Rădăuți și la 40 km de Suceava.',
}

export default function Page() {
  return (
    <>
      <Head title="Localizare"><p>Comuna Arbore, în partea de nord a județului Suceava.</p></Head>
      <div className="wrap section two">
        <div>
          <ol className="road" aria-label="Distanțe până la Arbore">
            <li><b>Rădăuți</b></li>
            <li className="road-km">14 km spre sud</li>
            <li className="road-here"><b>Arbore, nr. 1049</b><span>GRIGMAN Spedition</span></li>
            <li className="road-km">40 km</li>
            <li><b>Suceava</b></li>
          </ol>
          <div className="prose after">
            <p><strong>{STREET}</strong><br />{TOWN}</p>
            <p className="buttons"><a className="btn" href={MAP}>Comuna Arbore pe hartă</a></p>
          </div>
        </div>
        <div className="prose">
          <Picture photo={yard} sizes="(max-width: 860px) 100vw, 580px" />
          <p>De la șosea se văd cele trei steaguri GRIGMAN și camioanele parcate.</p>
          <p>Sunați înainte să veniți: <Tel n={MOBILE} /></p>
        </div>
      </div>
    </>
  )
}
