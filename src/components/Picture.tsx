import React from 'react'
import type { Media } from '@/types'

/** A picture linked from the company's own website. With `crop`, only that part of the file is shown:
 *  the frame keeps the shape of the part and the picture is placed behind it, so no changed copy is needed. */
export const Picture: React.FC<{ media: Media; crop?: Media['crop'] }> = ({ media, crop = media.crop }) => {
  const { alt, url, width, height } = media
  // eslint-disable-next-line @next/next/no-img-element
  const img = (style?: React.CSSProperties) => <img alt={alt} decoding="async" height={height} loading="lazy" src={url} style={style} width={width} />
  if (!crop) return img()
  const [x, y, w, h] = crop
  const pc = (n: number) => `${+(n * 100).toFixed(3)}%`
  return (
    <span className="crop" style={{ aspectRatio: `${w} / ${h}`, '--ratio': +(w / h).toFixed(4) } as React.CSSProperties}>
      {img({ width: pc(width / w), height: pc(height / h), left: pc(-x / w), top: pc(-y / h) })}
    </span>
  )
}

/** Pictures of one height side by side, wrapping like words. */
export const PhotoRow: React.FC<{ photos: Media[] }> = ({ photos }) => (
  <ul className="photo-row">
    {photos.map((m) => (
      <li key={m.id}>
        <Picture media={m} />
      </li>
    ))}
  </ul>
)
