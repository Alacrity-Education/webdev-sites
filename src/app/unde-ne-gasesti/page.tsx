import { Offices } from '@/site/components/Offices'
import { Places } from '@/site/components/Places'
import { Ext, PageHead, Todo } from '@/site/components/ui'
import { CUI, EMAIL, FACEBOOK, FACEBOOK_CINEMA, PHONE, YOUTUBE } from '@/site/facts'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  '/unde-ne-gasesti',
  'Unde ne găsești',
  'Adrese, hărți și telefoane: Sala Lahovari, Cinema Geo Saizescu, Sala Studio din Parcul Zăvoi și sediul administrativ.',
)

const Mail = ({ to }: { to: string }) => (
  <a className="break" href={`mailto:${to}`}>
    {to}
  </a>
)

export default function Contact() {
  return (
    <>
      <PageHead
        lead="Trei săli și un sediu administrativ, toate în Râmnicu Vâlcea."
        title="Unde ne găsești"
      />
      <section className="band">
        <div className="wrap">
          <h2>Săli și sediu</h2>
          <Places />
          <p>
            <Todo>accesul cu scaunul rulant și parcarea la fiecare sală</Todo>
          </p>
        </div>
      </section>
      <section className="band tint" id="contact">
        <div className="wrap split top">
          <div>
            <h2>Contact</h2>
            <dl className="facts">
              <dt>Telefon, fax</dt>
              <dd>
                <a href={PHONE.href}>{PHONE.label}</a>
              </dd>
              <dt>E-mail</dt>
              <dd>
                <Mail to={EMAIL} />
              </dd>
              <dt>Sediu legal</dt>
              <dd>Calea lui Traian nr. 138 B, Râmnicu Vâlcea</dd>
              <dt>C.U.I.</dt>
              <dd>{CUI}</dd>
              <dt>Program</dt>
              <dd>
                <Todo>programul secretariatului</Todo>
              </dd>
            </dl>
          </div>
          <div>
            <h2>Compartimente</h2>
            <dl className="facts">
              <dt>Contabilitate</dt>
              <dd>
                <Mail to="conta.filarmonicavl@gmail.com" />
              </dd>
              <dt>Resurse umane</dt>
              <dd>
                <Mail to="ru.filarmonicavl@gmail.com" />
              </dd>
              <dt>Achiziții publice</dt>
              <dd>
                <Mail to="achizitii.filarmonica.id@gmail.com" />
              </dd>
              <dt>Rețele</dt>
              <dd>
                <Ext href={FACEBOOK}>Filarmonica pe Facebook</Ext>
                <br />
                <Ext href={FACEBOOK_CINEMA}>Cinema pe Facebook</Ext>
                <br />
                <Ext href={YOUTUBE}>Filarmonica pe YouTube</Ext>
              </dd>
            </dl>
          </div>
        </div>
      </section>
      <section className="band">
        <div className="wrap">
          <h2>Agenții de bilete</h2>
          <Offices />
        </div>
      </section>
    </>
  )
}
