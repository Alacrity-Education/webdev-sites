import fleet from './media/1-flota-obada.json'
import hall from './media/2-mioritza-sala.json'
import bar from './media/3-mioritza-bar.json'
import tables from './media/4-mioritza-mese.json'
import red from './media/10-autocar-rosu.json'
import white from './media/11-autocar-alb.json'
import roman from './media/12-roman-111rd.json'
import station from './media/13-autogara.json'
import club from './media/14-club-cinema.json'

/** Photographs from the company's own website. The first four are cut out of larger pictures; the others are linked. */
export type Photo = { id: number; alt: string; url: string; width: number; height: number; focus: string; variants?: { url: string; width: number }[] }

export const photos = { fleet, hall, bar, tables, red, white, roman, station, club } satisfies Record<string, Photo>
