import { fetchSanity, groq } from '@/lib/sanity/fetch'
import Filter from './Filter'
import css from './Filtering.module.css'
import { cn } from '@/lib/utils'

export default async function Filtering({
	predefinedFilters,
}: {
	predefinedFilters?: Sanity.BlogCategory[]
}) {
	let categories: Sanity.BlogCategory[] = []

	try {
		categories = await fetchSanity<Sanity.BlogCategory[]>(
			groq`*[ 
            _type == 'blog.category' &&
            count(*[_type == 'blog.post' && references(^._id)]) > 0
        ]|order(title)`,
			{ tags: ['categories'] },
		)

		// Log categories to check the structure and see if it's returning valid data
		console.log('Categories fetched:', categories)
	} catch (error) {
		console.error('Error fetching categories:', error)
		return <div>Error loading categories.</div> // Graceful fallback UI
	}

	// Ensure categories is always an array
	const filtered = (Array.isArray(categories) ? categories : []).filter(
		(category) =>
			!predefinedFilters?.length ||
			predefinedFilters.some((filter) => filter._id === category._id),
	)

	return (
		<fieldset>
			<legend className="sr-only">Filter by category</legend>

			<div className={cn(css.list, 'filtering group flex flex-wrap gap-1')}>
				<Filter label="All" />
				{filtered.length > 0 ? (
					filtered.map((category, key) => (
						<Filter label={category.title} value={category._id} key={key} />
					))
				) : (
					<div>No categories available</div>
				)}
			</div>
		</fieldset>
	)
}
