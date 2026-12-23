import { CallButtons, Gap, PageHead, Source } from '@/components/Bits'
import { meta } from '@/components/meta'
import { COMPANY, OFFICIAL_PAGES } from '@content/site'

export const metadata = meta('Contact', 'Riana, comenzi și întrebări la telefon: 0742 578 187 și 0744 520 398. Datele firmei RIANA COM S.R.L.', '/contact')

export default function Page() {
  return (
    <>
      <PageHead title="Contact" lead="Pentru comenzi, prețuri și întrebări despre produse, sunați." />
      <div className="wrap section two">
        <div>
          <h2>Comenzi la</h2>
          <CallButtons />
          <Gap>adresa, programul și adresa de e-mail. Site-ul oficial nu le publică: întrebați la telefon înainte de a veni.</Gap>
          <h2 className="after">Mesaj scris</h2>
          <p>Puteți scrie din <a href={OFFICIAL_PAGES.contact}>formularul de contact de pe rianacom.ro</a>.</p>
        </div>
        <div>
          <h2>Datele firmei</h2>
          <dl className="facts">
            <div><dt>Denumire</dt><dd>{COMPANY.name}</dd></div>
            <div><dt>CIF</dt><dd>{COMPANY.cif}</dd></div>
            <div><dt>Registrul Comerțului</dt><dd>{COMPANY.reg}</dd></div>
          </dl>
        </div>
      </div>
      <Source href={OFFICIAL_PAGES.contact} />
    </>
  )
}
