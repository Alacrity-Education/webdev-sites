import type { Metadata } from 'next'

import { CLUB, CLUB_EMAIL, MOBILE } from '@content/company'
import { photos } from '@content/photos'
import { Ext, Head, Mail, Picture, Source, Tel } from '@/components/Bits'

export const metadata: Metadata = {
  title: 'Despre noi și echipa Delmadi',
  description: 'Clubul Sportiv Delmadi din Piatra Neamț, înființat în noiembrie 2012: cine sunt antrenorii, ce își propune clubul și formularul 230.',
}

export default function Page() {
  return (
    <>
      <Head title="Despre noi" lead="Clubul Sportiv Delmadi s-a înființat în noiembrie 2012, ca să sprijine copiii și tinerii din județul Neamț care fac înot." />
      <section className="wrap section two">
        <div className="prose">
          <h2>Clubul</h2>
          <p>
            Inițiativa a fost a lui Adrian Zaharia, a Marinelei Zaharia și a lui Ciprian Timofte. Prof. antrenor Sanda Ștefănescu, de la Clubul
            Sportiv Municipal Bacău, este membru de onoare.
          </p>
          <p>Din 2014, clubul este afiliat la Federația Română de Natație și poate înscrie sportivi în competiții naționale și internaționale.</p>
        </div>
        <div className="prose">
          <h2>Ce ne dorim</h2>
          <ul>
            <li>un club la Piatra Neamț care să susțină copiii și tinerii sportivi</li>
            <li>participarea la competiții locale, naționale și internaționale</li>
            <li>concursuri și cupe care aduc copiii și adulții spre sport</li>
            <li>promovarea sportului, indiferent de vârstă</li>
          </ul>
        </div>
        <div className="wide"><Source page="index-1.html" /></div>
      </section>

      <section className="band" id="echipa">
        <div className="wrap section">
          <h2>Echipa Delmadi</h2>
          <div className="team">
            <div className="person"><Picture photo={photos.adrian} /><div><h3>Adrian Zaharia</h3><p>Profesor, antrenor maestru</p><p><Ext to="zaharia-adrian.html">Diplome</Ext></p></div></div>
            <div className="person"><div><h3>Marinela Zaharia</h3><p>Instructor acvatic și aquagym</p><p><Ext to="zaharia-marinela.html">Diplome</Ext></p></div></div>
          </div>
          <Source page="echipa.html" />
        </div>
      </section>

      <section className="wrap section two">
        <div className="prose" id="formular-230">
          <h2>Formular 230</h2>
          <p>Puteți direcționa până la 3,5% din impozitul anual către club. Formularul se găsește și la recepție.</p>
          <dl className="lines">
            <div><dt>Beneficiar</dt><dd>{CLUB}</dd></div>
            <div><dt>CUI</dt><dd>30881573</dd></div>
            <div><dt>Cont în lei</dt><dd className="iban">RO57 BTRL RONC RT03 9217 0601</dd></div>
          </dl>
          <p><Ext to="230-2026.png">Formularul completat cu datele clubului</Ext></p>
          <p className="note">
            Formularul publicat este pentru veniturile din 2025 și are bifată opțiunea pentru doi ani. Pentru anul următor, cereți la recepție formularul nou. Contul este cel de pe{' '}
            <Ext to="contact.html">pagina de contact</Ext> a site-ului oficial.
          </p>
        </div>
        <div className="prose">
          <h2>Documente</h2>
          <ul>
            <li><Ext to="proiectcj.pdf">„Vreau să înot, să mă distrez, să mă dezvolt”, proiect din 2019 finanțat de Consiliul Județean Neamț (PDF)</Ext></li>
            <li><Ext to="confidentialitate-date-caracter-personal.pdf">Politica de confidențialitate (PDF)</Ext></li>
            <li><Ext to="consimtamant-prelucrare-date.pdf">Consimțământ pentru prelucrarea datelor (PDF)</Ext></li>
          </ul>
          <h2>Contactul clubului</h2>
          <p><Tel n={MOBILE} /><br /><Mail to={CLUB_EMAIL} /></p>
        </div>
      </section>
    </>
  )
}
