import { type Args, metadataOf, paramsOf, render } from '../../routes'

export const dynamicParams = false
export const generateStaticParams = () => paramsOf('ro')
export const generateMetadata = (args: Args) => metadataOf('ro', args)
export default function Page(args: Args) {
  return render('ro', args)
}
