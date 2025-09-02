import { cn } from '@/lib/utils'
import { PortableText } from '@portabletext/react'
import {
	Accordion,
	AccordionItem,
	AccordionTrigger,
	AccordionContent,
} from '@/ui/accordion'

interface AccordionItemType {
	summary: string
	content: any
	open?: boolean
}

interface AccordionListProps {
	intro?: any
	items?: AccordionItemType[]
	layout?: 'vertical' | 'horizontal'
}

export default function AccordionList({
	intro,
	items,
	layout = 'vertical',
}: AccordionListProps) {
	// Find the index of the item that should be open by default
	const defaultOpenIndex = items?.findIndex((item) => item.open) ?? -1

	return (
		<section
			className={cn(
				'section',
				layout === 'horizontal' ? 'grid gap-8 md:grid-cols-2' : 'space-y-8',
			)}
			itemScope
			itemType="https://schema.org/FAQPage"
		>
			<header
				className={cn(
					'richtext',
					layout === 'horizontal'
						? 'md:sticky-below-header [--offset:1rem]p-4 self-start border-b-2 border-gray-300'
						: 'mx-auto p-6 text-center text-[42px] leading-relaxed md:w-1/2',
				)}
			>
				<PortableText value={intro} />
			</header>

			<div className="mx-auto w-full max-w-screen-md">
				<Accordion
					type="single"
					collapsible
					className="w-full space-y-4"
					defaultValue={
						defaultOpenIndex !== -1 ? `item-${defaultOpenIndex}` : undefined
					}
				>
					{items?.map(({ summary, content }, key) => (
						<AccordionItem
							key={key}
							value={`item-${key}`}
							className="rounded-lg border border-gray-300 bg-[#fcfcfd] px-6 py-4 data-[state=open]:border-[#C79618] data-[state=open]:bg-white data-[state=open]:shadow-md"
						>
							<AccordionTrigger
								className={cn(
									'text-left hover:no-underline',
									'data-[state=open]:border-gold data-[state=open]:text-[#C79618]',
									'relative flex items-center',
								)}
							>
								<span className="pr-4 text-[15px] font-medium">{summary}</span>

								{/* Arrow Icon */}
								<span
									className="absolute right-0 transition-all duration-300"
									style={{
										transform: 'rotate(90deg)', // Rotates when closed
										color: 'transparent', // Default color when closed
									}}
									data-state="open"
								>
									&rarr; {/* Replace with your preferred arrow icon */}
								</span>
							</AccordionTrigger>
							<AccordionContent>
								<div className="richtext my-4 text-base font-normal leading-6 text-[#7A7572]">
									<PortableText value={content} />
								</div>
							</AccordionContent>
						</AccordionItem>
					))}
				</Accordion>
			</div>
		</section>
	)
}
