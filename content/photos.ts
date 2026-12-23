type Text = { ro: string; en: string }
type Photo = { w: number[]; width: number; height: number; alt: Text; focus?: string }

/** Resized copies of photographs from the company's own gallery, in public/images/<name>-<width>.webp. */
export const photos = {
  'nava-si-utilitare': { w: [900, 1600, 2600], width: 2600, height: 1346, focus: '30% 70%', alt: { ro: 'Utilitare albe parcate pe cheu, lângă o navă cu rampa coborâtă', en: 'White vans parked on the quay beside a ship with its ramp lowered' } },
  platou: { w: [700, 1300, 2200], width: 2200, height: 794, alt: { ro: 'Sute de autoturisme parcate în rânduri, lângă un tren de vagoane încărcate cu mașini', en: 'Hundreds of cars parked in rows beside a train of loaded car wagons' } },
  'urcare-la-bord': { w: [640, 1024], width: 1024, height: 577, alt: { ro: 'Autoturism care urcă pe rampă într-o navă', en: 'Car driving up the ramp into a ship' } },
  'langa-tren': { w: [640, 1280], width: 1280, height: 733, alt: { ro: 'Rând de autoturisme lângă vagoane cu două niveluri, încărcate cu mașini', en: 'Row of cars beside two-level wagons loaded with cars' } },
  transportoare: { w: [640, 1024], width: 1024, height: 577, alt: { ro: 'Camioane transportoare de autoturisme, aliniate lângă mașinile din terminal', en: 'Car-transporter trucks lined up beside the cars in the terminal' } },
  'platou-de-sus': { w: [640, 1024], width: 1024, height: 577, alt: { ro: 'Platoul văzut de sus, plin cu autoturisme, cu marea în zare', en: 'The storage yard from above, full of cars, with the sea in the distance' } },
  'rampa-navei': { w: [640, 1280], width: 1280, height: 852, alt: { ro: 'Rampa unei nave, coborâtă spre cheu', en: 'A ship’s ramp being lowered to the quay' } },
  furgonete: { w: [640, 1280], width: 1280, height: 851, alt: { ro: 'Furgonete albe pe platoul asfaltat și marcat', en: 'White vans on the asphalted, marked yard' } },
  'pe-rampa': { w: [640, 1024], width: 1024, height: 681, alt: { ro: 'Autoturism pe rampa navei, văzut dinspre navă', en: 'Car on the ship’s ramp, seen from the ship' } },
  'puntea-navei': { w: [640, 1024], width: 1024, height: 681, alt: { ro: 'Autoturisme pe puntea interioară a unei nave', en: 'Cars on the inner deck of a ship' } },
  'cheu-si-rampa': { w: [640, 1024], width: 1024, height: 681, alt: { ro: 'Cheul, calea ferată și platourile, văzute de pe navă', en: 'The quay, the railway and the yards, seen from the ship' } },
  tren: { w: [681], width: 681, height: 1024, alt: { ro: 'Garnitură de tren încărcată cu autoturisme, văzută de sus', en: 'Train loaded with cars, seen from above' } },
  siruri: { w: [640, 1280], width: 1280, height: 960, alt: { ro: 'Șiruri de autoturisme noi, parcate față în spate', en: 'Rows of new cars parked close together' } },
  'intrare-in-port': { w: [640, 1280], width: 1280, height: 852, alt: { ro: 'Navă care transportă autoturisme, în bazinul portului', en: 'Car carrier in the port basin' } },
  'a-ladybug': { w: [640, 1280], width: 1280, height: 852, alt: { ro: 'Nava „A Ladybug”, însoțită de remorchere', en: 'The vessel “A Ladybug” with tugs' } },
  'a-ladybug-remorchere': { w: [640, 1280], width: 1280, height: 852, alt: { ro: 'Nava „A Ladybug” văzută din spate, între remorchere și macaralele portului', en: 'The vessel “A Ladybug” from astern, between tugs and port cranes' } },
  'plan-port': { w: [1169], width: 1169, height: 804, alt: { ro: 'Planul portului Constanța, cu terminalul Romcargo Maritim marcat în partea de sud', en: 'Plan of Constanța port with the Romcargo Maritim terminal marked in the southern part' } },
} satisfies Record<string, Photo>
export type PhotoName = keyof typeof photos
