'use client'
import React, { useEffect, useRef, useState } from 'react'

import type { Img } from './content'
import { Photo } from './ui'

/** A person's photo, or their initials: when there is none, or when the Chamber's server does not deliver it. */
export const Portrait: React.FC<{ name: string; image?: Img; sizes: string }> = ({ name, image, sizes }) => {
  const [failed, setFailed] = useState(false)
  const box = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const img = box.current?.querySelector('img')
    if (!img) return
    const fail = () => setFailed(true)
    // It may have failed before this ran.
    if (img.complete && !img.naturalWidth) fail()
    img.addEventListener('error', fail)
    return () => img.removeEventListener('error', fail)
  }, [])
  if (!image || failed)
    return (
      <span className="people__blank" aria-hidden="true">
        {name
          .split(' ')
          .slice(0, 2)
          .map((w) => w[0])}
      </span>
    )
  return (
    <span ref={box} className="portrait">
      <Photo image={image} sizes={sizes} />
    </span>
  )
}
