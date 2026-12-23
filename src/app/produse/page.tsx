import { Categories } from '@/components/Categories'
import { PageHead } from '@/components/RenderPage'
import { RenderBlocks } from '@/blocks/RenderBlocks'
import { Search } from '@/components/Search'
import { getPage } from '@/data/site'
import { pageMetadata } from '@/utilities/siteMetadata'
import { notFound } from 'next/navigation'

export const generateMetadata = async () => pageMetadata((await getPage('produse'))!)

export default async function Products() {
  const page = await getPage('produse')
  if (!page) notFound()
  return (
    <>
      <PageHead hero={page.hero} />
      <div className="band band-first">
        <div className="wrap">
          <Search />
          <h2>Catalogul TTS, anii 2007–2009</h2>
          <Categories />
        </div>
      </div>
      <RenderBlocks blocks={page.layout} />
    </>
  )
}
