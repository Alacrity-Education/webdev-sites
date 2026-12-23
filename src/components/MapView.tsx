import { MAP } from '@content/company'
import { tr, type Lang } from '@/site/lang'

/** Drawn from OpenStreetMap data; labels are HTML so they stay readable on phones. */
export const MapView = ({ lang }: { lang: Lang }) => {
  const t = tr(lang)
  return (
    <figure className="map">
      <div className="map-area" role="img" aria-label={t('Hartă: sediul Manolo, lângă sensul giratoriu dintre Calea Radnei și Centura Arad Nord', 'Map: the Manolo building, next to the roundabout where Calea Radnei meets the northern ring road')}>
        <img src="/brand/harta.svg" width={900} height={620} alt="" loading="lazy" />
        <span className="map-me" style={{ right: '59.5%', top: '56%' }}>Manolo</span>
        <span style={{ left: '3%', top: '37%' }}>← {t('Arad, centru', 'Arad, centre')}</span>
        <span style={{ left: '49%', top: '9%' }}>↑ {t('Centura, Oradea', 'Ring road, Oradea')}</span>
        <span style={{ right: '3%', top: '65%' }}>Deva →</span>
      </div>
      <figcaption><a href={MAP}>{t('Deschide locul în Google Maps', 'Open the location in Google Maps')}</a> <small>{t('Hartă', 'Map')}: © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a></small></figcaption>
    </figure>
  )
}
