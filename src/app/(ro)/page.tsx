import { metadataOf, renderAddress } from '@/components/RenderAddress'

export default async function Home() {
  return renderAddress('ro', 'home')
}

export const generateMetadata = () => metadataOf('ro', 'home')
