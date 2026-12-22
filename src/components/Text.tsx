import React from 'react'
import type { Site, Texts } from '@/types'
import { tel } from '@/utilities/phone'

/** Browsers break "într-o" after the hyphen; a word joiner keeps short pairs together. */
export const joined = (s: string) =>
  s
    .replace(/(\d)–(?=\d)/g, '$1⁠–⁠')
    .replace(/(\p{L}{1,5})-(?=\p{L}{1,4}(?!\p{L}))/gu, '$1-⁠')
    .replace(/(nr\.|\d) (?=\d|lei|Lei|g(?!\p{L})|ml|de lei)/gu, '$1 ')

/** A link to another website, with an arrow and a hidden note. */
export const Ext: React.FC<{ href: string; t: Texts; className?: string; children: React.ReactNode }> = ({ href, t, className, children }) => (
  <a className={className} href={href}>
    {children}
    <span aria-hidden="true" className="ext">
      {'⁠ ↗'}
    </span>
    <span className="sr"> ({t.ui.external})</span>
  </a>
)

export const PhoneIcon: React.FC = () => (
  <svg aria-hidden="true" height="22" viewBox="0 0 24 24" width="22">
    <path
      d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"
      fill="currentColor"
    />
  </svg>
)

/** The number people order at. */
export const CallButton: React.FC<{ site: Site; t: Texts; className?: string }> = ({ site, t, className = 'btn' }) => (
  <a className={className} href={tel(site.phone)}>
    <PhoneIcon />
    <span className="sr">{t.ui.order}: </span>
    <span className="nowrap">{site.phone}</span>
  </a>
)
