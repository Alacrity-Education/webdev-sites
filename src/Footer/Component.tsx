import React from 'react'
import { A, joined, Paragraphs } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Nav } from '@/Header/Component'
import type { Media } from '@/types'
import { OFFICIAL_ADDRESS } from '@/utilities/siteMetadata'

type FooterData = { name: string; motto: string; address: string[]; notice: string; funding: { text: string; image: Media } }

/** The funding line, contact, the menu's groups and the notice that the site is unofficial. */
export async function Footer() {
  const [f, nav] = await Promise.all([getGlobal<FooterData>('footer'), getGlobal<Nav>('header')])
  return (
    <footer>
      <div className="funding">
        <div className="wrap">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt={f.funding.image.alt} height={f.funding.image.height} loading="lazy" src={f.funding.image.url} width={f.funding.image.width} />
          <p>{joined(f.funding.text)}</p>
        </div>
      </div>
      <div className="site-footer">
        <div className="wrap">
          <div className="footer-grid">
            <div className="footer-brand">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img alt="" height={112} src="/favicon.svg" width={112} />
              <p>{f.motto}</p>
            </div>
            <address>
              <h2>{f.name}</h2>
              <Paragraphs text={f.address} />
            </address>
            <nav aria-label="Pagini">
              <ul>
                {nav.items.map((l) => (
                  <li key={l.label}>
                    {l.children ? (
                      <>
                        <span>{l.label}</span>
                        <ul>
                          {l.children.map((c) =>
                            'href' in c ? (
                              <li key={c.href}>
                                <A href={c.href}>{c.label}</A>
                              </li>
                            ) : null,
                          )}
                        </ul>
                      </>
                    ) : (
                      <A href={l.href!}>{l.label}</A>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          </div>
          {/* The address stays plain text, without a link. */}
          <p className="footer-notice">
            {f.notice} {OFFICIAL_ADDRESS}
          </p>
        </div>
      </div>
    </footer>
  )
}
