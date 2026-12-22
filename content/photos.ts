import p1 from './media/1-microbuz-albastru.json'
import p2 from './media/2-autocar-volvo.json'
import p3 from './media/3-autocar-volvo-interior.json'
import p4 from './media/4-autocar-50-interior.json'
import p5 from './media/5-autocar-29.json'
import p6 from './media/6-microbuz-23.json'
import p7 from './media/7-microbuz-vip.json'
import p8 from './media/8-microbuz-19.json'
import p9 from './media/9-microbuz-19-interior.json'
import p10 from './media/10-vito.json'
import p11 from './media/11-vip-8-interior.json'
import p12 from './media/12-microbuz-vip-interior.json'
import p20 from './media/20-autocar-29-interior-2023.json'
import p21 from './media/21-autocare-mici-2023.json'
import p22 from './media/22-23-interior-2023.json'
import p23 from './media/23-23-interior-2017.json'

/** Photographs of the company's own gallery (romdantrans.ro/foto.php). Heavy ones are kept here in smaller sizes. */
export type Photo = { id: number; alt: string; url: string; width: number; height: number; focus: string; variants?: { url: string; width: number }[] }

export const photos = { p1, p2, p3, p4, p5, p6, p7, p8, p9, p10, p11, p12, p20, p21, p22, p23 } satisfies Record<string, Photo>

/** The gallery's own groups and order. */
export const fleet: { id: string; title: string; note?: string; items: Photo[] }[] = [
  { id: 'autocar-53', title: 'Autocar Volvo, 53 de locuri', items: [p2, p3] },
  { id: 'autocar-50', title: 'Autocar, 50 de locuri', items: [p4] },
  { id: 'autocar-29', title: 'Autocar, 29 de locuri', items: [p5, p20] },
  { id: 'microbuz-23-vip', title: 'Microbuz ViP Line, 23 de locuri', items: [p7, p12] },
  { id: 'flota-23', title: 'Flota de 23 de locuri', items: [p6, p23, p22] },
  { id: 'microbuz-19', title: 'Microbuz, 19 locuri', items: [p8, p9] },
  { id: 'vito', title: 'Mercedes Vito, 7 locuri', items: [p10] },
  { id: 'vip-8', title: 'ViP, 8 locuri', items: [p11] },
]
