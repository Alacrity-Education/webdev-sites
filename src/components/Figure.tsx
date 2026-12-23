import React from 'react'
import { getPhoto } from '@/data/site'
import { joined } from './Md'
import { Photo } from './Photo'

/** A photo at its own size at most, with its caption. */
export const Figure: React.FC<{ photo: string; caption?: boolean; eager?: boolean }> = async ({ photo, caption = true, eager }) => {
  const p = await getPhoto(photo)
  const shown = p.crop ?? p
  const aspectRatio = `${shown.width} / ${shown.height}`
  return (
    <figure className={shown.width < 240 ? 'small' : undefined} style={{ maxWidth: shown.width }}>
      <Photo eager={eager} photo={p}>
        <span className="photo-gone" style={{ aspectRatio }}>
          {joined('Fotografia nu s-a încărcat')}
        </span>
      </Photo>
      {caption && p.caption && <figcaption>{joined(p.caption)}</figcaption>}
    </figure>
  )
}

/** `even`: columns of one width, for photos of about the same size. `large`: the first photo with four small ones beside it, then the rest. */
export const Figures: React.FC<{ photos: string[]; caption?: boolean; even?: boolean; large?: boolean }> = ({ photos, caption, even, large }) => (
  <div className={`figures${even ? ' even' : ''}${large ? ' large' : ''}`}>
    {photos.map((p) => (
      <Figure caption={caption} key={p} photo={p} />
    ))}
  </div>
)
