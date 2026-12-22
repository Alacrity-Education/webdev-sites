import { joined } from './Text'

/** Title of an inner page. */
export const PageHead = ({ title, lead }: { title: string; lead: string }) => (
  <header className="page-head">
    <div className="wrap">
      <h1>{title}</h1>
      <p className="lead">{joined(lead)}</p>
    </div>
  </header>
)
