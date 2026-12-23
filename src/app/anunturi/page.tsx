import type { Metadata } from 'next'

import { Facebook, PageHead } from '@/components/Bits'

export const metadata: Metadata = {
  title: 'Anunțuri',
  description: 'Wi-Fi gratuit în microbuzele Mc Daniels, noutăți pe Facebook și proiectul „Grant capital de lucru”.',
}

export default function News() {
  return (
    <>
      <PageHead title="Anunțuri" lead={<>Cele mai noi informații apar pe <Facebook />.</>} />
      <div className="wrap section news">
        <section className="flow">
          <h2>Wi-Fi gratuit în microbuze</h2>
          <p>Microbuzele Mc Daniels au Wi-Fi gratuit.</p>
        </section>
        <section className="flow">
          <h2>Proiect „Grant capital de lucru”</h2>
          <p>Comunicat de presă din <time dateTime="2021-08-01">1 august 2021</time></p>
          <p>MC DANIELS S.R.L. a anunțat lansarea proiectului cu titlul „Grant capital de lucru”, nr. RUE M2-11635, înscris în măsura „Granturi pentru capital de lucru”, instituită prin OUG nr. 130/2020.</p>
          <dl className="facts">
            <div><dt>Perioada</dt><dd>27 iulie 2021 – 27 iulie 2022, maximum 12 luni de la semnarea contractului de finanțare</dd></div>
            <div><dt>Obiectiv</dt><dd>Sprijinirea MC DANIELS S.R.L.</dd></div>
            <div><dt>Rezultate anunțate</dt><dd>Menținerea activității pe o perioadă de minimum 6 luni; menținerea sau suplimentarea numărului de locuri de muncă față de data depunerii cererii, pe o perioadă de minimum 6 luni</dd></div>
            <div><dt>Valoare totală</dt><dd>487.286,7975 lei</dd></div>
            <div><dt>Grant</dt><dd>423.727,65 lei</dd></div>
            <div><dt>Cofinanțare</dt><dd>63.559,1475 lei</dd></div>
          </dl>
          <p>Proiect cofinanțat din Fondul European de Dezvoltare Regională prin Programul Operațional Competitivitate 2014–2020.</p>
        </section>
      </div>
    </>
  )
}
