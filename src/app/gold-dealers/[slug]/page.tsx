import { fetchSanity } from '@/lib/sanity/fetch'
import { groq } from '@/lib/sanity/fetch'
import GoldDealersPageClient from '../components/GoldDealersPageClient'

export default async function GoldDealersPage({
	params,
}: {
	params: { slug: string }
}) {
	const data = await fetchSanity(
		groq`*[_type == "page" && metadata.slug.current == "gold-dealers"][0]{
      "cards": modules[_type == "businessCards"].cards[] {
        name,
        image,
        phone,
        description,
        website,
        videoUrl,
        address {
          line1,
          line2,
        },
        hours {
          day,
          time
        },
        slug,
        modules[] {
          _type,
          title,
          products[] {
            _key,
            name,
            image,
            price
          }
        }
      }
    }`,
	)

	const cards = data?.cards || []
	const card = cards.find((card: any) => card.slug?.current === params.slug)

	if (!card) {
		return <div>Card not found</div>
	}

	return <GoldDealersPageClient card={card} />
}
