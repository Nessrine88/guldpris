import { lang } from '@/lib/env'
import Img from '../Img'
import Link from 'next/link'

interface FeaturedProductProps {
	id: string
	title: { [key: string]: string }
	link?: string
	image: any
}

export default function FeaturedProduct({
	id,
	title,
	link,
	image,
}: FeaturedProductProps) {
	const productLink = link || `/product/${id}`

	return (
		<Link
			href={productLink}
			className="flex h-full w-64 flex-col rounded-lg bg-white transition hover:shadow-lg"
		>
			{/* Image Section */}
			<div className="border-b border-gray-200 p-4">
				<div className="relative mx-auto h-[133px] w-[133px] overflow-hidden">
					<Img
						image={image}
						className="absolute inset-0 h-full w-full object-cover"
					/>
				</div>
			</div>

			{/* Content Section */}
			<div className="flex flex-grow flex-col justify-between p-4 text-left">
				<h2 className="text-base font-medium text-[#181515]">
					{title?.[lang]}
				</h2>
				<div className="mt-2 flex items-baseline justify-between text-sm text-[#7A7572]">
					<span>1 oz gold </span>
					<span className="text-[#181515]">
						<span className="text-xs text-[#7A7572]">from</span> €298.92
					</span>
				</div>
			</div>
		</Link>
	)
}
