import { fetchSanity, groq } from '@/lib/sanity/fetch'
import { modulesQuery } from '@/lib/sanity/queries'
import processMetadata from '@/lib/processMetadata'
import { expandShortcodes } from '@/ui/modules/Shortcode'
import Modules from '@/ui/modules'
import LittleSideBar from '../components/LittleSideBar'

export default async function Page() {
	const page = await getPage()
	const expandedPage = expandShortcodes(page)

	// Split the modules array into three parts: the first module, the second module, and the rest
	const firstModule = page.modules?.slice(0, 1) // First module
	const secondModule = page.modules?.slice(1, 2) // Second module
	const remainingModules = page.modules?.slice(2) // Remaining modules

	return (
		<>
			<div className="md:section flex max-w-[1440px]">
				<div className="mt-20">
					<LittleSideBar />
				</div>

				<div>
					<div className="-mt-10">
						{firstModule && <Modules modules={firstModule} page={page} />}

						{/* Render the second module */}
						{secondModule && <Modules modules={secondModule} page={page} />}
					</div>
				</div>
			</div>

			{/* Render the remaining modules */}
			{remainingModules && <Modules modules={remainingModules} page={page} />}
		</>
	)
}

export async function generateMetadata() {
	const page = await getPage()
	return processMetadata(page)
}

async function getPage() {
	const page = await fetchSanity<Sanity.Page>(
		groq`*[_type == 'page' && metadata.slug.current == 'buy-silver'][0]{
      ...,
      modules[]{ ${modulesQuery} },
      metadata {
        ...,
        'ogimage': image.asset->url
      }
    }`,
		{
			tags: ['buy-silver'],
		},
	)

	if (!page)
		throw new Error(
			"Missing 'page' document with metadata.slug 'index' in Sanity Studio",
		)

	return page
}
