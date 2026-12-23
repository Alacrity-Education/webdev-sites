import { OFFER_2013 } from '@content/company'
import { photos } from '@content/photos'
import { Inner, Mail, Offer, PartsSide, Pic, Tel } from '@/components/Bits'
import { paths, tr, type Lang } from '@/site/lang'

export function Shop({ lang }: { lang: Lang }) {
  const t = tr(lang)
  const shelf = [
    [photos.jante, t('Jante', 'Wheel rims')], [photos.camera, t('Camere de frână', 'Brake chambers')], [photos.supape, t('Supape de frână', 'Brake valves')],
    [photos.lampa, t('Lămpi', 'Lamps')], [photos.chingi, t('Chingi de ancorare', 'Lashing straps')], [photos.magazin, t('Magazinul din Arad', 'The store in Arad')],
  ] as const
  return (
    <Inner lang={lang} desk="parts" side={<PartsSide lang={lang} />} title={t('Magazin piese auto', 'Auto parts store')}
      lead={t('Piese pentru camioane și semiremorci, de la furnizori cunoscuți din România și din străinătate.', 'Truck and trailer parts from well-known suppliers in Romania and abroad.')}>
      <section>
        <h2>{t('Ce găsiți la noi', 'What we stock')}</h2>
        <p>{t('O gamă largă de piese, la prețuri accesibile, atât pentru firme, cât și pentru publicul larg. Câteva exemple:', 'A wide range of parts at affordable prices, for both companies and the general public. Some examples:')}</p>
        <ul className="shelf">{shelf.map(([p, c]) => <li key={c}><Pic photo={p} lang={lang} /><span>{c}</span></li>)}</ul>
        <p>{t('Ca să aflați dacă piesa este pe stoc, sunați și spuneți codul ei sau marca și modelul vehiculului.', 'To find out whether a part is in stock, call us with its number or with the make and model of the vehicle.')}</p>
      </section>
      <section>
        <h2>{t('Două magazine', 'Two stores')}</h2>
        <dl className="facts">
          <div><dt>Arad</dt><dd>{t('Calea Radnei nr. 292', 'Calea Radnei 292')}<br /><Tel n="0257 219 014" lang={lang} /><br /><Mail to="office@manolo.ro" /></dd></div>
          <div><dt>Deva</dt><dd>{t('Calea Zarandului nr. 15a', 'Calea Zarandului 15a')}<br /><Tel n="0254 230 081" lang={lang} /><br /><Mail to="manolodeva@yahoo.com" /></dd></div>
        </dl>
        <p>{t('Sunați înainte de a veni, ca să aflați programul.', 'Please call before you come, to check the opening hours.')}</p>
      </section>
      <section>
        <h2>{t('Piese din import', 'Imported parts')}</h2>
        <p>{t('Pentru punți și suprastructuri de semiremorci, vedeți ', 'For trailer axles and superstructures, see ')}<a href={paths.importer[lang]}>{t('Importator piese auto', 'Auto parts importer')}</a>{t('. Pentru cisterne, vedeți ', '. For tankers, see ')}<a href={paths.vic[lang]}>Carrocerías Vic</a>.</p>
      </section>
      <Offer lang={lang} href={OFFER_2013} />
    </Inner>
  )
}
