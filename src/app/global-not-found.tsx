import type { Metadata } from 'next'
import React from 'react'
import { Buttons } from '@/components/ui'
import { getSite } from '@/data/site'
import { UI } from '@/i18n'
import { SITE_NAME } from '@/utilities/site'
import { Shell, shellMetadata } from './Shell'

export const metadata: Metadata = {
  ...shellMetadata,
  title: `${UI.ro.notFound} | ${SITE_NAME}`,
  description: UI.ro.notFoundText,
}

export default async function GlobalNotFound() {
  return (
    <Shell lang="ro">
      <div className="page-head">
        <div className="wrap">
          <h1>{UI.ro.notFound}</h1>
          <p className="lead">{UI.ro.notFoundText}</p>
          <Buttons actions={(await getSite('ro')).notFound} lang="ro" />
        </div>
      </div>
    </Shell>
  )
}
