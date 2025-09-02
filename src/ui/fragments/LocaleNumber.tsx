import { currency, lang, locale } from '@/lib/env'

export default function LocaleNumber({
	amount,
	style = 'decimal',
	minimumFractionDigits = 2,
}: {
	amount: number | string | undefined
	style?: 'decimal' | 'currency' | 'percent'
	minimumFractionDigits?: number
}) {
	if (!amount) return null
	return (
		<span>
			{new Intl.NumberFormat(lang, {
				style,
				currency,
				minimumFractionDigits,
			}).format(Number(amount))}
		</span>
	)
}
