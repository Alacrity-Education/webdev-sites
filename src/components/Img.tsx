import type { Media } from '@/lib/types'

/** A content image: small copy for phones when there is one, no layout shift. */
export const Img = ({
  media,
  sizes = '100vw',
  priority,
  className,
}: {
  media: Media
  sizes?: string
  priority?: boolean
  className?: string
}) => {
  const small = media.sizes?.small
  return (
    // eslint-disable-next-line @next/next/no-img-element -- static export, no optimiser
    <img
      src={media.url}
      srcSet={small ? `${small.url} ${small.width}w, ${media.url} ${media.width}w` : undefined}
      sizes={small ? sizes : undefined}
      width={media.width}
      height={media.height}
      alt={media.alt}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding="async"
      className={className}
    />
  )
}
