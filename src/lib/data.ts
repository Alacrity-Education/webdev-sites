/** Content from content/, read at build time (server only). */
import fs from 'node:fs'
import path from 'node:path'

import type { MenuItem } from '@/components/SiteMenu'

const read = <T>(file: string) => JSON.parse(fs.readFileSync(path.join(process.cwd(), 'content/globals', file), 'utf8')) as T

type Link = { label: string; href: string }
export type WashZone = 'jet' | 'exterior' | 'interior' | 'motor' | 'tapiterie' | 'caroserie'
export type Wash = {
  id: WashZone
  name: string
  short: string
  steps: string[]
  intro?: string
  note?: string
  booking?: boolean
  duration?: string
}

/** Digits and "nr. 67" stay on one line. */
const keep = (s: string) => s.replace(/(\d) (?=\d)/g, '$1 ').replace('nr. ', 'nr. ')

const raw = read<{
  name: string
  legalName: string
  phone: Link
  phoneFax: Link
  email: string
  workPoint: string
  seat: string
  city: string
  register: string
  taxId: string
  map: string
  official: string
}>('company.json')

export const company = {
  ...raw,
  phone: { ...raw.phone, label: keep(raw.phone.label) },
  phoneFax: { ...raw.phoneFax, label: keep(raw.phoneFax.label) },
  workPoint: keep(raw.workPoint),
}
export const menu = read<{ items: MenuItem[] }>('header.json').items
export const wash = read<Wash[]>('wash.json')
