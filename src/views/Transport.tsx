import { photos } from '@content/photos'
import { Gap, Inner, Mail, Pic, Tel } from '@/components/Bits'
import { tr, type Lang } from '@/site/lang'

export function Transport({ lang }: { lang: Lang }) {
  const t = tr(lang)
  const awards = [['2001', t('locul I', '1st place')], ['2002', t('locul II', '2nd place')], ['2004', t('locul I', '1st place')]]
  return (
    <Inner lang={lang} desk="transport" title={t('Transport internațional de marfă', 'International road freight')}
      lead={t('Seriozitatea și punctualitatea stau la baza transporturilor noastre.', 'Our transportation rests on reliability and punctuality.')}
      side={<p className="side-note">{t('Alt telefon: ', 'Other phone: ')}<Tel n="0257 279 659" lang={lang} /><br />E-mail: <Mail to="ovidiu@manolo.ro" /></p>}>
      <Pic photo={photos.camioane} lang={lang} eager className="wide" />
      <section>
        <h2>{t('Cum lucrăm', 'How we work')}</h2>
        <p>{t('Transportăm marfa în condiții de siguranță și la un nivel ridicat de calitate. Personalul specializat ține legătura permanent cu partenerii și colaboratorii din țară și din străinătate și vă răspunde oricând la întrebări despre serviciile oferite.', 'We carry goods safely and to a high standard. Our specialised staff keep in constant touch with partners in Romania and abroad and are ready to answer questions about our services.')}</p>
        <p>{t('Fiecare client devine partenerul companiei, iar cerințele lui se rezolvă cu prioritate, prompt și complet.', 'Each client becomes a partner of the company, and their requests are handled promptly, completely and with priority.')}</p>
      </section>
      <section>
        <h2>{t('Ce să ne scrieți', 'What to tell us')}</h2>
        <p>{t('De unde pleacă marfa și unde ajunge, ce este, cât cântărește, ce volum are și când se încarcă. Sunați sau trimiteți datele la ', 'Where the goods leave from and where they go, what they are, their weight and volume, and the loading date. Call us or write to ')}<Mail to="transport@manolo.ro" />.</p>
        <Gap lang={lang}>{t('țările și rutele, tipurile de vehicule și capacitatea lor.', 'countries and routes, vehicle types and their capacity.')}</Gap>
      </section>
      <section>
        <h2>{t('Premii', 'Awards')}</h2>
        <p>{t('Acordate de Camera de Comerț, Industrie și Agricultură a județului Arad, la categoria Exportator, întreprinderi mici.', 'Given by the Chamber of Commerce, Industry and Agriculture of Arad County, in the category Exporter, small companies.')}</p>
        <dl className="years">{awards.map(([y, x]) => <div key={y}><dt>{y}</dt><dd>{x}</dd></div>)}</dl>
        <p>{t('Serviciile noastre au fost prezentate și în revistele Cargo Magazin și Tranzit.', 'Our services have also been featured in the magazines Cargo Magazin and Tranzit.')}</p>
      </section>
      <div className="pair"><Pic photo={photos.profil} lang={lang} /><Pic photo={photos.trei} lang={lang} /></div>
    </Inner>
  )
}
