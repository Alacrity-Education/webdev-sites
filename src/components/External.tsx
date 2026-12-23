'use client'
import { usePathname } from 'next/navigation'
import React from 'react'

/** Arrow and hidden note after a link to another website, in the language of the page. */
export const External: React.FC = () => (
  <>
    <span aria-hidden="true" className="ext">
      {'\u2060\u00a0↗'}
    </span>
    <span className="sr"> ({/^\/ro(\/|$)/.test(usePathname() ?? '') ? 'pe alt site' : 'on another website'})</span>
  </>
)
