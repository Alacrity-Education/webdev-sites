import React from 'react'
import { Photo } from '@/components/Photo'
import type { Photo as PhotoData } from '@/types'
import { joined } from '@/components/Md'
import { Bullets } from './Bullets'

/** One kind of building: its photo and the systems offered for it, each leading to its page. */
export const Audience: React.FC<{ id: string; title: string; image?: PhotoData; list: string[] }> = ({ id, title, image, list }) => (
  <section className="band" id={id}>
    <div className={image ? 'wrap audience' : 'wrap'}>
      {image && <Photo photo={image} />}
      <div>
        <h2>{joined(title)}</h2>
        <Bullets list={list} wide />
      </div>
    </div>
  </section>
)
