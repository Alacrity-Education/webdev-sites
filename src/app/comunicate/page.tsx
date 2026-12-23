import type { Metadata } from 'next'

import { PRESS_END, PRESS_START } from '@content/company'
import { PageHead } from '@/components/Bits'

export const metadata: Metadata = { title: 'Comunicate de presă', description: 'Comunicatele SC EXCLUSIV LV SRL despre proiectul „Grant – Capital de lucru”, cofinanțat din Fondul European de Dezvoltare Regională.' }

export default function Page() {
  return (
    <>
      <PageHead title="Comunicate de presă" lead="Proiectul „Grant – Capital de lucru” al SC EXCLUSIV LV SRL, cofinanțat din Fondul European de Dezvoltare Regională prin Programul Operațional Competitivitate 2014–2020." />
      <div className="wrap section two">
        <section>
          <h2>10 februarie 2021</h2>
          <p>Comunicatul PDF anunță încheierea proiectului nr. <span className="nowrap">RUE M2-1629</span> din 16 decembrie 2020, din măsura „Granturi pentru capital de lucru” (OUG 130/2020).</p>
          <p><a href={PRESS_END}>Comunicatul din 10 februarie 2021 (PDF, pe site-ul oficial)</a></p>
        </section>
        <section>
          <h2>22 decembrie 2020</h2>
          <p>Comunicatul anunță începerea proiectului. Contractul de finanțare a fost semnat cu Agenția pentru IMM, Atragere de Investiții și Promovarea Exportului Cluj-Napoca.</p>
          <p><a href={PRESS_START}>Comunicatul din 22 decembrie 2020 (pe site-ul oficial)</a></p>
        </section>
      </div>
      <section className="tint">
        <div className="wrap section">
          <h2>Proiectul pe scurt</h2>
          <dl className="facts">
            <div><dt>Contract</dt><dd>M2-1629 din 16 decembrie 2020</dd></div>
            <div><dt>Obiectiv</dt><dd>Sprijin pentru IMM-uri în criza economică generată de pandemia COVID-19</dd></div>
            <div><dt>Rezultate așteptate</dt><dd>Menținerea sau suplimentarea locurilor de muncă și menținerea activității pe cel puțin 6 luni</dd></div>
            <div><dt>Grant</dt><dd>725.925 lei</dd></div>
            <div><dt>Cofinanțare</dt><dd>108.888,75 lei</dd></div>
            <div><dt>Valoare totală</dt><dd>834.813,75 lei</dd></div>
            <div><dt>Perioada din contract</dt><dd>16 decembrie 2020 – 16 decembrie 2021</dd></div>
            <div><dt>Axa prioritară 3</dt><dd>Sprijinirea IMM-urilor ca reacție la pandemia COVID-19, prioritatea de investiții 3d</dd></div>
          </dl>
        </div>
      </section>
    </>
  )
}
