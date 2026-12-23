import type { Category, Model } from '@/types'

/** "Stejar" + "F5056" -> "Stejar, cod F5056" */
export const modelName = (m: Model) => (m.code ? `${m.name}, cod ${m.code}` : m.name)

const slug = (c: Pick<Category, 'id'>, m: Model) =>
  `${c.id}-${modelName(m)}`
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

/** Address of a model inside its page: #granit-g-154. The second model with the same name gets "-2". */
export const modelId = (c: Category, m: Model) => {
  const before = c.models.slice(0, c.models.indexOf(m)).filter((x) => slug(c, x) === slug(c, m)).length
  return before ? `${slug(c, m)}-${before + 1}` : slug(c, m)
}

/** How a model is called in a list of all models and in a request. A sample has no model name, so it says so. */
export const listName = (m: Model) => (m.sample ? `Mostră fără nume de model: ${m.name}` : modelName(m))

/** An e-mail with the questions already written. */
export const offerMail = (email: string, product = '') =>
  `mailto:${email}?subject=${encodeURIComponent(product ? `Cerere de ofertă: ${product}` : 'Cerere de ofertă')}&body=${encodeURIComponent(
    [`Produs: ${product}`, 'Cantitate:', 'Dimensiuni:', 'Locul livrării:', 'Telefonul dumneavoastră:'].join('\r\n'),
  )}`
