import type { Metadata } from 'next'
import type { ReactNode } from 'react'

import meniu from '../../content/meniu.json'

export const OFICIAL = 'https://pnportiledefier.ro/'
export const TEL = '0252 360 511'
export const EMAIL = 'parc@drobeta.rosilva.ro'
export const of = (p: string) => OFICIAL + p

type L = { label: string; href: string; external?: boolean }
export const MENIU = meniu as { label: string; children: L[] }[]

export const meta = (title: string, description: string): Metadata => ({
  title: `${title} | Parcul Natural Porțile de Fier`,
  description,
  openGraph: { title, description, locale: 'ro_RO', type: 'website', images: ['/images/cazanele-dunarii-900.webp'] },
})

/** Link către un document sau o pagină din afara acestui site. */
export function Ext({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} className="ext">
      {children}
      <span aria-hidden="true">{'\u00a0↗'}</span>
      <span className="ascuns"> (pe alt site)</span>
    </a>
  )
}

export const Tel = () => <a href="tel:+40252360511" className="nowrap">{TEL}</a>

/** Informație pe care numai administrația parcului o poate completa. */
export function Lipsa({ children }: { children: ReactNode }) {
  return (
    <p className="lipsa">
      <strong>De completat de administrația parcului:</strong> {children}
    </p>
  )
}

export function Nota({ titlu, children }: { titlu: string; children: ReactNode }) {
  return (
    <aside className="nota">
      <strong className="nota-titlu">{titlu}</strong>
      {children}
    </aside>
  )
}

const CULORI: Record<string, string> = { rosu: '#d3222a', galben: '#ffd800', albastru: '#0068b0' }

/** Marcajul de pe traseu, așa cum apare pe copaci și pe pietre. */
export function Marcaj({ forma, culoare, marcaj, mare }: { forma: string; culoare: string; marcaj?: string; mare?: boolean }) {
  const f = CULORI[culoare]
  return (
    <svg className={mare ? 'marcaj marcaj-mare' : 'marcaj'} viewBox="0 0 48 48" role={marcaj ? 'img' : undefined} aria-label={marcaj && `Marcaj: ${marcaj}`} aria-hidden={marcaj ? undefined : true}>
      <rect x="1" y="1" width="46" height="46" rx="4" fill="#fff" stroke="#7d93a1" strokeWidth="1.5" />
      {forma === 'triunghi' && <path d="M24 9 41 38H7Z" fill={f} />}
      {forma === 'cerc' && <circle cx="24" cy="24" r="14.5" fill={f} />}
      {forma === 'banda' && <rect x="17" y="6" width="14" height="36" fill={f} />}
    </svg>
  )
}

export function Foto({ src, w, h, alt, legenda, eager }: { src: string; w: number; h: number; alt: string; legenda?: string; eager?: boolean }) {
  const img = <img src={src.startsWith('/') ? src : of(src)} width={w} height={h} alt={alt} loading={eager ? 'eager' : 'lazy'} />
  return legenda ? (
    <figure className="foto">
      {img}
      <figcaption>{legenda}</figcaption>
    </figure>
  ) : (
    <div className="foto">{img}</div>
  )
}

const curat = (h: string) => h.replace(/#.*$/, '')

/** Pagină interioară: titlu, conținut și meniul secțiunii, ca pe site-ul actual. */
export function Pagina({ cale, titlu, intro, sursa, children, lata }: { cale: string; titlu: string; intro?: ReactNode; sursa?: [string, string][]; children: ReactNode; lata?: boolean }) {
  const grup = MENIU.find((g) => g.children.some((c) => curat(c.href) === cale)) ?? MENIU.find((g) => g.children.some((c) => c.href !== '/' && cale.startsWith(curat(c.href) + '/')))
  return (
    <main id="continut" className="pagina cadru">
      {grup && (
        <nav className="sectiune" aria-label={`Pagini din secțiunea ${grup.label}`}>
          <p>{grup.label}</p>
          <ul>
            {grup.children.map((c) => (
              <li key={c.label}>
                {c.external ? <Ext href={c.href}>{c.label}</Ext> : <a href={c.href} aria-current={c.href === cale ? 'page' : undefined}>{c.label}</a>}
              </li>
            ))}
          </ul>
        </nav>
      )}
      <article className={lata ? 'text lat' : 'text'}>
        <h1>{titlu}</h1>
        {intro && <p className="intro">{intro}</p>}
        {children}
        {sursa && (
          <p className="sursa">
            Sursa:{' '}
            {sursa.map(([t, u], i) => (
              <span key={u}>
                {i > 0 && ', '}
                <Ext href={of(u)}>{t}</Ext>
              </span>
            ))}
            . Consultat la 22 decembrie 2026.
          </p>
        )}
      </article>
    </main>
  )
}
