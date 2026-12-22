import type { Media } from '@/lib/types'

/** Title of an inner page, beside the striped wall and round window of the building. */
export const PageHead = ({ title, lead, image }: { title: string; lead: string; image?: Media }) => (
  <header className="page-head">
    <div className="wrap">
      <h1>{title}</h1>
      <p className="lead">{lead}</p>
    </div>
    <div className="ribs" aria-hidden="true">
      {/* Decorative: the same pictures appear with their descriptions inside the pages. */}
      <i>{image && <img src={image.sizes?.small?.url ?? image.url} alt="" />}</i>
    </div>
  </header>
)
