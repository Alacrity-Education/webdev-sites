import React from 'react'
import type { Lang, Media } from '@/types'

type Props = { media: Media; lang: Lang; priority?: boolean }

const Img: React.FC<Props & { style?: React.CSSProperties }> = ({ media, lang, priority, style }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    alt={media.alt[lang]}
    decoding="async"
    fetchPriority={priority ? 'high' : undefined}
    height={media.height}
    loading={priority ? 'eager' : 'lazy'}
    src={media.url}
    style={style}
    width={media.width}
  />
)

/** A picture from content/media. Another file is used on narrow screens if `small` is given. */
export const Picture: React.FC<Props & { small?: Media }> = ({ small, ...props }) =>
  small ? (
    <picture>
      <source height={small.height} media="(max-width: 719.98px)" srcSet={small.url} width={small.width} />
      <Img {...props} />
    </picture>
  ) : (
    <Img {...props} />
  )

/**
 * One pack. The company's product cards have a caption and a frame drawn in;
 * `crop` shows only the pack, so the linked file stays as it is.
 */
export const Pack: React.FC<{ media: Media; lang: Lang }> = ({ media, lang }) => {
  const [x, y, w, h] = media.crop ?? [0, 0, media.width, media.height]
  return (
    <div className="pack">
      <div style={{ aspectRatio: `${w} / ${h}`, width: `${Math.min(100, (100 * w) / h)}%` }}>
        <Img
          lang={lang}
          media={media}
          style={{ width: `${(100 * media.width) / w}%`, left: `${(-100 * x) / w}%`, top: `${(-100 * y) / h}%` }}
        />
      </div>
    </div>
  )
}
