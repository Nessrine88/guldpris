import { fetchSanity, groq } from '@/lib/sanity/fetch'
import { PortableText } from '@portabletext/react'
import Filtering from '@/ui/modules/blog/Rollup/Filtering'
import List from './List'
import { stegaClean } from '@sanity/client/stega'
import { cn } from '@/lib/utils'

export default async function Rollup({
	intro,
	limit = 100,
	displayFilters,
	predefinedFilters,
}: Partial<{
	intro: any
	limit: number
	displayFilters: boolean
	predefinedFilters: Sanity.BlogCategory[]
}>) {
	const posts = await fetchSanity<Sanity.BlogPost[]>(
		groq`*[_type == 'blog.post'][0...$limit]|order(publishDate desc){
			...,
			categories[]->
		}`,
		{
			params: { limit },
			tags: ['posts'],
		},
	)

	let twClasses = 'grid md:grid-flow-col'

	return (
		<section className="section space-y-8">
			{intro && (
				<header className="richtext">
					<div className="text-center text-2xl md:text-3xl">
						<PortableText value={intro} />
					</div>
				</header>
			)}

			{displayFilters && <Filtering predefinedFilters={predefinedFilters} />}

			<List
				posts={posts}
				predefinedFilters={predefinedFilters}
				className={cn('gap-x-6 gap-y-4', twClasses)}
			/>
		</section>
	)
}
