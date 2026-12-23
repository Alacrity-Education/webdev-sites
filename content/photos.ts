import type { GroupId } from './fleet'

/** Small photos are linked from the company's site; the two large ones are cropped, resized copies. */
export type Photo = { url: string; width: number; height: number; srcSet?: string; name: string; colour: 'green' | 'blue' | 'yellow' | 'red' | 'white'; plate: string }

const own = (name: string, w: number, h: number, widths: number[]) => ({
  url: `/images/${name}-${widths.at(-1)}.webp`,
  width: w, height: h,
  srcSet: widths.map((x) => `/images/${name}-${x}.webp ${x}w`).join(', '),
})
const linked = (file: string, width: number, height: number) => ({ url: `https://minden-s.ro/${file}`, width, height })

export const photos = {
  volvoGreen: { ...own('volvo-hr54min', 1800, 1181, [640, 1100, 1800]), name: 'Volvo EEV', colour: 'green', plate: 'HR-54-MIN' },
  manTga: { ...own('man-hr08mon-lateral', 1200, 711, [640, 1200]), name: 'MAN TGA', colour: 'blue', plate: 'HR-08-MON' },
  manTgx: { ...linked('HR11MIN.jpg', 484, 322), name: 'MAN TGX', colour: 'blue', plate: 'HR-11-MIN' },
  volvoYellow: { ...linked('HR23MON.jpg', 482, 324), name: 'Volvo', colour: 'yellow', plate: 'HR-23-MON' },
  manBlue: { ...linked('HR24BEA.jpg', 482, 322), name: 'MAN', colour: 'blue', plate: 'HR-24-BEA' },
  manRed: { ...linked('HR07MON.JPG', 482, 330), name: 'VW MAN 12.22', colour: 'red', plate: 'HR-07-MON' },
  manWhite: { ...linked('HR17MON.JPG', 482, 322), name: 'VW MAN 12.22', colour: 'white', plate: 'HR-17-MON' },
} satisfies Record<string, Photo>

export const groupPhotos: Partial<Record<GroupId, Photo[]>> = {
  semiremorca: [photos.manTgx, photos.volvoYellow, photos.volvoGreen, photos.manTga],
  'camion-mare': [photos.manBlue],
  camion: [photos.manRed, photos.manWhite],
}
