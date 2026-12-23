import type { Metadata } from 'next'

import { photos } from '@content/photos'
import { Head, Picture } from '@/components/Bits'

export const metadata: Metadata = {
  title: 'Galerie foto',
  description: 'Fotografii de la Nordik Group Slatina: panoul firmei, birourile și echipa la lucru.',
}

const p = photos
const order = [p.sign, p.oval, p.papers, p.vest, p.office, p.desk, p.glass, p.racks]

export default function Gallery() {
  return (
    <>
      <Head title="Galerie foto" lead="Panoul firmei, birourile și echipa la lucru." />
      <ul className="section wrap gallery">
        {order.map((photo, i) => <li key={photo.url}><Picture photo={photo} eager={i < 2} /></li>)}
      </ul>
    </>
  )
}
