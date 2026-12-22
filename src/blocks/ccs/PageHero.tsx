import React from 'react'

import type { Img } from '@/components/ccs/content'
import { Photo } from '@/components/ccs/ui'

/** Inner page opening: title on petrol, one photo seen through the five windows. */
export const PageHero: React.FC<{
  title: string
  kicker?: React.ReactNode
  lead?: string
  image?: Img | null
  focus?: string
  children?: React.ReactNode
}> = ({ title, kicker, lead, image, focus, children }) => (
  <section className={`page-hero${image || children ? '' : ' page-hero--plain'}`}>
    <div className="wrap page-hero__grid">
      <div className="page-hero__text">
        {kicker && <p className="page-hero__kicker">{kicker}</p>}
        <h1>{title}</h1>
        {lead && <p className="lead">{lead}</p>}
      </div>
      {image && (
        <div className="page-hero__windows">
          <Photo image={image} focus={focus} eager sizes="(max-width: 900px) 100vw, 640px" />
        </div>
      )}
      {children}
    </div>
  </section>
)
