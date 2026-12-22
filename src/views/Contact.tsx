import { atvMail, mails } from '@content/contact'
import { Head, Mail, Tel } from '@/components/Bits'
import { Status } from '@/components/Status'
import { NAMES } from '@/site/names'
import { pick, type Lang } from '@/site/routes'

import { Directory, Places } from './Home'

export function Contact({ lang }: { lang: Lang }) {
  const x = pick(lang)
  return (
    <>
      <Head lang={lang} title={NAMES.contact[lang]}>
        <p className="lead">{x('Service-⁠ul și magazinul au adrese și telefoane diferite.', 'A szerviznek és az üzletnek más a címe és a telefonszáma.')}</p>
      </Head>
      <div className="wrap section">
        <h2>{x('Telefoane', 'Telefonszámok')}</h2>
        <Directory lang={lang} />
        <p>{x('Pagina oficială a service-⁠ului mai afișează numărul ', 'A szerviz hivatalos oldalán ez a szám is szerepel: ')}<Tel to="service2" />.</p>
        <h2>{x('Adrese și program', 'Címek és nyitvatartás')}</h2>
        <p><Status lang={lang} /> <span className="small">({x('service', 'szerviz')})</span></p>
        <Places lang={lang} />
        <h2>{x('Scrieți-ne', 'Írjon nekünk')}</h2>
        <ul className="mails">
          <li>{x('Service și ITP', 'Szerviz és műszaki vizsga')}: <Mail to={mails.service} /></li>
          {lang === 'ro' ? (
            <li>Magazin și ATV: <Mail to={mails.shop} /></li>
          ) : (
            <>
              <li>Üzlet: <Mail to={mails.shop} /></li>
              <li>ATV, Quad: <Mail to={atvMail.hu} /></li>
            </>
          )}
          <li>{x('Piese', 'Alkatrészek')}: <Mail to={mails.parts} /></li>
          <li>{x('Firma', 'A cég')}: <Mail to={mails.office} /></li>
        </ul>
        <h2>{x('Date firmă', 'Cégadatok')}</h2>
        <p>{x('AUTOSPORT SRL', 'AUTOSPORT KFT')}, {x('530321 Miercurea-⁠Ciuc, Str. Harghita nr.\u00a077', '530321 Csíkszereda, Hargita utca 77.\u00a0szám')}</p>
      </div>
    </>
  )
}
