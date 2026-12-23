import { routes } from '../../../routes'

const { Page, generateMetadata, generateStaticParams } = routes('fr')

export const dynamicParams = false
export { generateMetadata, generateStaticParams }
export default Page
