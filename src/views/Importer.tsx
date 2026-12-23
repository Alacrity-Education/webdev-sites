import { photos } from '@content/photos'
import { axleParts, bodyParts } from '@content/services'
import { Inner, PartsSide, Pic } from '@/components/Bits'
import { paths, tr, type Lang } from '@/site/lang'

export function Importer({ lang }: { lang: Lang }) {
  const t = tr(lang)
  return (
    <Inner lang={lang} desk="parts" side={<PartsSide lang={lang} />} title={t('Importator piese auto', 'Auto parts importer')}
      lead={t('Aducem piese din import pentru autovehicule, camioane și semiremorci, printr-o rețea internațională de furnizori.', 'We import parts for cars, trucks and trailers through an international network of suppliers.')}>
      <div className="pair"><Pic photo={photos.supapa} lang={lang} eager /><Pic photo={photos.camera} lang={lang} eager /></div>
      <section>
        <h2>{t('Piese pentru punți', 'Axle parts')}</h2>
        <p className="brands">{axleParts.map((b) => <span key={b}>{b}</span>)}</p>
      </section>
      <section>
        <h2>{t('Piese pentru suprastructuri', 'Superstructure parts')}</h2>
        <p className="brands">{bodyParts.map((b) => <span key={b}>{b}</span>)}</p>
      </section>
      <section>
        <h2>{t('Cum le cumpărați', 'How to buy them')}</h2>
        <p>{t('Direct de la noi sau montate în ', 'Directly from us or through our ')}<a href={paths.service[lang]}>{t('service-ul Manolo', 'truck service')}</a>{t('. Sunați pentru marca și piesa de care aveți nevoie, ca să aflați prețul și termenul.', '. Call us about the make and part you need, to find out the price and delivery time.')}</p>
        <p>{t('Importăm direct și cisterne ', 'We also import ')}<a href={paths.vic[lang]}>Carrocerías Vic</a>{t(', cu piesele lor.', ' tankers and their parts directly.')}</p>
      </section>
    </Inner>
  )
}
