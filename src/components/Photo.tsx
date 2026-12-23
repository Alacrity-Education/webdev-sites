import type { Media } from '@/lib/data'
import type { Lang } from '@/lib/routes'

/** Linked from the company's website and never drawn larger than the file. */
export const Photo = ({ media, lang, eager }: { media: Media; lang: Lang; eager?: boolean }) => (
  // eslint-disable-next-line @next/next/no-img-element -- static export
  <img src={media.url} alt={media.alt[lang]} width={media.width} height={media.height} loading={eager ? 'eager' : 'lazy'} decoding="async" className="photo" />
)
