import type { Metadata } from 'next'

import { official } from '@content/company'
import { photos } from '@content/photos'
import { CallButton, Gap, PageHead, Picture, Source } from '@/components/Bits'

export const metadata: Metadata = { title: 'Despre noi', description: 'SC OBADĂ TRANS SRL, firmă de transport de persoane din județul Vâlcea, înființată în 1998, parteneră cu SC TRANSMONTANA SA din Horezu.' }

export default function Page() {
  return (
    <>
      <PageHead title="Despre noi" lead="Obadă Trans face transport de persoane în județul Vâlcea și în țară din 1999." />
      <div className="wrap section two">
        <section>
          <h2>Istoric</h2>
          <ul>
            <li>Firma a fost înființată la sfârșitul anului 1998.</li>
            <li>Prima cursă, Oteșani – Horezu – Craiova, a plecat în ianuarie 1999, cu un autobuz Roman 111RD închiriat.</li>
            <li>Din 2006, compania organizează și evenimente și are restaurante și magazine.</li>
            <li>Din 2007 este parteneră cu SC TRANSMONTANA SA din Horezu, tot firmă de transport de persoane.</li>
            <li>În 2012 avea 70 de autobuze și microbuze și deservea aproximativ jumătate din traseele județului Vâlcea.</li>
          </ul>
        </section>
        <section>
          <h2>Transport</h2>
          <p>Pagina de prezentare, nedatată, numără 30 de trasee județene și 12 interjudețene, împreună cu Transmontana. <a href="/trasee">Lista cu opriri</a> cuprinde șase dintre ele.</p>
          <p>Compania face și:</p>
          <ul>
            <li>curse regulate speciale, pe bază de contract; pagina amintește E.C. Berbești și E.C. Alunu din Complexul Energetic Oltenia, SC BOROMIR SA și SC HARDWOOD SRL;</li>
            <li>curse ocazionale în țară și în străinătate, care au trecut prin Belgia, Franța, Germania, Austria, Ungaria, Cehia, Slovacia, Spania, Italia, Bulgaria, Albania, Marea Britanie, Grecia și Turcia.</li>
          </ul>
          <Gap>Mărimea actuală a flotei și tarifele curselor ocazionale nu sunt publicate.</Gap>
          <p className="buttons"><CallButton /></p>
        </section>
      </div>
      <section className="band">
        <div className="wrap section">
          <h2>Flota</h2>
          <p className="intro">Autobuze Setra, Mercedes, Iveco, Yutong, MAN și Neoplan, microbuze Volkswagen și Mercedes. Întreținerea se face în garajul propriu din Horezu.</p>
          <div className="shots">
            <figure><Picture photo={photos.roman} /><figcaption>Primul autobuz Obadă Trans</figcaption></figure>
            <figure><Picture photo={photos.red} /><figcaption>Autocar Obadă Trans</figcaption></figure>
            <figure><Picture photo={photos.white} /><figcaption>Autocar Obadă Trans</figcaption></figure>
          </div>
        </div>
      </section>
      <section className="wrap section prose">
        <h2>Date de identificare</h2>
        <dl className="facts wide">
          <div><dt>Denumire</dt><dd>SC OBADĂ TRANS SRL</dd></div>
          <div><dt>Registrul Comerțului</dt><dd>J38/480/1998</dd></div>
          <div><dt>Cod unic</dt><dd>RO 11153328</dd></div>
          <div><dt>Sediu social</dt><dd>Oteșani, județul Vâlcea</dd></div>
        </dl>
        <Source url={official.about} />
      </section>
    </>
  )
}
