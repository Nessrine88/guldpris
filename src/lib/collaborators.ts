import { fetchSanity, groq } from '@/lib/sanity/fetch'

export async function fetchCollaborators(productId: string) {
	const query = groq`
    {
      "imageAsset": *[_type == 'sanity.imageAsset' && title == '${productId}'][0],
      "collaborators": *[_type == 'collaborators' && title == 'product collaborators'][0],
      "faq": *[_type == 'faq' && title == 'product-faq'][0]
    }
  `

	try {
		const fetched = await fetchSanity<{
			imageAsset: any
			collaborators: Sanity.Collaborators
			faq: Sanity.Faq
		}>(query, {})

		return fetched.collaborators
	} catch (error) {
		console.error('Error fetching data from Sanity:', error)
	}
}
