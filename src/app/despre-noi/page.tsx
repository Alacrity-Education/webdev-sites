import type { Metadata } from 'next'

import { ADDRESS, CUI, LEGAL, PRIVACY, REG } from '@content/company'
import { gallery, photos } from '@content/photos'
import { Gap, OfferBand, PageHead, Pic } from '@/components/Bits'

export const metadata: Metadata = {
  title: 'Despre noi',
  description: 'Paul Trans este o firmă de transport de marfă și casă de expediții din Timișoara, activă din anul 2000. Date despre companie și galerie foto.',
}

export default function Page() {
  return (
    <>
      <PageHead title="Despre Paul Trans" lead="Firmă de transport de marfă și casă de expediții din Timișoara, activă din anul 2000." />
      <div className="wrap section two">
        <div className="prose">
          <h2>Cine suntem</h2>
          <p>Avem parc propriu de camioane și un departament de expediții care lucrează cu o rețea de colaboratori din țară și din străinătate.</p>
          <p>Din Timișoara organizăm transporturi atât către țările Uniunii Europene, cât și către țările CSI.</p>
          <p>Din 2015 avem și un <a href="/service-auto">service pentru camioane</a>, cu stație ITP, pe Calea Șagului.</p>
          <h2>Certificate și autorizații</h2>
          <p>De-a lungul anilor, firma a obținut:</p>
          <ul>
            <li>ISO 9001:2008, de la TÜV Austria</li>
            <li>GMP+, pentru transportul de cereale (2016)</li>
            <li>autorizație sanitar-veterinară pentru transportul furajelor (martie 2016)</li>
          </ul>
          <p>Pentru documentele valabile acum, întrebați când cereți oferta.</p>
          <Gap>certificatele valabile acum, cu data lor, și numărul de camioane proprii.</Gap>
        </div>
        <div>
          <Pic photo={photos.office} eager />
          <dl className="facts after-photo">
            <div><dt>Denumire</dt><dd>{LEGAL}</dd></div>
            <div><dt>CUI / TVA</dt><dd>{CUI}</dd></div>
            <div><dt>Registrul comerțului</dt><dd>{REG}</dd></div>
            <div><dt>Adresă</dt><dd>{ADDRESS.join(', ')}</dd></div>
            <div><dt>Date personale</dt><dd><a href={PRIVACY}>Informare GDPR</a></dd></div>
          </dl>
        </div>
      </div>
      <section className="band" id="galerie">
        <div className="wrap section">
          <h2>Galerie foto</h2>
          <ul className="gallery">{gallery.map((p) => <li key={p.url}><Pic photo={p} /></li>)}</ul>
        </div>
      </section>
      <OfferBand />
    </>
  )
}
