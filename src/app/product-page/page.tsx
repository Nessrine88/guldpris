import { fetchSanity, groq } from '@/lib/sanity/fetch'
import { modulesQuery } from '@/lib/sanity/queries'
import Modules from '@/ui/modules'
import processMetadata from '@/lib/processMetadata'
import { expandShortcodes } from '@/ui/modules/Shortcode'
import Collaborators from '@/ui/fragments/Collaborators'
import CollaboratorsSection from '../CollaboratorsSection'

export default async function Page() {
	const page = await getPage()
	const expandedPage = expandShortcodes(page)

	// Split the modules array into two parts: the first module and the rest
	const firstModule = page.modules?.slice(0, 1) // First module
	const remainingModules = page.modules?.slice(1) // Remaining modules

	return (
		<>
			<div className="flex flex-col lg:flex-row">
				{/* Render the first module in a flex container */}
				{firstModule && (
					<div className="section">
						<Modules modules={firstModule} page={page} />
					</div>
				)}
			</div>

			{remainingModules && <Modules modules={remainingModules} page={page} />}
			<CollaboratorsSection />
		</>
	)
}

export async function generateMetadata() {
	const page = await getPage()
	return processMetadata(page)
}

async function getPage() {
	const page = await fetchSanity<Sanity.Page>(
		groq`*[_type == 'page' && metadata.slug.current == 'product-page'][0]{
      ...,
      modules[]{ ${modulesQuery} },
      metadata {
        ...,
        'ogimage': image.asset->url
      }
    }`,
		{
			tags: ['product-page'],
		},
	)

	if (!page)
		throw new Error(
			"Missing 'page' document with metadata.slug 'index' in Sanity Studio",
		)

	return page
}
