import Link from 'next/link'
import processUrl from '@/lib/processUrl'
import Img from '@/ui/Img'
import Date from '@/ui/Date'
import Categories from './Categories'
import { cn } from '@/lib/utils'

export default function PostPreview({
	post,
	view,
}: {
	post: Sanity.BlogPost
	view?: 'row' | 'column'
}) {
	let excerpt = post.body
		.map((block: any) => block.children.map((child: any) => child.text))
		.flat()
		.join('')
	if (excerpt.length > 200) {
		excerpt = excerpt.slice(0, 200) + '...'
	}

	const twClasses = view === 'row' ? 'flex-row' : 'flex-col'
	const figureClasses = view === 'row' ? '' : 'md:w-full'

	return (
		<Link
			className={`group flex ${twClasses} relative gap-4`}
			href={processUrl(post, { base: false })}
		>
			<figure
				className={cn(
					`aspect-square w-full overflow-hidden rounded-md md:w-1/2`,
					figureClasses,
				)}
			>
				<Img
					className="h-full w-full object-cover transition-transform group-hover:scale-105"
					image={post.metadata.image}
					imageWidth={800}
				/>
			</figure>

			<div className="flex w-full flex-col justify-between">
				<div>
					<div className="text-lg font-bold leading-5 group-hover:underline">
						{post.metadata.title}
					</div>
					<div className="text-sm text-gray-500">{excerpt}</div>
				</div>
				<div className="mt-2 flex flex-wrap gap-x-2">
					<Categories categories={post.categories} />
				</div>
			</div>
		</Link>
	)
}
