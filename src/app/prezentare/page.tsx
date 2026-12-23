import type { Metadata } from 'next'

import { ADDRESS, COACH, PRESS_START } from '@content/company'
import { PageHead } from '@/components/Bits'

export const metadata: Metadata = { title: 'Prezentare', description: 'Exclusiv LV, companie de transport de persoane din Satu Mare, înființată în 1998: ce face, ce transportă și datele firmei.' }

export default function Page() {
  return (
    <>
      <PageHead title="Prezentare" lead="Exclusiv LV s-a înființat în anul 1998. Activitatea principală este transportul turistic de persoane, intern și extern, prin închirierea de autocare și microbuze." />
      <div className="wrap section two about">
        <div>
          <h2>Ce facem</h2>
          <ul>
            <li>închirieri pentru tur de oraș și vizitarea obiectivelor turistice</li>
            <li>transportul angajaților la și de la locul de muncă, pe bază de contract</li>
            <li>tururi ale României în scop turistic sau profesional, participarea la conferințe, simpozioane și evenimente mondene</li>
            <li>tururi ale Europei</li>
            <li>curse regulate județene</li>
          </ul>
          <p className="buttons"><a className="btn" href="/servicii">Servicii și mașini</a> <a className="btn btn-line" href="/program-transport">Program transport</a></p>
        </div>
        <figure>
          <img src={COACH.url} width={COACH.width} height={COACH.height} alt={COACH.alt} />
          <figcaption>Autocar din parcul auto. Fotografia poartă data de 2 ianuarie 2009.</figcaption>
        </figure>
      </div>
      <section className="tint">
        <div className="wrap section">
          <h2>Datele firmei</h2>
          <dl className="facts">
            <div><dt>Denumire</dt><dd>SC EXCLUSIV LV SRL</dd></div>
            <div><dt>Adresă</dt><dd>{ADDRESS.replace('nr. ', 'nr. ')}</dd></div>
            <div><dt>Registrul Comerțului</dt><dd>J30/263/1998</dd></div>
            <div><dt>CUI</dt><dd>10580150</dd></div>
          </dl>
          <p className="small">Numerele de înregistrare sunt din <a href={PRESS_START}>comunicatul din 22 decembrie 2020</a>. Compania publică două <a href="/comunicate">comunicate de presă</a> despre un grant pentru capital de lucru.</p>
        </div>
      </section>
    </>
  )
}
