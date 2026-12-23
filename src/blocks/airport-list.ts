import { getGlobal } from '@/data/site'

/** An airport where fuel is arranged. x and y are its place on public/romania.svg, in percent. */
export type Airport = { name: string; icao: string; iata: string; x: number; y: number; label: 'right' | 'left' | 'below' }

export const getAirports = async () => (await getGlobal<{ fuel: Airport[] }>('airports')).fuel
