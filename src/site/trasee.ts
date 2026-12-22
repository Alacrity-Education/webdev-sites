import date from '../../content/trasee.json'

export type Traseu = {
  nr: number; slug: string; nume: string; lungime: string; durata: string; ore: number
  forma: string; culoare: string; marcaj: string; harta: string; acces: string; zona: string
  intro: string; text: string[]; efort: string; note: string[]
  iesire: boolean; bicicleta: boolean; circuit: boolean
}
export const TRASEE = date as Traseu[]
