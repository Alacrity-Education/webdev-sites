import { joined } from './Text'

/** Title of an inner page. */
export const PageHead = ({ title, lead }: { title: string; lead: string }) => (
  <header className="page-head">
    <div className="wrap">
      <h1>{title}</h1>
      <p className="lead">{joined(lead)}</p>
    </div>
    {/* eslint-disable-next-line @next/next/no-img-element -- the five books of the logo */}
    <img src="/books.svg" alt="" width="134" height="119" className="books" />
  </header>
)
