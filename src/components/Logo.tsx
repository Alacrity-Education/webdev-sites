import React from 'react'

/** The company's logo, traced from its published picture, without the small line under the name. */
export const Logo: React.FC<{ alt?: string }> = ({ alt = '' }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt={alt} className="logo" height={549} src="/ratis-logo.svg" width={1448} />
)

/** The arrow of the logo, large and pale, cut by the edge of a page title. */
export const Arrow: React.FC = () => (
  <svg aria-hidden="true" className="arrow" viewBox="775 373 709 321">
    <path className="arrow-r" d="M781 674 1205 374 1175 486z" />
    <path className="arrow-n" d="M1225 373 1484 676 1193 486zM775 694 1168 506 1144 597z" />
    <path className="arrow-b" d="M1187 507 1475 692 1162 597z" />
  </svg>
)
