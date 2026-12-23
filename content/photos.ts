import hero from './media/1-microbuz-rosu-fata.json'
import redRear from './media/2-microbuz-rosu-spate.json'
import both from './media/3-doua-microbuze.json'
import detail from './media/4-microbuz-rosu-detaliu.json'
import group from './media/11-grup-la-munte.json'
import boarding from './media/12-urcare-in-microbuz.json'
import couple from './media/13-pasageri-microbuz-alb.json'
import stall from './media/14-popas-taraba.json'
import roadside from './media/15-popas-la-drum.json'
import group2 from './media/16-grup-excursie.json'
import bistrita from './media/21-bistrita.json'
import transalpina from './media/22-transalpina.json'
import prislop from './media/23-prislop.json'
import transfagarasan from './media/24-transfagarasan.json'
import sibiu from './media/25-sibiu.json'

/** Photographs linked from the company's own website; 516 px wide is the largest size it has. */
export type Photo = { id: number; alt: string; url: string; width: number; height: number }

export { bistrita, both, hero, prislop, sibiu, transalpina, transfagarasan }
export const fleet: Photo[] = [redRear, both, hero, detail]
export const gallery: Photo[] = [group, roadside, boarding, stall, group2, couple]
