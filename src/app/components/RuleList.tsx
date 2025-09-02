import React from 'react'
import {
	Accordion,
	AccordionItem,
	AccordionTrigger,
	AccordionContent,
} from '@/ui/accordion'

interface Rule {
	title: string
	content: string
}

interface RulesListProps {
	heading: string
	rules: Rule[]
}

const RulesList: React.FC<RulesListProps> = ({ heading, rules }) => {
	return (
		<div className="space-y-8">
			<h1 className="text-center text-[28px] font-bold leading-tight">
				{heading}
			</h1>

			<Accordion type="single" collapsible className="w-full space-y-4">
				{rules.map((rule, index) => (
					<AccordionItem
						key={index}
						value={`item-${index}`}
						className="rounded-lg border border-gray-200 px-6 py-4"
					>
						<AccordionTrigger className="text-left hover:no-underline">
							<span className="pr-4 text-[15px] font-medium">{rule.title}</span>
						</AccordionTrigger>
						<AccordionContent>
							<p className="pb-4 pt-2 text-[15px] text-gray-600">
								{rule.content}
							</p>
						</AccordionContent>
					</AccordionItem>
				))}
			</Accordion>
		</div>
	)
}

export default RulesList
