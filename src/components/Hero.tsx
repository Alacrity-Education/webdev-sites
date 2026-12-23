import React from 'react'
import type { Hero as HeroData } from '@/types'
import { Img } from './Img'
import { A, Buttons, joined, Md } from './Md'

/** With a photo: the first screen of the home page. Without: the heading of an inner page. */
export const Hero: React.FC<{ hero: HeroData }> = ({ hero: { title, lead, parent, actions, image, caption } }) => {
  const text = (
    <>
      {parent && (
        <p className="crumb">
          <A href={parent.href}>{parent.label}</A>
        </p>
      )}
      <h1>{joined(title)}</h1>
      {lead && (
        <p className="lead">
          <Md>{lead}</Md>
        </p>
      )}
      <Buttons actions={actions} />
    </>
  )
  if (!image)
    return (
      <div className="page-head">
        <div className="wrap">{text}</div>
      </div>
    )
  return (
    <div className="hero">
      <div className="hero-text">{text}</div>
      <figure className="hero-photo">
        <Img eager m={image} />
        {caption && (
          <figcaption>
            <A href={caption.href}>{caption.label}</A>
          </figcaption>
        )}
      </figure>
    </div>
  )
}
