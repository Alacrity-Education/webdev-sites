import type { Lang, PageKey } from '@/lib/routes'
import { About } from './About'
import { Contact } from './Contact'
import { English } from './English'
import { Home } from './Home'
import { Products } from './Products'

const views = { home: Home, about: About, products: Products, contact: Contact }

export const render = (lang: Lang, key: PageKey) => {
  if (lang === 'en') return <English />
  const View = views[key]
  return <View lang={lang} />
}
