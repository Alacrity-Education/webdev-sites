'use client'
import { useEffect } from 'react'

/** A link to one machine (#steyr-multi) also opens its folded data. */
export const OpenTarget: React.FC = () => {
  useEffect(() => {
    const open = () => {
      const id = decodeURIComponent(location.hash.slice(1))
      const fold = id && document.getElementById(id)?.querySelector('details')
      if (fold) fold.open = true
    }
    open()
    addEventListener('hashchange', open)
    return () => removeEventListener('hashchange', open)
  }, [])
  return null
}
