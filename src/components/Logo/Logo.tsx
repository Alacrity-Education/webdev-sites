import React from 'react'

/** The disc of the Chamber's emblem, cut from its logo, beside the name. */
export const Logo: React.FC = () => (
  <span className="logo">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src="/emblema.webp" alt="" width={56} height={56} />
    <span>
      Camera Executorilor Judecătorești
      <br />
      Târgu Mureș
    </span>
  </span>
)
