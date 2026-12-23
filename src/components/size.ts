/** Nominal diameters with the inch sizes the company's tables give for them. */
const INCH: Record<number, string> = { 10: '3/8', 15: '1/2', 20: '3/4', 25: '1', 32: '1 1/4', 40: '1 1/2', 50: '2', 65: '2 1/2', 80: '3', 100: '4', 150: '6' }
export const inch = (dn: number) => `${INCH[dn] ?? dn / 25}″`

const label: Record<string, string> = { PN: 'PN', Clasa: 'Clasa', 'API 6A': 'API 6A,' }
export const pressure = (system: string, p: number) => `${label[system] ?? system}\u00a0${p}`
