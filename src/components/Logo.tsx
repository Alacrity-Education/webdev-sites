import React from 'react'

/** The company's crest, redrawn from the small copy on its website (public/emblema.svg). */
export const Emblem: React.FC<{ className?: string }> = ({ className }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img alt="" className={className} height={1430} src="/emblema.svg" width={1150} />
)

export const Logo: React.FC = () => (
  <span className="logo">
    <Emblem />
    <span>
      V.O.G. <span>Protection Sistem</span>
    </span>
  </span>
)
