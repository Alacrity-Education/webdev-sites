import React from 'react'

import { resolveLinkHref } from '@/components/Link'
import type { Header as HeaderType } from '@/payload-types'
import { getCachedGlobal } from '@/utilities/getGlobals'

import { HeaderClient } from './Component.client'

/** Links come from content/globals/header.json; `highlightButton` is the pill at the end. */
export async function Header() {
  const header = (await getCachedGlobal('header', 1)()) as HeaderType
  const linkuri = [...(header.navItems ?? []).map((i) => i.link), header.highlightButton?.link]
    .filter((l) => !!l)
    .map((l) => ({ href: resolveLinkHref(l) ?? '/', label: l.label ?? '' }))
  return <HeaderClient linkuri={linkuri} />
}
