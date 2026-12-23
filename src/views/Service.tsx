import { OFFER_2013, RECEPTION } from '@content/company'
import { photos } from '@content/photos'
import { jobs, servicePartners } from '@content/services'
import { Inner, Mail, Offer, Pic, Tel } from '@/components/Bits'
import { paths, tr, type Lang } from '@/site/lang'

export function Service({ lang }: { lang: Lang }) {
  const t = tr(lang)
  return (
    <Inner lang={lang} desk="service" title={t('Service pentru camioane și semiremorci', 'Truck and trailer service')}
      lead={t('Pentru transportatori rutieri: toate tipurile de semiremorci și capete tractoare.', 'For road hauliers: all types of trailers and tractor units.')}
      side={<div className="side-note">
        <p><strong>{t('Recepție', 'Reception')}</strong><br />{t('Asigurări, daune și garanții', 'Insurance claims and warranties')}</p>
        <p>{RECEPTION.name}<br /><Tel n={RECEPTION.phone} lang={lang} /><br /><Mail to={RECEPTION.email} /></p>
      </div>}>
      <div className="pair"><Pic photo={photos.electric} lang={lang} eager /><Pic photo={photos.cabina} lang={lang} eager /></div>
      <section>
        <h2>{t('Ce lucrări facem', 'What we do')}</h2>
        <div className="jobs">
          {jobs.map((g) => (
            <div key={g.title.ro}><h3>{g.title[lang]}</h3><ul>{g.items.map((i) => <li key={i.ro}>{i[lang]}</li>)}</ul></div>
          ))}
        </div>
      </section>
      <section>
        <h2>{t('Stație ITP și aparatură', 'Technical inspection and equipment')}</h2>
        <p>{t('Service-ul are utilaje, scule și aparatură modernă de diagnosticare și testare, inclusiv stație ITP, și personal calificat să le folosească. Pentru ITP și tahograf, sunați înainte de a veni.', 'The workshop has modern machinery, tools, diagnostic and testing equipment, including a technical inspection (ITP) station, and staff qualified to use them. For an ITP inspection or a tachograph check, please call before you come.')}</p>
      </section>
      <section>
        <h2>{t('Cum lucrăm', 'How we work')}</h2>
        <p>{t('Lucrăm corect și onest, cu atenție la detalii. Prețul îl stabilim împreună cu dumneavoastră. Piesele de schimb originale vin din ', 'We work fairly and honestly, with attention to detail. We agree the price together with you. Genuine spare parts come from ')}<a href={paths.shop[lang]}>{t('magazinul propriu', 'our own store')}</a>{t(', așa că vehiculul se întoarce mai repede la drum.', ', so your vehicle is back on the road sooner.')}</p>
      </section>
      <section>
        <h2>{t('Reparații prin asigurare', 'Insurance repairs')}</h2>
        <p>{t('Facem reparații RCA și CASCO și avem contracte și colaborări cu mai multe companii de asigurări. Întrebați la recepție dacă lucrăm cu asigurătorul dumneavoastră: ', 'We carry out repairs under RCA (motor liability) and CASCO insurance and work with several insurance companies. Ask at the reception whether we work with your insurer: ')}<Tel n={RECEPTION.phone} lang={lang} />.</p>
      </section>
      <section>
        <h2>{t('Partenerii service-ului', 'Service partners')}</h2>
        <p className="brands">{servicePartners.map((b) => <span key={b}>{b}</span>)}</p>
        <p>{t('Sunați ca să confirmați că lucrăm cu marca vehiculului dumneavoastră.', 'Please call to confirm that we work with the make of your vehicle.')}</p>
      </section>
      <Offer lang={lang} href={OFFER_2013} />
    </Inner>
  )
}
