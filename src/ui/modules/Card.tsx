'use client'

import { PortableText } from '@portabletext/react'
import Img from '@/ui/Img'

interface Image {
	image?: { asset: any }
	title?: string
	item?: string
	altText?: string
}

interface Category {
	image?: { asset: any }
	title?: string
	items?: string
	altText?: string
}

interface CardModuleProps {
	intro?: any[]
	theme?: 'light' | 'dark'
	description?: string
	images?: Image[]
	categories?: Category[]
	alignment?: 'left' | 'center'
	grid?: number
}

export default function CardModule({
	intro = [],
	theme = 'light',
	description = '',
	images = [],
	categories = [],
	alignment = 'center',
	grid = 4,
}: CardModuleProps) {
	const classNames = getThemeClassNames(alignment)
	const gridCols = `grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-${grid}`

	return (
		<div className="section">
			<section>
				{/* Intro Text */}
				<div className={classNames}>
					<h1 className="font-inter pt-10 text-xl font-semibold leading-tight text-[#181515] sm:text-3xl md:text-[42px] md:leading-normal">
						<PortableText value={intro} />
					</h1>

					{/* Description */}
					{description && (
						<p className="mb-5 text-lg font-normal text-[#181515]">
							{description}
						</p>
					)}
				</div>

				{/* Categories Grid */}
				{categories.length > 0 && (
					<div className={`mx-auto grid overflow-hidden ${gridCols} gap-6`}>
						{categories.map((category, index) => (
							<a
								key={index}
								href="#"
								className="flex w-full flex-col items-center rounded-lg bg-gray-500 p-6 transition-shadow duration-200 hover:shadow-lg"
							>
								<div className="bg-muted group relative aspect-[1.28/1] w-full overflow-hidden rounded-lg transition-all hover:shadow-lg">
									<Img
										image={category.image}
										alt={category.altText || 'Category image'}
										className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
									/>
									<div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
								</div>
								<div className="w-full border-b border-gray-200 pt-10"></div>
								<h2 className="text-center font-medium">{category.title}</h2>
								<p className="mt-1 text-sm text-gray-500">
									{category.items} Items
								</p>
							</a>
						))}
					</div>
				)}
			</section>

			{/* Images Grid */}
			{images.length > 0 && (
				<div className={`grid ${gridCols} mt-10 gap-6`}>
					{images.map((image, index) => (
						<div
							key={index}
							className="mx-auto flex w-full justify-center rounded-lg bg-[#F8F8F8] transition-shadow duration-200 hover:shadow-lg"
						>
							<div className="w-full border-b border-[#ECECEC] p-4">
								<div className="mb-3 w-full border-b border-[#ECECEC] p-4">
									<div className="relative mx-auto h-[133px] w-[133px] overflow-hidden">
										<Img
											image={image.image}
											className="absolute inset-0 h-full w-full object-contain"
										/>
									</div>
								</div>
								<div className="mb-5">
									{image.title && (
										<h3 className="text-center text-lg font-semibold text-[#181515]">
											{image.title}
										</h3>
									)}
									<h4 className="text-center text-sm text-[#7A7572]">
										{image.item}
									</h4>
								</div>
							</div>
						</div>
					))}
				</div>
			)}
		</div>
	)
}

const getThemeClassNames = (alignment: string | undefined) => {
	return alignment === 'left' ? 'text-left' : 'text-center'
}
