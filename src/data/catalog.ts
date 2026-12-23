/** Brands and kinds of work, in the order of the original menu and of the side list. */
export const BRANDS: Record<string, string> = { claas: 'CLAAS', lemken: 'LEMKEN', amazone: 'AMAZONE', 'maschio-gaspardo': 'Maschio-Gaspardo' }

export const CATEGORIES: { id: string; label: string }[] = [
  { id: 'grape-cu-discuri', label: 'Grape cu discuri' },
  { id: 'pluguri', label: 'Pluguri' },
  { id: 'scarificatoare', label: 'Scarificatoare' },
  { id: 'semanatori-plante-paioase', label: 'Semănători plante păioase' },
  { id: 'semanatori-plante-prasitoare', label: 'Semănători plante prășitoare' },
  { id: 'imprastiat-ingrasaminte', label: 'Mașini de împrăștiat îngrășăminte' },
  { id: 'protectia-plantelor', label: 'Protecția plantelor' },
  { id: 'cultivatoare-cu-fertilizare', label: 'Cultivatoare cu fertilizare' },
]

export const categoryLabel = (id: string) => CATEGORIES.find((c) => c.id === id)!.label
export const machineHref = (m: { brand: string; slug: string }) => `/utilaje/${m.brand}/${m.slug}`
