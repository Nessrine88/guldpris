import { lang } from '@/lib/env'
import { FaChevronRight } from 'react-icons/fa6'

export default function LinkRollup({
	label,
	links,
}: Partial<{
	label: string
	links: Sanity.Link[]
}>) {
	return (
		<section className="w-full space-y-8 bg-gray-100 py-16 md:py-28">
			<div className="section text-s md:space-2 grid grid-cols-1 items-center gap-x-4 gap-y-4 px-1 py-4 font-semibold md:grid-cols-3 md:py-8">
				{links?.map((link) => {
					return (
						<div
							className="flex items-center rounded-md border border-gray-200 bg-canvas p-3"
							key={link._key}
						>
							{link.icon && (
								<div
									className="h-6 w-6 text-gold *:h-full *:w-full"
									dangerouslySetInnerHTML={{ __html: link.icon }}
								></div>
							)}
							<div className="grow px-4">{link.label[lang]}</div>
							<FaChevronRight color="#EAC463" />
						</div>
					)
				})}
			</div>
		</section>
	)
}
