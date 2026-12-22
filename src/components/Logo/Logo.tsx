import React from 'react'

/** The Chamber's emblem beside its name. */
export const Logo: React.FC = () => (
  <span className="logo">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src="/emblema.webp" alt="" width={46} height={75} />
    <span>
      Camera Executorilor Judecătorești
      <br />
      Pitești
    </span>
  </span>
)
