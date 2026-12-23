import type { Category, Model } from '@/types'

/** "Stejar" + "F5056" -> "Stejar, cod F5056" */
export const modelName = (m: Model) => (m.code ? `${m.name}, cod ${m.code}` : m.name)

/** Address of a model inside its page: #granit-g-154 */
export const modelId = (category: Pick<Category, 'id'>, m: Model) =>
  `${category.id}-${modelName(m)}`
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

/** An e-mail with the questions already written. */
export const offerMail = (email: string, product = '') =>
  `mailto:${email}?subject=${encodeURIComponent(product ? `Cerere de ofertă: ${product}` : 'Cerere de ofertă')}&body=${encodeURIComponent(
    [`Produs: ${product}`, 'Cantitate:', 'Dimensiuni:', 'Locul livrării:', 'Telefonul dumneavoastră:'].join('\r\n'),
  )}`
