import React from 'react'

/** The company's own mark, traced from its website, beside its name. */
export const Logo: React.FC = () => (
  <>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img alt="" className="mark" height="948" src="/logo.svg" width="1096" />
    <span>
      <span className="wordmark">Aviotrade Service</span>
      <span className="slogan">Professional services in aviation industry</span>
    </span>
  </>
)
