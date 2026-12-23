import p1 from './media/1-lateral-sigla.json'
import p2 from './media/2-alb-fata.json'
import p3 from './media/3-alb-spate.json'
import p4 from './media/4-alb-interior.json'
import p5 from './media/5-alb-plafon.json'
import p10 from './media/10-microbuz-albastru-fata.json'
import p11 from './media/11-microbuz-albastru-lateral.json'
import p12 from './media/12-microbuz-albastru-interior.json'
import p13 from './media/13-microbuz-albastru-culoar.json'
import p14 from './media/14-microbuz-rosu-fata.json'
import p15 from './media/15-microbuz-rosu-lateral.json'
import p16 from './media/16-microbuz-rosu-spate.json'
import p17 from './media/17-microbuz-rosu-interior.json'
import p18 from './media/18-microbuz-rosu-bord.json'
import p20 from './media/20-autocar-albastru-fata.json'
import p21 from './media/21-autocar-albastru-traseu.json'
import p22 from './media/22-autocar-albastru-lateral.json'
import p23 from './media/23-autocar-albastru-interior.json'
import p30 from './media/30-autocar-gri-interior.json'
import p31 from './media/31-autocar-gri-intrare.json'
import p32 from './media/32-autocar-gri-bord.json'

/** Photographs linked from the company's own fleet page. `small` is its 400 px copy. */
export type Photo = { id: number; alt: string; url: string; small: string; width: number; height: number; focus: string }

export const hero: Photo = p1
export const onRoute: Photo = p21
export const minibus: Photo = p11
export const coach: Photo = p20
export const seats: Photo = p4

export const fleet: { title: string; photos: Photo[] }[] = [
  { title: 'Vehicul alb, cu sigla pe lateral', photos: [p1, p2, p3, p4, p5] },
  { title: 'Microbuz alb, cu scaune crem și albastre', photos: [p10, p11, p12, p13] },
  { title: 'Microbuz alb, cu tetiere roșii și portocalii', photos: [p14, p15, p16, p17, p18] },
  { title: 'Autocar alb-albastru', photos: [p20, p21, p22, p23] },
  { title: 'Autocar cu scaune gri', photos: [p30, p31, p32] },
]
