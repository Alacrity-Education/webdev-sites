import type { Metadata } from 'next'
import React from 'react'
import { Buttons } from '@/components/ui'
import { getSite } from '@/data/site'
import { UI } from '@/i18n'
import { siteName } from '@/utilities/site'
import { Shell, shellMetadata } from './Shell'

export const metadata: Metadata = {
  ...shellMetadata,
  title: `${UI.hu.notFound} | ${siteName('hu')}`,
  description: UI.hu.notFoundText,
}

export default async function GlobalNotFound() {
  return (
    <Shell lang="hu">
      <div className="page-head">
        <div className="wrap">
          <h1>{UI.hu.notFound}</h1>
          <p className="lead">{UI.hu.notFoundText}</p>
          <Buttons actions={(await getSite('hu')).notFound} lang="hu" />
        </div>
      </div>
    </Shell>
  )
}
