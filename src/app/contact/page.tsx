import { Ext, PageHead, Todo } from '@/site/components/ui'
import { ADDRESS, EMAIL, FACEBOOK, INSTAGRAM, LANDLINE, MAP, MOBILE } from '@/site/facts'
import { pageMeta } from '@/site/meta'

export const metadata = pageMeta('/contact', 'Contact', `${ADDRESS}. Telefon ${MOBILE.label}, e-⁠mail ${EMAIL}.`)

export default function Contact() {
  return (
    <>
      <PageHead lead="Ne găsești în clădirea Bibliotecii Județene „Octavian Goga”." title="Contact" />
      <div className="wrap band split top">
        <div>
          <dl className="facts big">
            <dt>Adresă</dt>
            <dd>
              {ADDRESS}
              <br />
              etajul VI, aripa de vest
              <br />
              <Ext href={MAP}>Vezi pe hartă</Ext>
            </dd>
            <dt>Mobil</dt>
            <dd>
              <a href={MOBILE.href}>{MOBILE.label}</a>
            </dd>
            <dt>Telefon fix</dt>
            <dd>
              <a href={LANDLINE.href}>{LANDLINE.label}</a>
            </dd>
            <dt>E-mail</dt>
            <dd>
              <a className="break" href={`mailto:${EMAIL}`}>
                {EMAIL}
              </a>
            </dd>
            <dt>Program</dt>
            <dd>
              Birourile lucrează între orele 8 și 16, potrivit regulamentului intern din 2026.
              <br />
              <Todo>programul cu publicul</Todo>
            </dd>
          </dl>
          <p className="more">
            <Ext href={FACEBOOK}>Facebook</Ext> <span aria-hidden="true">·</span> <Ext href={INSTAGRAM}>Instagram</Ext>
          </p>
        </div>
        <div>
          <h2>Unde mergi pentru</h2>
          <ul className="rows">
            <li>
              <a href="/evenimente">Bilete și intrare la spectacole</a>
              <span className="note">Pagina fiecărui eveniment spune cum se intră și unde are loc.</span>
            </li>
            <li>
              <a href="/anunturi">Concursuri de angajare</a>
              <span className="note">Anunțuri și rezultate, pe posturi.</span>
            </li>
            <li>
              <a href="/f-de">Concursul de fotografie F-⁠DE</a>
              <span className="note">Regulament și talon de participare.</span>
            </li>
            <li>
              <a href="/informatii-publice">Informații publice</a>
              <span className="note">Regulamente, bugete, achiziții și declarații.</span>
            </li>
          </ul>
        </div>
      </div>
    </>
  )
}
