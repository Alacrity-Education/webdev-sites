import { UPLOADS } from '@/site/routes'

/** Photos are linked from the official website, in the sizes it already offers. */
type Props = { alt: string; sizes?: string; eager?: boolean; className?: string }
const load = (eager?: boolean) => ({ loading: eager ? 'eager' : 'lazy', fetchPriority: eager ? 'high' : undefined, decoding: 'async' } as const)

/** The 1200 × 800 picture of a concert. */
export const Banner = ({ name, alt, sizes = '100vw', eager, className }: Props & { name: string }) => (
  <img {...load(eager)} className={className} alt={alt} width={1200} height={800} sizes={sizes}
    src={`${UPLOADS}${name}-1024x683.jpg`}
    srcSet={`${UPLOADS}${name}-300x200.jpg 300w, ${UPLOADS}${name}-768x512.jpg 768w, ${UPLOADS}${name}-1024x683.jpg 1024w`} />
)

/** Portraits the official website has in full size only. */
const ONE_SIZE = ['apostolescu-george-site']

/** A square portrait taken in the concert hall. */
export const Portrait = ({ name, alt, sizes = '14rem', className }: Props & { name: string }) => (
  <img {...load()} className={className} alt={alt} width={300} height={300} sizes={sizes}
    src={`${UPLOADS}2023/08/${name}${ONE_SIZE.includes(name) ? '' : '-300x300'}.jpg`}
    srcSet={ONE_SIZE.includes(name) ? undefined : `${UPLOADS}2023/08/${name}-300x300.jpg 300w, ${UPLOADS}2023/08/${name}.jpg 800w`} />
)

/** Any other photo, in its only size. A path that starts with / is our own changed copy in public/. */
export const Plain = ({ path, alt, width = 600, height = 393, eager, className }: Props & { path: string; width?: number; height?: number }) => (
  <img {...load(eager)} className={className} alt={alt} width={width} height={height} src={path.startsWith('/') ? path : UPLOADS + path} />
)
