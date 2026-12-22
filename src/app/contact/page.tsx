import { ContactFacts } from '@/site/components/ContactFacts'
import { Ext, PageHead } from '@/site/components/ui'
import { FACEBOOK, INSTAGRAM, YOUTUBE } from '@/site/facts'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta(
  '/contact',
  'Contact',
  'Str. Al. Ioan Cuza nr. 15, Târgoviște. Telefon 0245 613 112, luni–vineri, 8:00–⁠16:00.',
)

export default function Contact() {
  return (
    <>
      <PageHead title="Contact" />
      <div className="wrap band split top">
        <div className="prose">
          <h2>Sediul</h2>
          <ContactFacts />
        </div>
        <div className="prose">
          <h2>Pentru ce ne scrii</h2>
          <dl className="pairs">
            <div>
              <dt>Bilete la concerte</dt>
              <dd>telefon, în timpul programului</dd>
            </div>
            <div>
              <dt>Școala de arte</dt>
              <dd>
                <a href="/scoala-populara-de-arte#inscriere">Înscriere și fișe</a>
              </dd>
            </div>
            <div>
              <dt>Informații publice</dt>
              <dd>
                <a href="/informatii-publice#formulare-tip">Formulare tip</a>
              </dd>
            </div>
            <div>
              <dt>Oferte pentru achiziții</dt>
              <dd>
                <a href="mailto:economic@cjcd.ro">economic@cjcd.ro</a>
              </dd>
            </div>
            <div>
              <dt>Date de facturare</dt>
              <dd>CUI 26955672</dd>
            </div>
            <div>
              <dt>Rețele sociale</dt>
              <dd>
                <Ext href={FACEBOOK}>Facebook</Ext>, <Ext href={INSTAGRAM}>Instagram</Ext>, <Ext href={YOUTUBE}>YouTube</Ext>
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </>
  )
}
