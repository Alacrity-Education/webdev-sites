import p1 from './media/1-autocar-fata.json'
import p5 from './media/5-autocar-interior-verde.json'
import p6 from './media/6-autocar-scaune-rosii.json'
import p7 from './media/7-autocar-interior-perdele.json'
import p8 from './media/8-autocar-ecran.json'
import p9 from './media/9-autocar-interior-2020.json'
import p10 from './media/10-autocar-culoar-2020.json'
import p12 from './media/12-autocar-interior-rosu-2013.json'
import p13 from './media/13-autocar-interior-albastru-2013.json'
import p22 from './media/22-microbuz-fata.json'
import p23 from './media/23-microbuz-curte.json'
import p25 from './media/25-microbuz-cursa-ocazionala.json'
import p26 from './media/26-microbuz-scaune-rosii.json'
import p28 from './media/28-microbuz-scaune-albastre.json'
import p29 from './media/29-microbuz-lumini-fata.json'
import p30 from './media/30-microbuz-lumini-spate.json'
import p40 from './media/40-autogara.json'

/** Photographs from the company's own website, linked or (two of them) cropped. `year` comes from the photo's own data; for the 2021 ones it is the year of the published file. */
export type Photo = { id: number; alt: string; url: string; width: number; height: number; focus: string; year: string }

export const hero: Photo = p1
export const station: Photo = p40
export const coachCard: Photo = p6
export const minibusCard: Photo = p22
export const fleetPhoto: Photo = p1
export const coaches: Photo[] = [p1, p5, p6, p7, p8, p9, p10, p12, p13]
export const minibuses: Photo[] = [p22, p23, p25, p26, p28, p29, p30]
