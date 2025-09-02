import { fetchSanity, groq } from '@/lib/sanity/fetch'
import processMetadata from '@/lib/processMetadata'

export async function generateMetadata() {
	const page = await fetchSanity<Sanity.Page>(
		groq`*[_type == 'page' && metadata.slug.current == 'buy-gold'][0]{
			...,
			modules[]{ ... },
			metadata {
				...,
				'ogimage': image.asset->url
			}
		}`,
		{
			tags: ['buy-gold'],
		},
	)

	if (!page)
		throw new Error(
			"Missing 'page' document with metadata.slug 'buy-gold' in Sanity Studio",
		)

	return processMetadata(page)
}
