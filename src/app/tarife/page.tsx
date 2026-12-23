import type { Metadata } from 'next'

import { Head, Source, Tel } from '@/components/Bits'
import { Prices } from '@/components/Prices'

export const metadata: Metadata = {
  title: 'Tarife',
  description: 'Tarife de curierat Transilvania Post, fără TVA: plicuri, colete, ramburs, retur de documente, asigurare, și calculul greutății volumetrice.',
}

export default function Page() {
  return (
    <>
      <Head title="Tarife" lead="Toate prețurile sunt fără TVA." />
      <section className="wrap section two">
        <Prices />
        <div className="prose">
          <p>Pagina oficială nu arată de când sunt valabile tarifele. Confirmați prețul la <Tel /> înainte de a trimite.</p>
          <p>Pentru clienții cu contract, indexul de combustibil este afișat în contul de client.</p>
          <p>Coletele mai lungi de 2 m se tarifează suplimentar cu 15 kg pentru fiecare metru liniar.</p>
          <p>
            Condițiile generale din 2024 limitează coletele la <span className="nowrap">50 × 70 × 120 cm</span> și{' '}
            <span className="nowrap">31,5 kg</span>. Pentru orice depășește aceste limite, sunați înainte.
          </p>
          <Source page="pagini/tarife.html" />
        </div>
      </section>
      <section className="tint">
        <div className="wrap section two">
          <div className="prose">
            <h2>Care greutate contează</h2>
            <p>Tariful se calculează la cea mai mare dintre greutatea reală și cea volumetrică.</p>
            <p className="formula">lungime × lățime × înălțime{' '}<span className="nowrap">: 6000</span></p>
          </div>
          <div className="prose">
            <h3>Exemplu calculat de noi</h3>
            <p>Un colet de <span className="nowrap">40 × 30 × 30 cm</span> cântărește 4 kg.</p>
            <dl className="lines">
              <div><dt>Volumetric</dt><dd>36.000 : 6000 = 6 kg</dd></div>
              <div><dt>Contează</dt><dd>6 kg, pentru că 6 este mai mult decât 4</dd></div>
              <div><dt>Tarif</dt><dd>29 + 5 × 2 = <strong>39 RON</strong>, fără TVA</dd></div>
            </dl>
            <p className="source">Dimensiunile sunt luate în centimetri. Exemplul nu cuprinde km adiționali, ramburs, asigurare sau indexul de combustibil.</p>
          </div>
        </div>
      </section>
    </>
  )
}
