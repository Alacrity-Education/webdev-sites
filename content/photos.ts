/** Photographs from delmadi.ro. Those under /images are crops: the originals have words printed on them
 *  or show people closely. `source` is the original picture. */
export type Photo = { url: string; width: number; height: number; alt: string; focus?: string; source: string }

const o = 'https://www.delmadi.ro/'
export const photos = {
  pool: { url: '/images/bazin-jacuzzi.webp', width: 1030, height: 306, alt: 'Două jacuzzi placate cu lemn, lângă bazinul de înot', focus: '78% 50%', source: o + 'images/portfolio/07.jpg' },
  lanes: { url: '/images/culoare-inot.webp', width: 1030, height: 210, alt: 'Doi înotători cu căști albastre, pe un culoar al bazinului', focus: '12% 50%', source: o + 'images/portfolio/03.jpg' },
  steam: { url: '/images/sauna-umeda.webp', width: 418, height: 372, alt: 'Sauna umedă, îmbrăcată în mozaic și luminată în violet și galben', focus: '50% 0%', source: o + 'images/portfolio/04.jpg' },
  garden: { url: '/images/gradina.webp', width: 390, height: 372, alt: 'Grădină cu masă rotundă de lemn, flori și copaci', source: o + 'images/portfolio/02.jpg' },
  aquagym: { url: '/images/aquagym.webp', width: 495, height: 450, alt: 'Grup de femei cu bastoane de spumă, la aquagym', focus: '50% 70%', source: o + 'aquagym-delmadi.png' },
  adrian: { url: o + 'images/echipa/zaharia.jpg', width: 300, height: 533, alt: 'Adrian Zaharia lângă bazin', focus: '50% 30%', source: o + 'echipa.html' },
} satisfies Record<string, Photo>
