/**
 * The catalogue as published on http://rianacom.ro/, photos on white first, unnamed colours last.
 * No prices: the current ones are given by phone. Names keep the firm's spelling.
 */
export type Product = {
  slug: string
  name: string
  /** Address on the official site. */
  source: string
  kind: 'sicriu' | 'respeta'
  /** One line for the card. */
  short: string
  text: string[]
  facts: [label: string, value: string][]
  photos: string[]
  /** Another listing that can be confused with this one. */
  see?: string
  /** Photos on a white background are shown whole on cards; the others fill the frame. */
  cut?: boolean
  /** The photo for the card, if not the first one. */
  card?: string
  /** Long, low photos are shown whole too, on the colour of the ground in the picture. */
  strip?: string
  /** The coffin stands at the bottom of the photo: cut the card from the top only. */
  low?: boolean
}

const EQUIPPED = 'Sicriu complet echipat.'

export const COFFINS: Product[] = [
  {
    slug: 'sicriu-a-hex', name: 'Sicriu A hex.', source: '/sicriu-a-hex/10.htm', kind: 'sicriu',
    short: 'Esență de lemn: fag.', text: [EQUIPPED], facts: [['Lemn', 'fag']], photos: ['a-hex-1'], cut: true,
  },
  {
    slug: 'sicriu-a-dr', name: 'Sicriu A dr.', source: '/sicriu-a-dr/9.htm', kind: 'sicriu',
    short: 'Fag. Două culori: vișiniu și natur.', text: [EQUIPPED],
    facts: [['Lemn', 'fag'], ['Culori', 'vișiniu, natur']], photos: ['a-dr-1'], cut: true,
  },
  {
    slug: 'sicriu-dg-ci', name: 'Sicriu DG C+I', source: '/sicriu-dg-ci/11.htm', kind: 'sicriu',
    short: 'Paulownia. Alb, negru, mahon, maro, natur.', text: [EQUIPPED],
    facts: [['Lemn', 'paulownia'], ['Culori', 'alb, negru, mahon, maro, natur']], photos: ['dg-1'], cut: true,
  },
  {
    slug: 'sicriu-kupola-stejar', name: 'Sicriu Kupola Stejar', source: '/sicriu-kupola-stejar/7.htm', kind: 'sicriu',
    short: 'Marca Kupola Stejar.', text: [EQUIPPED, 'În catalogul oficial, modelul apare și cu numele „Sicriu Kupola”.'],
    facts: [['Marcă', 'Kupola Stejar']], photos: ['kupola-stejar-1', 'kupola-stejar-2'], cut: true,
  },
  {
    slug: 'sicriu-stejar-degrade', name: 'Sicriu Stejar Degrade', source: '/sicriu-stejar-degrade/8.htm', kind: 'sicriu',
    short: 'Lemnul și culorile nu sunt publicate.', text: [EQUIPPED], facts: [], photos: ['stejar-degrade-1'], cut: true,
  },
  {
    slug: 'sicriu-kupola-economica', name: 'Sicriu Kupola economică', source: '/sicriu-kupola-economica/12.htm', kind: 'sicriu',
    short: 'Culori: vișiniu, natur, maro.', text: [EQUIPPED],
    facts: [['Culori', 'vișiniu, natur, maro']], photos: ['kupola-ec-1'], see: 'sicriu-kupola-economica-trei-nuante', cut: true,
  },
  {
    slug: 'sicriu-kupola-economica-trei-nuante', name: 'Sicriu Kupola economică în trei nuanțe', source: '/sicriu-kupola-economica/19.htm', kind: 'sicriu',
    short: 'Stejar deschis, stejar închis, vișiniu.', text: [EQUIPPED],
    facts: [['Nuanțe', 'stejar deschis, stejar închis, vișiniu']], photos: ['kupola-nuante-1', 'kupola-nuante-2', 'kupola-nuante-3'],
    see: 'sicriu-kupola-economica', low: true,
  },
  {
    slug: 'sicriu-hexagonal-ci', name: 'Sicriu Hexagonal C+I', source: '/sicriu-hexagonal-ci/25.htm', kind: 'sicriu',
    short: 'Cinci culori: alb, negru, mahon, maro, natur.', text: [EQUIPPED],
    facts: [['Culori', 'alb, negru, mahon, maro, natur']], photos: ['hexagonal-1', 'hexagonal-2'],
  },
  {
    slug: 'sicriu-milano', name: 'Sicriu Milano', source: '/sicriu-milano/24.htm', kind: 'sicriu',
    short: 'Trei nuanțe: stejar închis, stejar deschis, maro.', text: [EQUIPPED],
    facts: [['Nuanțe', 'stejar închis, stejar deschis, maro']], photos: ['milano-1'],
  },
  {
    slug: 'sicriu-cu-sculptura-cruce-ondulata', name: 'Sicriu cu Sculptură Cruce Ondulată', source: '/sicriu-cu-sculptura-cruce-ondulata/22.htm', kind: 'sicriu',
    short: 'Se oferă în trei nuanțe.', text: [EQUIPPED, 'Se oferă în trei nuanțe diferite. Pagina oficială nu le numește: întrebați la telefon.'],
    facts: [], photos: ['cruce-ondulata-1'],
  },
  {
    slug: 'sicriu-cu-sculptura-cruce-mare', name: 'Sicriu cu Sculptură Cruce Mare', source: '/sicriu-cu-sculptura-cruce-mare/21.htm', kind: 'sicriu',
    short: 'Se oferă în trei nuanțe.', text: [EQUIPPED, 'Se oferă în trei nuanțe diferite. Pagina oficială nu le numește: întrebați la telefon.'],
    facts: [], photos: ['cruce-mare-1'],
  },
  {
    slug: 'sicriu-economic-c-4-drept', name: 'Sicriu Economic C 4 Drept', source: '/sicriu-economic-c-4-drept/29.htm', kind: 'sicriu',
    short: 'Fag. Două nuanțe: închis și deschis.', text: ['Sicriu complet echipat, fabricat din lemn natur.'],
    facts: [['Lemn', 'fag'], ['Nuanțe', 'închis, deschis']], photos: ['c4-drept-1', 'c4-drept-2'],
  },
  {
    slug: 'sicriu-oct', name: 'Sicriu OCT', source: '/sicriu-oct/6.htm', kind: 'sicriu',
    short: 'Octogonal, cu două capace. Patru culori.', text: ['Sicriu octogonal, complet echipat, cu două capace.'],
    facts: [['Culori', 'alb, vișiniu, natur deschis, natur închis']],
    photos: ['oct-1', 'oct-2', 'oct-3', 'oct-5', 'oct-4', 'oct-6', 'oct-7', 'oct-8'],
    card: 'oct-3', strip: '#617680',
  },
  {
    slug: 'boston-american-zinc', name: 'Boston American Zinc', source: '/boston-american-zinc/13.htm', kind: 'sicriu',
    short: 'Sicriu complet din metal, cu poziție ajustabilă.', text: ['Sicriu complet din metal. Poziția persoanei decedate se poate ajusta.'],
    facts: [['Material', 'metal']], photos: ['boston-1', 'boston-2', 'boston-3'],
    strip: '#5c5d59',
  },
  {
    slug: 'sicriu-b', name: 'Sicriu B C+I', source: '/poze-2020/32.htm', kind: 'sicriu',
    short: 'Lemnul și culorile nu sunt publicate.', text: [EQUIPPED], facts: [], photos: ['b-1'],
    strip: '#9a9b9d',
  },
  {
    slug: 'sicriu-cruce-aplicata', name: 'Sicriu Cruce aplicată', source: '/poze-2020/32.htm', kind: 'sicriu',
    short: 'Lemnul și culorile nu sunt publicate.', text: [EQUIPPED], facts: [], photos: ['cruce-aplicata-1'],
    strip: '#8d8e8b',
  },
  {
    slug: 'sicriu-q', name: 'Sicriu Q', source: '/sicriu-q/31.htm', kind: 'sicriu',
    short: 'Lemnul și culorile nu sunt publicate.', text: [EQUIPPED], facts: [], photos: ['q-1'],
    strip: '#5f605d',
  },
]

const PIECES = 'ladă, pernă, husă pentru capac, voal și cearceaf mic (pânză de ochi)'
const FEWER = 'Dacă vă trebuie mai puține piese, spuneți când comandați ce nu doriți.'

export const LININGS: Product[] = [
  {
    slug: 'respeta-ada-satin', name: 'Respeta Ada satin', source: '/respeta-ada-satin/4.htm', kind: 'respeta', cut: true,
    short: 'Cinci piese, pentru sicrie în 4 colțuri. Se poate comanda și pentru 6 colțuri.', text: [FEWER],
    facts: [['Piese', PIECES], ['Potrivită pentru', 'sicrie în 4 colțuri'], ['Se poate comanda și pentru', 'sicrie în 6 colțuri']],
    photos: ['ada-1', 'ada-2'],
  },
  {
    slug: 'respeta-alpin-dantela', name: 'Respeta Alpin Dantelă', source: '/respeta-alpin-dantela/5.htm', kind: 'respeta', cut: true,
    short: 'Cinci piese, pentru sicrie în 6 colțuri. Se poate comanda și pentru 4 colțuri.', text: [FEWER],
    facts: [['Piese', PIECES], ['Potrivită pentru', 'sicrie în 6 colțuri'], ['Se poate comanda și pentru', 'sicrie în 4 colțuri']],
    photos: ['alpin-1', 'alpin-2'],
  },
]

export const PRODUCTS = [...COFFINS, ...LININGS]
export const product = (slug: string): Product => {
  const p = PRODUCTS.find((x) => x.slug === slug)
  if (!p) throw new Error(`No product "${slug}"`)
  return p
}

/** The list "Oferte speciale" of the official site, in its order. */
export const OFFERS = ['boston-american-zinc', 'sicriu-a-dr', 'sicriu-a-hex', 'sicriu-dg-ci', 'sicriu-kupola-economica', 'sicriu-kupola-stejar', 'sicriu-oct', 'sicriu-stejar-degrade']
/** "Lichidări de stoc" */
export const CLEARANCE = ['boston-american-zinc']
/** "Top vânzări", on the official home page. */
export const TOP_SALES = ['sicriu-hexagonal-ci', 'sicriu-dg-ci', 'sicriu-cu-sculptura-cruce-ondulata']

/** Handles as they are seen on the coffins of the catalogue. */
export const HANDLES: [photo: string, slug: string][] = [
  ['maner-a-hex', 'sicriu-a-hex'], ['maner-kupola-stejar', 'sicriu-kupola-stejar'], ['maner-stejar-degrade', 'sicriu-stejar-degrade'],
  ['maner-hexagonal', 'sicriu-hexagonal-ci'], ['maner-oct', 'sicriu-oct'], ['maner-boston', 'boston-american-zinc'],
]
