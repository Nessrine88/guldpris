import { cn } from '@/lib/utils'
import CTA from './CTA'

export default function CTAList({
	ctas,
	className,
	ctaClassName,
}: React.HTMLAttributes<HTMLParagraphElement> & {
	ctas?: Sanity.CTA[]
	ctaClassName?: string
}) {
	return (
		<div className={cn('flex flex-wrap items-center gap-[.5em]', className)}>
			{ctas?.map((cta, key) => (
				<CTA
					className={`${cn(ctaClassName, 'text-center text-ink max-sm:w-full')}`}
					{...cta}
					key={key}
				/>
			))}
		</div>
	)
}
