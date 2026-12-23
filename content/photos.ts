import type { Lang } from '@/site/pages'

/** Linked from the company's website, not copied. The pictures have a thin light frame, cut off in globals.css. */
export type Photo = { url: string; width: number; height: number; alt: Record<Lang, string>; focus?: string }
const wide = (file: string, focus: string, ro: string, en: string): Photo => ({ url: `https://orionlogistics.ro/slide/${file}`, width: 988, height: 300, focus, alt: { ro, en } })
const small = (file: string, ro: string, en: string): Photo => ({ url: `https://orionlogistics.ro/images/${file}`, width: 265, height: 124, alt: { ro, en } })

export const photos = {
  sea: wide('transport-maritim.jpg', '56% 50%', 'Navă portcontainer văzută din față, pe apă liniștită', 'Container ship seen from the front on calm water'),
  river: wide('transport-fluvial.jpg', '51% 50%', 'Două barje alăturate, una cu vehicule și una cu containere', 'Two barges side by side, one with vehicles and one with containers'),
  road: wide('transport-auto.jpg', '20% 50%', 'Șir de camioane albastre', 'Row of blue trucks'),
  rail: wide('transport-feroviar.jpg', '78% 50%', 'Gară de marfă cu vagoane, seara', 'Freight rail yard with wagons at dusk'),
  air: wide('transport-aerian.jpg', '51% 50%', 'Avion de marfă cu botul ridicat, în timpul încărcării', 'Cargo aircraft with its nose open during loading'),
  seaSmall: small('sea-transport.jpg', 'Navă portcontainer pe mare', 'Container ship at sea'),
  riverSmall: small('river-transport.jpg', 'Barjă încărcată, pe fluviu', 'Loaded barge on a river'),
  roadSmall: small('road-transport.jpg', 'Camion alb pe șosea', 'White truck on the road'),
  railSmall: small('rail-transport.jpg', 'Vagoane roșii de marfă', 'Red freight wagons'),
  airSmall: small('air-transport.jpg', 'Avion de marfă pe platformă', 'Cargo aircraft on the apron'),
  relatedSmall: small('related-services.jpg', 'Desen cu un camion, un container, o navă și un avion', 'Drawing of a truck, a container, a ship and an aircraft'),
} satisfies Record<string, Photo>
export type PhotoName = keyof typeof photos
