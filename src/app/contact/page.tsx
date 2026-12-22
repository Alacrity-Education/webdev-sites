import { MailForm } from '@/components/MailForm'
import { Ext, PageHead } from '@/components/Parts'
import { Today } from '@/components/Today'
import { getProgram } from '@/site/data'
import { ADDRESS, EMAIL, FACEBOOK, FULL_NAME, MAPS, pageMeta, PHONE } from '@/site/meta'

export const generateMetadata = () => pageMeta('contact')

export default async function Contact() {
  const program = await getProgram()
  return (
    <>
      <PageHead title="Contact" />
      <div className="wrap section two">
        <dl className="contact">
          <div><dt>Telefon</dt><dd><a className="fact-big" href={`tel:${PHONE.replace(/ /g, '')}`}>{PHONE}</a></dd></div>
          <div><dt>E-mail</dt><dd><a href={`mailto:${EMAIL}`}>{EMAIL}</a></dd></div>
          <div>
            <dt>Adresă</dt>
            <dd>{FULL_NAME}<br />{ADDRESS}, România</dd>
            <dd><Ext href={MAPS}>Harta</Ext> · <a href="/localizarea-castelului">Cum se ajunge</a></dd>
          </div>
          <div><dt>Program</dt><dd className="now"><Today program={program} /></dd><dd><a href="/info-vizitatori">Program și tarife</a></dd></div>
          <div><dt>Rețele sociale</dt><dd><Ext href={FACEBOOK}>Facebook</Ext></dd></div>
        </dl>
        <section>
          <h2>Scrieți un mesaj</h2>
          <MailForm to={EMAIL} />
        </section>
      </div>
    </>
  )
}
