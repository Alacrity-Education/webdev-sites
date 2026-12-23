import { homePage } from '@/components/routes'

const route = homePage('/it')
export const generateMetadata = route.generateMetadata
export default route.Page
