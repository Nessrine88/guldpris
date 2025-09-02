import { twMerge } from 'tailwind-merge'
import { clsx, type ClassValue } from 'clsx'

export function cn(...inputs: ClassValue[]) {
	return twMerge(clsx(inputs))
}

export function nl2br(str?: string) {
	if (!str) return ''
	return str.split('\n').join('<br>')
}

export function slug(str: string) {
	return str
		.toLowerCase()
		.replace(/[\s\W]+/g, '-')
		.replace(/^-+/, '')
		.replace(/-+$/, '')
}

// utils.ts
export function roundToNearestTroyOunce(grams: number): string {
	const troyOunceInGrams = 31.1035
	const troyOunceValues = [
		{ value: 1, label: '1oz' },
		{ value: 0.5, label: '1/2oz' },
		{ value: 0.25, label: '1/4oz' },
		{ value: 0.1, label: '1/10oz' },
	]

	const troyOunces = grams / troyOunceInGrams
	let closest = troyOunceValues[0]

	for (const troyOunce of troyOunceValues) {
		if (
			Math.abs(troyOunces - troyOunce.value) <
			Math.abs(troyOunces - closest.value)
		) {
			closest = troyOunce
		}
	}

	return closest.label
}

export function calculateLowestPrice(product: any): number {
	return (
		Math.round(
			Math.min(product.nordiskGuldPrice, product.lowestCompetitorPrice) * 100,
		) / 100
	)
}
