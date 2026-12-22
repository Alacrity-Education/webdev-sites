import { Ext, mapsUrl, PageHead, tel } from '@/components/Parts'
import { getLocations } from '@/site/data'
import { EMAIL, FACEBOOK, FULL_NAME, pageMeta, PHONE } from '@/site/meta'

export const generateMetadata = () => pageMeta('contact')

export default async function Contact() {
  const locations = await getLocations()
  return (
    <>
      <PageHead title="Contact" />
      <div className="wrap">
        <section className="section" id="sediu">
          <h2>Sediul central</h2>
          <dl className="facts facts-plain">
            <div><dt>Adresă</dt><dd>{FULL_NAME}</dd><dd>Calea lui Traian nr. 143, Râmnicu Vâlcea, cod poștal 240612</dd></div>
            <div><dt>Telefon și fax</dt><dd><a href={tel(PHONE)}>{PHONE}</a></dd></div>
            <div><dt>E-mail</dt><dd><a href={`mailto:${EMAIL}`}>{EMAIL}</a></dd></div>
            <div><dt>Facebook</dt><dd><Ext href={FACEBOOK}>Pagina muzeului</Ext></dd></div>
          </dl>
          <p>Manager: prof. Claudiu-Aurel Tulugea. Cod fiscal: 2541240.</p>
        </section>
        <section className="section" id="muzee">
          <h2>Adresele muzeelor</h2>
          <ul className="addresses">
            {locations.map((l) => (
              <li key={l.slug}>
                <h3><a href={`/muzee/${l.slug}`}>{l.name}</a></h3>
                <p>{l.address}</p>
                <p><a href={tel(l.phone)}>{l.phone}</a>{l.phoneNote && <small> ({l.phoneNote})</small>}</p>
                <p><Ext href={mapsUrl(l)}>Google Maps</Ext></p>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  )
}
