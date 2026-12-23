'use client'
import { usePathname } from 'next/navigation'
import { word } from '@/i18n'

/** For screen readers, after a link that leaves the site. */
export const Outside = () => <span className="sr"> ({word(/^\/en(\/|$)/.test(usePathname() ?? '') ? 'en' : 'ro', 'external')})</span>
