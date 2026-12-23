import type { ReactNode } from 'react'

import { desks, type Desk } from '@content/company'
import type { Photo } from '@content/photos'
import { paths, tr, type Lang } from '@/site/lang'

export const nb = (s: string) => s.replaceAll(' ', ' ')
/** 0721 328 757 on Romanian pages, +40 721 328 757 on English ones. */
export const phoneText = (n: string, lang: Lang) => nb(lang === 'ro' ? n : `+40 ${n.slice(1)}`)
export const Tel = ({ n, lang, className = 'tel' }: { n: string; lang: Lang; className?: string }) => (
  <a className={className} href={`tel:+4${n.replaceAll(' ', '')}`}>{phoneText(n, lang)}</a>
)
export const Mail = ({ to }: { to: string }) => <a className="mail" href={`mailto:${to}`}>{to}</a>

export const Pic = ({ photo, lang, eager, className }: { photo: Photo; lang: Lang; eager?: boolean; className?: string }) => (
  <img
    className={className} src={photo.url} width={photo.width} height={photo.height} alt={photo[lang]}
    loading={eager ? 'eager' : 'lazy'} style={photo.focus ? { objectPosition: photo.focus } : undefined}
  />
)

/** Something the company has not published. */
export const Gap = ({ lang, children }: { lang: Lang; children: ReactNode }) => (
  <p className="gap"><strong>{tr(lang)('De completat de firmă:', 'To be completed by the company:')}</strong> {children}</p>
)

const draft = (to: string, subject: string, lines: string[]) =>
  `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.map((l) => `${l}: `).join('\r\n'))}`

const deskText = (desk: Desk, lang: Lang) => {
  const t = tr(lang)
  return {
    transport: {
      need: t('Aveți marfă de trimis?', 'Goods to send?'), title: t('Transport', 'Transportation'),
      role: t('director transport', 'transport manager'), page: paths.transport[lang], more: t('Despre transport', 'About transportation'),
      subject: t('Cerere de transport', 'Transport enquiry'),
      ask: t(['De unde', 'Până unde', 'Marfa', 'Greutate și volum', 'Data încărcării', 'Telefon'], ['From', 'To', 'Goods', 'Weight and volume', 'Loading date', 'Phone']),
    },
    service: {
      need: t('Camionul are nevoie de reparații?', 'Truck in need of repair?'), title: t('Service', 'Truck service'),
      role: t('manager service', 'service manager'), page: paths.service[lang], more: t('Ce reparăm', 'What we repair'),
      subject: t('Programare la service', 'Service appointment'),
      ask: t(['Marca și modelul', 'Camion sau semiremorcă', 'Problema', 'Când puteți veni', 'Telefon'], ['Make and model', 'Truck or trailer', 'Problem', 'When you can come', 'Phone']),
    },
    parts: {
      need: t('Căutați o piesă?', 'Looking for a part?'), title: t('Piese', 'Auto parts'),
      role: t('aprovizionare', 'supply'), page: paths.shop[lang], more: t('Magazinul de piese', 'The parts store'),
      subject: t('Cerere de piese', 'Parts enquiry'),
      ask: t(['Piesa sau codul', 'Marca și modelul vehiculului', 'Bucăți', 'Telefon'], ['Part or part number', 'Vehicle make and model', 'Quantity', 'Phone']),
    },
  }[desk]
}

/**
 * A department's sign, after the roadside sign in front of the building:
 * white capitals on a flat colour, with one white line across. Blue for transport, as on the trailers.
 */
export const Sign = ({ desk, lang, as: H = 'h2', link, need }: { desk: Desk; lang: Lang; as?: 'h2' | 'h3'; link?: boolean; need?: boolean }) => {
  const t = tr(lang)
  const d = desks[desk]
  const x = deskText(desk, lang)
  return (
    <div className="sign" data-desk={desk}>
      {need && <p className="sign-need">{x.need}</p>}
      <H className="sign-title">{x.title}</H>
      <p className="sign-who">{d.name ? <>{d.name}, {x.role}</> : t('Aprovizionare piese', 'Parts supply')}</p>
      <Tel n={d.phone} lang={lang} className="sign-tel" />
      <p className="sign-links">
        <a href={draft(d.email, x.subject, x.ask)}>{t('Scrieți un e-mail', 'Write an e-mail')}</a>
        {link && <a href={x.page}>{x.more}</a>}
      </p>
    </div>
  )
}

/** Title, a short lead and the two-column body of every inner page: text left, sign right. */
export const Inner = ({ title, lead, desk, lang, side, children }: {
  title: string; lead: ReactNode; desk?: Desk; lang: Lang; side?: ReactNode; children: ReactNode
}) => (
  <div className="wrap inner" data-plain={!desk || undefined}>
    <div className="inner-head">
      <h1>{title}</h1>
      <p className="lead">{lead}</p>
    </div>
    {desk && <aside className="inner-side"><Sign desk={desk} lang={lang} />{side}</aside>}
    <div className="inner-body">{children}</div>
  </div>
)

export const Offer = ({ lang, href }: { lang: Lang; href: string }) => {
  const t = tr(lang)
  return (
    <section id={t('oferta', 'offer')}>
      <h2>{t('Oferta lunii', 'Offer of the month')}</h2>
      <p>{t('Pentru promoțiile și prețurile de acum, sunați la piese: ', 'For current offers and prices, call the parts desk: ')}<Tel n={desks.parts.phone} lang={lang} />.</p>
      <p><a href={href}>{t('Promoții din iarna 2013 (PDF)', 'Winter 2013 offers (PDF, in Romanian)')}</a>{t(', păstrate ca arhivă. Prețurile din document nu mai sunt valabile.', ', kept as an archive. The prices in the document no longer apply.')}</p>
    </section>
  )
}

/** The second person named for parts. */
export const PartsSide = ({ lang }: { lang: Lang }) => (
  <div className="side-note"><p>{desks.service.name}, {tr(lang)('manager service', 'service manager')}<br /><Tel n={desks.service.phone} lang={lang} /><br /><Mail to={desks.service.email} /></p></div>
)
