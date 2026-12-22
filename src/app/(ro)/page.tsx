import React from 'react'
import { pageMetadata, SitePage } from '../SitePage'

export default function Home() {
  return <SitePage lang="ro" slug="" />
}

export const generateMetadata = () => pageMetadata('ro', '')
