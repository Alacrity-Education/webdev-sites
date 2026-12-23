import { StreetMap } from '@/components/StreetMap'
import { Missing } from '@/components/ui'
import { company } from '@/lib/data'
import { pageMeta } from '@/lib/meta'

export const metadata = pageMeta('/contact', 'Contact', 'Media-Trans, Drumul de Centură nr. 67, Galați. Telefon 0236 432 280 și 0236 410 038, e-mail office@media-trans.ro.')

export default function Contact() {
  return (
    <>
      <section className="wrap section visit">
        <div>
          <h1>Contact</h1>
          <p className="phone-big"><a href={company.phone.href}>{company.phone.label}</a></p>
          <dl className="facts">
            <div><dt>Telefon / fax</dt><dd><a href={company.phoneFax.href}>{company.phoneFax.label}</a></dd></div>
            <div><dt>E-mail</dt><dd><a href={`mailto:${company.email}`}>{company.email}</a></dd></div>
            <div><dt>Punct de lucru</dt><dd>{company.workPoint}, {company.city}</dd></div>
          </dl>
          <Missing items={['programul stației, al spălătoriei și al magazinului']} />
        </div>
        <StreetMap />
      </section>
      <section className="tint">
        <div className="wrap section">
          <h2>Datele firmei</h2>
          <dl className="facts facts-row">
            <div><dt>Denumire</dt><dd>{company.legalName}</dd></div>
            <div><dt>Sediu social</dt><dd>{company.seat}, {company.city}</dd></div>
            <div><dt>Registrul comerțului</dt><dd>{company.register}</dd></div>
            <div><dt>Cod fiscal</dt><dd>{company.taxId}</dd></div>
          </dl>
        </div>
      </section>
    </>
  )
}
