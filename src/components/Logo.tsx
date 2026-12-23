import React from 'react'

/** The company's logo, redrawn as a vector from the picture in its header. `light` is for dark backgrounds. */
export const Logo: React.FC<{ light?: boolean }> = ({ light }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt="Tehnoland" className="logo" height={42} src={light ? '/images/tehnoland-alb.svg' : '/images/tehnoland.svg'} width={236} />
)

/** The ring of the logo, the one motif of the site: beside inner page titles and in the footer. */
export const Ring: React.FC = () => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt="" aria-hidden="true" className="ring" height={400} src="/favicon.svg" width={400} />
)
