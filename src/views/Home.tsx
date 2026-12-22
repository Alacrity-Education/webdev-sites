import { contact, prices } from '@content/info'
import { newsItems } from '@content/news'
import { shows } from '@content/shows'
import { Upcoming } from '@/components/Dates'
import { Duo, Ext } from '@/components/Parts'
import { Photo } from '@/components/Photo'
import { today } from '@/site/dates'
import { linesOf } from '@/site/lines'
import { href, TICKETS, type Lang } from '@/site/routes'
import { t } from '@/site/strings'

import { NewsCard } from './News'
import { noneText, ShowCard } from './Shows'

const FEATURED = ['ami-elvalaszt-es-osszekot', 'lathatatlan-unnepek', 'marvanyfoldbol-gyongyviragok', 'sarga-rozsa', 'janos-vitez', 'tundoklo-jeromos']

export function Home({ lang }: { lang: Lang }) {
  const ro = lang === 'ro'
  return (
    <>
      <section className="hero">
        <Photo name="company" lang={lang} eager sizes="(max-width: 700px) 220vw, 100vw" />
        <div className="wrap hero-text">
          <h1>{t(lang).site}</h1>
          <p className="lead">{ro ? 'Dans, muzică și port popular din 1956. Două secții, română și maghiară.' : 'Tánc, zene és népviselet 1956 óta. Két tagozat, magyar és román.'}</p>
          <p className="actions">
            <a className="btn btn-light" href={href('shows', lang)}>{ro ? 'Repertoriu' : 'Műsoraink'}</a>
            <a className="btn btn-line" href={href('tickets', lang)}>{ro ? 'Prețuri și bilete' : 'Jegyárak és jegyek'}</a>
          </p>
        </div>
      </section>

      <section className="wrap section">
        <h2>{ro ? 'Următoarele spectacole' : 'Következő előadások'}</h2>
        <Upcoming lines={linesOf(lang)} built={today()} none={noneText(lang)} />
        <p className="actions">
          <Ext className="btn" to={TICKETS} lang={lang}>{ro ? 'Bilete online' : 'Online jegyvásárlás'}</Ext>
          <a className="btn btn-second" href={href('programme', lang)}>{ro ? 'Tot programul' : 'Teljes program'}</a>
        </p>
      </section>

      <section className="wrap section">
        <h2>{ro ? 'Din repertoriul secției maghiare' : 'A magyar tagozat műsoraiból'}</h2>
        <ul className="cards">{FEATURED.map((f) => <ShowCard key={f} show={shows.find((s) => s.slug === f)!} lang={lang} />)}</ul>
        <p className="after"><a href={href('shows', lang)}>{ro ? 'Tot repertoriul, cu spectacolele secției române' : 'Minden műsor, a román tagozatéval együtt'}</a></p>
      </section>

      <section className="tint">
        <div className="wrap">
          <Duo image="radioDance" lang={lang}>
            <h2>{ro ? 'Un ansamblu, două secții' : 'Egy együttes, két tagozat'}</h2>
            <p>{ro
              ? 'Secția română aduce pe scenă folclorul din Mureșul Superior, Câmpie, Târnave și Valea Gurghiului, alături de jocuri din alte zone ale țării. Secția maghiară joacă dansuri din Transilvania și teatru-dans.'
              : 'A magyar tagozat erdélyi táncokat és táncszínházi előadásokat játszik. A román tagozat a Felső-Maros mente, a Mezőség, a Küküllő mente és a Görgény völgye folklórját viszi színpadra.'}</p>
            <p>{ro
              ? 'În 2025 au dat împreună 110 spectacole: 63 la sediu și 47 în turnee și deplasări (raportul de activitate pe 2025).'
              : '2025-ben együtt 110 előadást tartottak: 63-at a Székházban, 47-et turnékon és kiszállásokon (2025-ös tevékenységi jelentés).'}</p>
            <p className="actions">
              <a className="btn" href={href('history', lang)}>{ro ? 'Istoria ansamblului' : 'Az együttes története'}</a>
              <a className="btn btn-second" href={href('team', lang)}>{ro ? 'Echipa' : 'Társulat'}</a>
            </p>
          </Duo>
        </div>
      </section>

      <section className="wrap section">
        <h2>{ro ? 'Noutăți' : 'Hírek'}</h2>
        <ul className="cards">{newsItems.slice(0, 3).map((n) => <NewsCard key={n.slug} item={n} lang={lang} />)}</ul>
        <p className="after"><a href={href('news', lang)}>{ro ? 'Toate noutățile' : 'Minden hír'}</a></p>
      </section>

      <section className="wrap section">
        <h2>{ro ? 'La spectacol' : 'Hasznos tudnivalók'}</h2>
        <dl className="facts">
          <div><dt>{ro ? 'Unde' : 'Hol'}</dt><dd>{contact.street[lang]}, {ro ? 'Târgu Mureș' : 'Marosvásárhely'}. <a href={contact.map}>{ro ? 'Caută adresa pe hartă' : 'A cím keresése a térképen'}</a></dd></div>
          <div><dt>{ro ? 'Rezervări' : 'Jegyfoglalás'}</dt><dd><a href={`tel:${contact.booking.tel}`}>{contact.booking.label}</a>, {ro ? 'de luni până vineri, 8:00⁠–⁠16:00' : 'hétköznap 8–16 óra között'}</dd></div>
          <div><dt>{ro ? 'Prețuri 2026–2027' : 'Jegyárak, 2026–2027'}</dt><dd>{ro
            ? `${prices.rows[0].adult} lei adulți, ${prices.rows[0].senior} lei pensionari, ${prices.rows[0].pupil} lei elevi și studenți, la spectacolele din oraș; premierele costă mai mult. `
            : `Felnőtt ${prices.rows[0].adult} lej, nyugdíjas ${prices.rows[0].senior} lej, diák ${prices.rows[0].pupil} lej a városi előadásokra; a bemutatók drágábbak. `}<a href={href('tickets', lang)}>{ro ? 'Toate prețurile' : 'Minden jegyár'}</a></dd></div>
        </dl>
      </section>
    </>
  )
}
