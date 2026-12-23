import type { Metadata } from 'next'
import React from 'react'
import { Call, PageHead, Photo } from '@/components/Bits'

export const metadata: Metadata = {
  title: 'Produse',
  description:
    'Tahografe analogice, modulare și digitale, piese de schimb, încălzitoare Eberspächer și Webasto, aer condiționat staționar, cititoare de carduri, GPS și stații radio CB, la MSA Motors Timișoara.',
}

type Shot = { name: string; caption: string; alt: string; width: number; height: number }
const Shots = ({ list, wide }: { list: Shot[]; wide?: boolean }) => (
  <ul className={wide ? 'shots wide' : 'shots'}>
    {list.map(({ name, caption, alt, width, height }) => (
      <li key={name}>
        <figure>
          <div className="shot">
            <Photo alt={alt} height={height} name={name} width={width} />
          </div>
          <figcaption>{caption}</figcaption>
        </figure>
      </li>
    ))}
  </ul>
)

const analog: Shot[] = [
  { name: 'tahograf-1318', caption: '1318', alt: 'Tahograf analogic rotund, cu vitezometru', width: 400, height: 418 },
  { name: 'tahograf-1324', caption: '1324', alt: 'Tahograf modular VDO cu sertarul pentru diagramă deschis', width: 400, height: 263 },
  { name: 'stoneridge-2400', caption: 'Stoneridge 2400', alt: 'Tahograf modular Stoneridge, văzut din față', width: 332, height: 152 },
]
const digital: Shot[] = [
  { name: 'efas', caption: 'EFAS', alt: 'Tahograf digital EFAS, văzut din față', width: 1000, height: 307 },
  { name: 'vdo-inteligent', caption: 'VDO', alt: 'Tahograf VDO și, într-un cerc, modulul său extern', width: 930, height: 375 },
]
const others = [
  { title: 'Încălzitoare auto', text: 'Eberspächer și Webasto' },
  { title: 'Piese de schimb pentru încălzitoare', text: 'Eberspächer și Webasto' },
  { title: 'Aer condiționat de staționare' },
  { title: 'Piese de schimb pentru climatizare' },
  { title: 'GPS tracking', text: 'Echipamente pentru urmărirea mașinilor' },
  { title: 'Stații radio CB' },
  { title: 'Accesorii pentru stații radio', text: 'Microfoane, antene și alte accesorii' },
]

export default function Products() {
  return (
    <>
      <PageHead title="Produse">
        <p>Pentru preț și disponibilitate, sunați sau scrieți-ne modelul de care aveți nevoie.</p>
      </PageHead>
      <div className="wrap products">
        <section>
          <h2>Tahografe modulare și analogice</h2>
          <Shots list={analog} />
        </section>
        <section>
          <h2>Tahografe digitale</h2>
          <Shots list={digital} wide />
        </section>
        <section className="pair">
          <div>
            <h2>Piese de schimb pentru tahografe</h2>
            <ul className="dots models">
              <li>1318</li>
              <li>1319</li>
              <li>1324</li>
              <li>EGK100</li>
              <li>Stoneridge 2400</li>
              <li>Stoneridge 8400</li>
              <li>Impulsoare</li>
            </ul>
            <Photo alt="Trei impulsoare pentru tahograf" height={188} name="impulsoare" width={300} />
          </div>
          <div>
            <h2>Cititor de carduri și tahografe</h2>
            <p>
              Tacho2Safe. Pe pagina <a href="/download">Download</a> este un film cu instrucțiuni de utilizare.
            </p>
            <Photo alt="Cititor portabil Tacho2Safe, cu ecran și patru taste" height={354} name="tacho2safe" width={531} />
          </div>
        </section>
        <section>
          <h2>Pentru cabină și flotă</h2>
          <ul className="others">
            {others.map((o) => (
              <li key={o.title}>
                <strong>{o.title}</strong>
                {o.text && <span>{o.text}</span>}
              </li>
            ))}
          </ul>
        </section>
      </div>
      <Call>Cereți o ofertă la telefon</Call>
    </>
  )
}
