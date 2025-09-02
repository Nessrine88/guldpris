'use client'

import FaqEntry from './FaqEntry'

export default function FAQ({ faq }: { faq: Sanity.Faq }) {
	return (
		<section className="section my-20 space-y-8 bg-gray-100 px-2 py-16 text-center md:px-16 md:py-32">
			<h1 className="text-2xl">FAQ</h1>
			<div className="flex flex-col space-y-4 text-left">
				{faq.items.map((entry: Sanity.FaqEntry) => FaqEntry({ entry }))}
			</div>
		</section>
	)
}
