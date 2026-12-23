import { VIC } from '@content/company'
import { photos } from '@content/photos'
import { Inner, PartsSide, Pic } from '@/components/Bits'
import { tr, type Lang } from '@/site/lang'

export function Vic({ lang }: { lang: Lang }) {
  const t = tr(lang)
  return (
    <Inner lang={lang} desk="parts" side={<PartsSide lang={lang} />} title={t('Cisterne Carrocerías Vic', 'Carrocerías Vic tankers')}
      lead={t('Manolo este unic importator și distribuitor în România de cisterne Carrocerías Vic și de piese pentru ele. Confirmați la telefon.', 'Manolo is the sole importer and distributor in Romania of Carrocerías Vic tankers and tanker parts. Please confirm by phone.')}>
      <Pic photo={photos.vicLat} lang={lang} eager className="wide" />
      <section>
        <h2>{t('Pentru ce sunt', 'What they carry')}</h2>
        <p>{t('Cisternele transportă furaje și multe alte tipuri de hrană pentru animale, granulate sau pudră. Producătorul, Carrocerías Vic din Spania, folosește procedee tehnologice moderne, pentru un transport sigur și eficient.', 'The tankers carry feed and many other types of animal food, as granules or powder. Carrocerías Vic, of Spain, builds them with modern technology, for safe and efficient transport.')}</p>
      </section>
      <section>
        <h2>{t('Ce puteți comanda', 'What you can order')}</h2>
        <ul>
          <li>{t('Cisterne pentru camioane cu 2, 3 sau 4 axe', 'Tankers for trucks with 2, 3 or 4 axles')}</li>
          <li>{t('Cisterne pentru camioane cu semiremorcă', 'Tankers for trucks with trailers')}</li>
          <li>{t('Piese pentru cisterne Carrocerías Vic', 'Parts for Carrocerías Vic tankers')}</li>
        </ul>
        <p>{t('Pentru model, preț și termen de livrare, sunați la piese.', 'For the model, price and delivery time, call the parts desk.')}</p>
      </section>
      <div className="pair"><Pic photo={photos.vic1} lang={lang} /><Pic photo={photos.vic3} lang={lang} /></div>
      <p><a href={VIC}>{t('Site-ul producătorului, carroceriasvic.com', 'The maker’s website, carroceriasvic.com')}</a></p>
    </Inner>
  )
}
