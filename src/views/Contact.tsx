import { CIF, EMAIL, LEGAL, officialForm, PHONE, RECEPTION, REG } from '@content/company'
import { Gap, Inner, Mail, phoneText, Sign, Tel } from '@/components/Bits'
import { MapView } from '@/components/MapView'
import { tr, type Lang } from '@/site/lang'

export function Contact({ lang }: { lang: Lang }) {
  const t = tr(lang)
  const fax = (n: string) => <>{t('Fax', 'Fax')} {phoneText(n, lang)}</>
  const both = <> ({t('telefon și fax', 'phone and fax')})</>
  return (
    <Inner lang={lang} title="Contact" lead={t('Sunați direct la departamentul de care aveți nevoie.', 'Call the department you need directly.')}>
      <div className="signs">
        <Sign desk="transport" lang={lang} /><Sign desk="service" lang={lang} /><Sign desk="parts" lang={lang} />
      </div>
      <section>
        <h2>{t('Alte telefoane', 'Other numbers')}</h2>
        <dl className="facts many">
          <div><dt>{t('Secretariat', 'Secretariat')}</dt><dd><Tel n={PHONE} lang={lang} /><br />{fax('0257 219 961')}<br /><Mail to={EMAIL} /></dd></div>
          <div><dt>{t('Recepție service', 'Service reception')}</dt><dd>{RECEPTION.name}<br />{t('asigurări, daune și garanții', 'insurance claims and warranties')}<br /><Tel n={RECEPTION.phone} lang={lang} /><br /><Tel n="0257 368 301" lang={lang} />{both}<br /><Mail to={RECEPTION.email} /></dd></div>
          <div><dt>{t('Transport', 'Transportation')}</dt><dd><Tel n="0257 279 659" lang={lang} /><br />{fax('0257 219 798')}<br /><Mail to="manoloar@rdslink.ro" /></dd></div>
          <div><dt>{t('Contabilitate', 'Accounting')}</dt><dd><Tel n="0257 219 006" lang={lang} /><br /><Tel n="0257 219 008" lang={lang} /><br /><Mail to="manolo@manolo.ro" /></dd></div>
          <div><dt>{t('Magazin Arad', 'Arad store')}</dt><dd>{t('Calea Radnei nr. 292', 'Calea Radnei 292')}<br /><Tel n="0257 219 014" lang={lang} />{both}<br /><Mail to="office@manolo.ro" /></dd></div>
          <div><dt>{t('Magazin Deva', 'Deva store')}</dt><dd>{t('Calea Zarandului nr. 15a', 'Calea Zarandului 15a')}<br /><Tel n="0254 230 081" lang={lang} />{both}<br /><Mail to="manolodeva@yahoo.com" /></dd></div>
        </dl>
        <Gap lang={lang}>{t('programul service-ului, al magazinelor și al biroului. Până atunci, sunați înainte de a veni.', 'opening hours of the truck service, the stores and the office. Until then, please call before you come.')}</Gap>
      </section>
      <section className="split">
        <div>
          <h2>{t('Cum ajungeți', 'How to get here')}</h2>
          <p>{t('Calea Radnei nr. 292, Arad, Zona Industrială Micălaca I Est, lângă sensul giratoriu dintre șoseaua Arad⁠–⁠Deva și șoseaua de centură.', 'Calea Radnei 292, Arad, in the Micălaca I East industrial zone, next to the roundabout where the Arad⁠–⁠Deva road meets the ring road.')}</p>
          <p>GPS: 46.173783, 21.371196<br />46° 10′ 25.62″ N, 21° 22′ 16.31″ E</p>
          <h2>{t('Datele firmei', 'Company details')}</h2>
          <p>{LEGAL}<br />{t('Registrul Comerțului Arad', 'Arad Trade Register')}: {REG}<br />CIF: {CIF}</p>
          <p><a href={officialForm(lang)}>{t('Formularul de contact de pe manolo.ro', 'Contact form on manolo.ro')}</a></p>
        </div>
        <MapView lang={lang} />
      </section>
    </Inner>
  )
}
