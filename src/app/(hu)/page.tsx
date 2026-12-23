import React from 'react'
import { pageMetadata, SitePage } from '../SitePage'

export default function Home() {
  return <SitePage lang="hu" slug="" />
}

export const generateMetadata = () => pageMetadata('hu', '')
