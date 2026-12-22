import cercuriJson from '../../content/cercuri.json'

export type Domeniu = 'arta' | 'muzica' | 'dans' | 'stiinta'
export type Loc = 'satu-mare' | 'negresti-oas' | 'tasnad'
export const ZILE = ['L', 'Ma', 'Mi', 'J', 'V', 'S'] as const
export type Zi = (typeof ZILE)[number]
export const NUME_ZI: Record<Zi, string> = { L: 'Luni', Ma: 'Marți', Mi: 'Miercuri', J: 'Joi', V: 'Vineri', S: 'Sâmbătă' }

/** One club, as in content/cercuri.json. A session is written "15-16.30|group". */
export type Cerc = {
  id: string
  nume: string
  loc: Loc
  domeniu: Domeniu
  profesor: string
  grupe: string | null
  orar: Partial<Record<Zi, string[]>> | null
  poza?: number
  poza2?: number
  nota?: string
  descriere?: string[]
  lista?: { titlu: string; puncte: string[] }
  pdf?: string
  sursa?: string
  link?: { label: string; url: string }
}

export const cercuri = cercuriJson as unknown as Cerc[]

export const DOMENII: { id: Domeniu; nume: string }[] = [
  { id: 'arta', nume: 'Artă și atelier' },
  { id: 'muzica', nume: 'Muzică' },
  { id: 'dans', nume: 'Dans' },
  { id: 'stiinta', nume: 'Știință, tehnică și limbi' },
]

export const LOCURI: { id: Loc; nume: string; unde: string }[] = [
  { id: 'satu-mare', nume: 'Satu Mare', unde: 'Palatul Copiilor' },
  { id: 'negresti-oas', nume: 'Negrești-Oaș', unde: 'Clubul Copiilor' },
  { id: 'tasnad', nume: 'Tășnad', unde: 'Clubul Copiilor' },
]

const ora = (s: string) => {
  const [h, m = '00'] = s.split('.')
  return `${h}:${m}`
}

/** "15-16.30|5–7 ani" -> { ore: "15:00–16:30", grupa: "5–7 ani", start: 15 } */
export const sedinta = (s: string) => {
  const [interval, grupa = ''] = s.split('|') as [string, string?]
  const [a, b] = interval.split('-') as [string, string]
  return { ore: `${ora(a)}–${ora(b)}`, grupa, start: Number(a.replace('.', '')) * (a.includes('.') ? 1 : 100) }
}

/** "1 cerc", "3 cercuri", "22 de cercuri" */
export const cate = (n: number) => (n === 1 ? '1 cerc' : `${n}${n >= 20 ? ' de' : ''} cercuri`)
