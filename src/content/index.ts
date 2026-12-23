import type { PageKey } from '@/lib/routes'
import { en } from './en'
import { hu } from './hu'
import { ro } from './ro'

type Pair = [string, string]
export type OrderTexts = Record<'size' | 'placeholder' | 'region' | 'one' | 'many' | 'send' | 'copy' | 'copied' | 'clear' | 'subject' | 'greeting', string>
export type Texts = {
  ui: Record<'skip' | 'languages' | 'home' | 'homeLabel' | 'call' | 'footerMenu' | 'disclaimer' | 'notFound' | 'notFoundText' | 'map' | 'mapAlt' | 'mapCredit', string> & {
    menu: { nav: string; open: string; close: string; external: string }
    mapLabels: Record<'north' | 'south' | 'street' | 'centre' | 'station', string>
  }
  meta: Partial<Record<PageKey, { title: string; description: string }>>
  home: {
    title: string
    lead: string
    all: string
    rack: string
    yard: { title: string; text: string; link: string }
    brands: { title: string; items: Pair[]; note: string }
    visit: string
  }
  about: { title: string; text: string[]; mission: { title: string; quote: string }; facts: Pair[]; certificate: string; photos: string }
  products: { title: string; lead: string; note: string; order: OrderTexts }
  contact: {
    title: string
    lead: string
    phone: string
    mobile: string
    email: string
    address: string
    hours: string
    hoursText: string
    ask: { title: string; items: string[]; link: string }
    way: { title: string; items: Pair[] }
    missing: { title: string; items: string[] }
  }
}

export const texts = { ro, hu, en }
