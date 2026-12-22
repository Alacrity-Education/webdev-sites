'use client'
import React from 'react'
import { usePathname } from 'next/navigation'
import { PAIRS } from '../facts'

/** Leads to the same page in the other language, or to the closest one above it. */
export function LangSwitch({ lang }: { lang: 'ro' | 'en' }) {
  const path = (usePathname() ?? '/').replace(/\/$/, '') || '/'
  const bare = (s: string) => s.replace(/#.*/, '')
  let to = lang === 'ro' ? '/en' : '/'
  if (lang === 'ro') {
    const hit = PAIRS.find(([ro]) => ro === path) ?? PAIRS.find(([ro]) => ro !== '/' && path.startsWith(`${ro}/`))
    if (hit) to = hit[1]
    const m = path.match(/^\/(proiecte|specii-cheie)\/(.+)$/)
    if (m) to = `${m[1] === 'proiecte' ? '/en/projects' : '/en/key-species'}#${m[2]}`
  } else {
    const hit = PAIRS.find(([, en]) => en === path) ?? PAIRS.find(([, en]) => bare(en) === path)
    if (hit) to = hit[0]
  }
  return lang === 'ro' ? (
    <a className="lang" href={to} hrefLang="en" lang="en">
      English
    </a>
  ) : (
    <a className="lang" href={to} hrefLang="ro" lang="ro">
      Română
    </a>
  )
}
