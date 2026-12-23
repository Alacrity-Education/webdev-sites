import type { Metadata } from 'next'

import { Head } from '@/components/Bits'

export const metadata: Metadata = {
  title: 'Compania: istoric, parteneri, mediu și calitate',
  description: 'Istoria firmei Labirint Com din Frătăuții Vechi din 1992, partenerii de transport și politica de calitate și mediu.',
}

const history = [
  ['1992', 'Se înființează firma, la Frătăuții Vechi. Vinde cu amănuntul produse alimentare și nealimentare.'],
  ['1998', 'Cumpărăm primele autovehicule și începem transportul de marfă, intern și extern.'],
  ['1999', 'Cumpărăm utilaje pentru construcții.'],
  ['2000', 'Cumpărăm spațiile în care va funcționa service-ul.'],
  ['2001', 'Parcul auto ajunge la 17 mașini. Construim halele de lucru cu bani și forță de muncă proprii și deschidem service-ul.'],
  ['2002', 'Începe construcția halei de vopsitorie. Cumpărăm cuptorul de vopsit și echipamentele lui.'],
  ['2006', 'La sfârșitul anului avem 28 de autocamioane.'],
  ['2007', 'Începem exploatarea agregatelor minerale din albia râului Suceava și cumpărăm o stație de sortare.'],
  ['2008', 'Cumpărăm o stație de preparare a betonului.'],
]
// Names as the company writes them.
const partners = ['Fercam Italia', 'Rhenus Logistic', 'Panalpina Romania', 'Galassini Romania', 'Tirolia Spedition', 'Gopettrans', 'Anthentic Logistic', 'DHL Romania', 'DSV Solution', 'Lalemant Romania', 'Kroop Logistic', 'TLO GmbH Germany', 'Ziegler France', 'Wim Bosman Romania', 'Mory LDI France']

export default function Page() {
  return (
    <>
      <Head title="Compania Labirint Com" lead="Vrem să oferim un transport în Europa cu un înalt nivel de calitate, siguranță și flexibilitate.">
        <p className="jump"><a href="#istoric">Istoric</a><a href="#parteneri">Parteneri</a><a href="#mediu-calitate">Mediu și calitate</a></p>
      </Head>
      <div className="wrap section prose">
        <p>Transportul internațional cere responsabilitate, anticipare și standarde profesionale înalte. Ne dezvoltăm în permanență rețeaua europeană, ca să putem oferi cât mai multe destinații.</p>
        <p>Cu fonduri proprii am construit un service, pentru clienți și pentru camioanele noastre.</p>
        <p><a href="/transport">Destinații și dimensiunile camioanelor</a></p>
      </div>
      <section className="tint" id="istoric">
        <div className="wrap section">
          <h2>Istoric</h2>
          <ol className="history">{history.map(([y, t]) => <li key={y}><strong>{y}</strong><p>{t}</p></li>)}</ol>
        </div>
      </section>
      <section className="wrap section" id="parteneri">
        <h2>Parteneri</h2>
        <p className="intro">O parte dintre firmele cu care am lucrat de-a lungul anilor în transporturi:</p>
        <ul className="partners">{partners.map((p) => <li key={p}>{p}</li>)}</ul>
      </section>
      <section className="tint" id="mediu-calitate">
        <div className="wrap section prose">
          <h2>Mediu și calitate</h2>
          <p>Aplicăm o politică integrată de calitate și mediu, prin care ne îmbunătățim permanent activitatea. Conducerea se angajează să asigure resursele necesare.</p>
          <ul>
            <li>respectăm cerințele legale naționale și internaționale din domeniu și cele de mediu</li>
            <li>urmărim cât de mulțumiți sunt clienții</li>
            <li>ne pregătim profesional angajații și folosim eficient resursele</li>
            <li>prevenim poluarea prin echipamente și tehnologii noi</li>
            <li>gestionăm deșeurile rezultate din activitatea noastră</li>
          </ul>
        </div>
      </section>
    </>
  )
}
