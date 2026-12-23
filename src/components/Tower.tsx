import React from 'react'
import { SOURCE } from '@/site/strings'

/** The striped tower of the company's logo, in a 720 × 928 box. */
const TOP = 'M105 165C175 122 250 97 331 94C225 150 135 255 107 372L105 372Z'
const FIRST = 'M105 525V402C125 320 240 192 345 130C420 88 460 65 494 18C507 45 517 75 517 105C515 230 380 320 270 380C205 416 150 465 105 525Z'
const SECOND = 'M540 102C555 108 565 122 568 140V370C525 490 435 555 340 618C250 672 180 728 125 785H105V562C170 482 245 430 335 382C450 318 565 225 540 102Z'
const THIRD = 'M568 462V672C552 715 530 750 505 785H170C230 735 290 700 350 668C440 610 530 560 568 462Z'
const LAST = 'M568 702V785H530C545 760 558 732 568 702Z'
const BASE = 'M75 805H227V895H28ZM245 805H432V895H245ZM448 805H598L642 895H448Z'

export const Tower: React.FC<{ className?: string }> = ({ className }) => (
  <svg aria-hidden="true" className={className} viewBox="0 0 720 928">
    <path d={TOP + FIRST + SECOND + THIRD + LAST + BASE} fill="currentColor" />
  </svg>
)

/** Two stripes hold a photo from the agency's offers, as a background: a missing photo leaves the stripe yellow. */
const PHOTOS = [
  { d: FIRST, file: 'zona_metrou_brancoveanu_vila_teren+e16a498c1ca44980adee288a286f9d60.jpg', size: '127.3%', at: '-26% -3.9%' },
  { d: SECOND, file: 'camere_intrare_parcul_migiu_acirc+1fee9dbb042e4ec1b1189285241aee32.jpg', size: '167.5%', at: '56.6% 44.3%' },
]
export const PhotoTower = () => (
  <div aria-label="Turnul din sigla agenției, cu fotografii ale unei case cu grădină și ale unui apartament" className="photo-tower" role="img">
    <svg aria-hidden="true" viewBox="26 14 618 884">
      {PHOTOS.map((p, i) => (
        <clipPath clipPathUnits="objectBoundingBox" id={`stripe-${i}`} key={p.file}>
          <path d={p.d} transform="scale(.00161812 .00113122) translate(-26 -14)" />
        </clipPath>
      ))}
      <path d={TOP + FIRST + SECOND + THIRD + LAST + BASE} fill="#faeb03" />
    </svg>
    {PHOTOS.map((p, i) => (
      <div
        key={p.file}
        style={{ clipPath: `url(#stripe-${i})`, background: `url("${SOURCE}galleries/properties/${p.file}") ${p.at} / ${p.size} auto no-repeat` }}
      />
    ))}
  </div>
)
