import p1 from './media/1-mercedes-tourismo-favorit-trans-01.json'
import p2 from './media/2-mercedes-tourismo-favorit-trans-02.json'
import p3 from './media/3-mercedes-tourismo-favorit-trans-03.json'
import p4 from './media/4-mercedes-tourismo-favorit-trans-04.json'
import p5 from './media/5-mercedes-tourismo-favorit-trans-05.json'
import p6 from './media/6-mercedes-tourismo-favorit-trans-06.json'
import p7 from './media/7-mercedes-tourismo-01.json'
import p8 from './media/8-mercedes-tourismo-02.json'
import p9 from './media/9-iveco-daily-01.json'
import p10 from './media/10-iveco-daily-02.json'
import p11 from './media/11-iveco-daily-03.json'
import p12 from './media/12-iveco-daily-04.json'
import p13 from './media/13-bmc-ext.json'
import p14 from './media/14-bmc-int.json'
import p15 from './media/15-man-ext.json'
import p16 from './media/16-man-int.json'
import p17 from './media/17-iveco2.json'
import p18 from './media/18-iveco.json'

export type Photo = {
  id: number
  alt: string
  alt_ro: string
  url: string
  width: number
  height: number
  focus: string
  source: string
  credit?: string
}

const all: Photo[] = [p1, p2, p3, p4, p5, p6, p7, p8, p9, p10, p11, p12, p13, p14, p15, p16, p17, p18]

export const photo = (id: number): Photo => {
  const p = all.find((x) => x.id === id)
  if (!p) throw new Error(`No photo ${id}`)
  return p
}
