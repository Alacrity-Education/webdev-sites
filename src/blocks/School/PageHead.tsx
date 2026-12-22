import React from 'react'

import { Photo, type PhotoDoc } from '@/components/Photo'
import { softBreak } from '@/utilities/noBreak'
import { Actions, type Action } from './shared'

/** Opening of every inner page: title, a sentence, and a photograph beside them. */
export const PageHead: React.FC<{
  title: string
  lead?: string
  image?: PhotoDoc
  links?: Action[]
  crumbs?: React.ReactNode
  children?: React.ReactNode
}> = ({ title, lead, image, links, crumbs, children }) => (
  <header className={image ? 'wrap page-head has-image' : 'wrap page-head'}>
    <div>
      {crumbs && <p className="crumbs">{crumbs}</p>}
      <h1>{softBreak(title)}</h1>
      {lead && <p className="lead">{lead}</p>}
      {children}
      <Actions links={links} />
    </div>
    {image && <Photo media={image} sizes="(min-width: 64rem) 37rem, 100vw" eager />}
  </header>
)
