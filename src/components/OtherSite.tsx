'use client'
import { usePathname } from 'next/navigation'
import React from 'react'

/** Arrow and hidden note after a link to another site, in the language of the page. */
export const OtherSite: React.FC = () => (
  <>
    <span aria-hidden="true" className="ext">
      {'⁠ ↗'}
    </span>
    <span className="sr"> {/^\/en(\/|$)/.test(usePathname() ?? '') ? '(on another site)' : '(pe alt site)'}</span>
  </>
)
