import React from 'react'
import type { Photo } from '../content'
import type { Lang } from '../i18n'

export function Pic({
  photo,
  lang,
  sizes = '100vw',
  eager,
  className,
  alt,
}: {
  photo: Photo
  lang: Lang
  sizes?: string
  eager?: boolean
  className?: string
  /** Pass '' where the picture only decorates or repeats text beside it. */
  alt?: string
}) {
  const small = photo.sizes.small
  return (
    <img
      alt={alt ?? (lang === 'ro' ? photo.alt : photo.altHu)}
      className={className}
      decoding={eager ? 'sync' : 'async'}
      fetchPriority={eager ? 'high' : undefined}
      height={photo.height}
      loading={eager ? undefined : 'lazy'}
      sizes={small ? sizes : undefined}
      src={photo.url}
      srcSet={small ? `${small.url} ${small.width}w, ${photo.url} ${photo.width}w` : undefined}
      width={photo.width}
    />
  )
}
