import { PortableText } from '@portabletext/react'
import Pretitle from '@/ui/Pretitle'
import { lang } from '@/lib/env'
import Img from '../Img'
import Highlight from '../fragments/Highlight'

export default function HeroHighlights({
	title,
	content,
	image,
	highlights,
}: Partial<Sanity.HeroHighlight>) {
	return (
		<section className="section py-8 sm:py-10 md:py-16">
			<div className="mx-auto lg:px-8">
				<div className="richtext mx-auto text-balance">
					{/* Title */}
					{title?.[lang] && (
						<div className="mb-6 text-center sm:mb-8">
							<Pretitle>{title[lang]}</Pretitle>
						</div>
					)}

					{/* Content */}
					{content?.[lang] && (
						<div className="prose prose-lg mx-auto pb-5 text-center text-[#7A7572]">
							<PortableText value={content[lang]} />
						</div>
					)}

					{/* Image */}
					{image && (
						<figure className="sm:my-4">
							<div className="aspect-square overflow-hidden rounded-lg shadow-lg md:aspect-auto">
								<Img
									image={image}
									className="h-full max-h-[500px] w-full object-cover sm:max-h-[700px] lg:max-h-[800px]"
								/>
							</div>
						</figure>
					)}

					{/* Highlights */}
					{highlights && highlights.length > 0 && (
						<div className="grid w-full gap-6 text-center sm:gap-8 md:grid-cols-2 lg:grid-cols-3">
							{highlights.map((highlight) => (
								<div
									key={highlight._key}
									className="flex w-full justify-center"
								>
									<Highlight {...highlight} />
								</div>
							))}
						</div>
					)}
				</div>
			</div>
		</section>
	)
}
