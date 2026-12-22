import type { ImageKey } from '@content/images'
import { BRANDS } from '@content/images'
import { words } from '@content/site'
import { ContactRows, Img, Mail, Tel } from '@/components/Bits'
import { Scene } from '@/components/Scene'
import { href, type Lang, type PageKey } from '@/site/routes'

const TILES: [PageKey, ImageKey][] = [['tiltTurn', 'gear'], ['liftSlide', 'terrace'], ['entrance', 'lockPoints'], ['weatherBars', 'barTile']]

export function Home({ lang }: { lang: Lang }) {
  const w = words(lang)
  return (
    <>
      <div className="hero wrap">
        <h1>{w.homeTitle}</h1>
        <div>
          <p className="lead">{w.homeLead}</p>
          <p className="actions"><Tel className="btn" /><a className="btn btn-line" href={href('products', lang)}>{w.allProducts}</a></p>
        </div>
      </div>
      <Scene lang={lang} />
      <section className="wrap band">
        <h2>{w.featured}</h2>
        <ul className="tiles">
          {TILES.map(([key, img], i) => (
            <li key={key}>
              <a href={href(key, lang)}>
                <span className="tile-pic"><Img name={img} lang={lang} alt="" /></span>
                <strong>{w.tiles[i]![0]}</strong>
              </a>
              <p>{w.tiles[i]![1]}</p>
            </li>
          ))}
        </ul>
      </section>
      <section className="pale">
        <div className="wrap band two">
          <div>
            <h2>{w.visit}</h2>
            <ContactRows lang={lang} />
            <p className="actions"><Mail className="btn btn-line" subject={w.askSubject}>{w.writeUs}</Mail></p>
          </div>
          <div>
            <h2>{w.shopTitle}</h2>
            <p>{w.shopIntro}</p>
            <ul className="list">{w.shop.map((s) => <li key={s}>{s}</li>)}</ul>
            <p><a href={href('about', lang)}>{w.about}</a></p>
          </div>
        </div>
      </section>
      <section className="wrap band">
        <h2>{w.brands}</h2>
        <ul className="brands">{BRANDS.map((b) => <li key={b.name}><img src={b.src} width={b.w} height={b.h} alt={b.name} loading="lazy" /></li>)}</ul>
        <p className="note">{w.brandsNote}</p>
      </section>
    </>
  )
}
