import { useState, useEffect } from 'react'
import { fetchSanity, groq } from '@/lib/sanity/fetch'
import { modulesQuery } from '@/lib/sanity/queries'

// Custom hook for fetching page data based on slug
const usePageData = (slug: string) => {
	const [page, setPage] = useState<Sanity.Page | null>(null)
	const [loading, setLoading] = useState<boolean>(true)
	const [error, setError] = useState<string | null>(null)

	useEffect(() => {
		const fetchPageData = async () => {
			try {
				// console.log("Fetching page data...");
				const fetchedPage = await fetchSanity<Sanity.Page>(
					groq`
          *[_type == 'page' && metadata.slug.current == $slug][0]{
            ...,
            modules[]{ ${modulesQuery} },
            metadata {
              ...,
              'ogimage': image.asset->url
            }
          }
        `,
					{ params: { slug } },
				)

				if (!fetchedPage) {
					throw new Error('Page not found.')
				}

				console.log('Fetched page:', fetchedPage)
				setPage(fetchedPage)
			} catch (err) {
				console.error('Error fetching page data:', err)
				setError('Error fetching page data.')
			} finally {
				setLoading(false)
			}
		}

		fetchPageData()
	}, [slug])

	return { page, loading, error }
}

export default usePageData
