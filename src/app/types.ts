// types.ts or models.ts
export interface Product {
	title: string
	type: string
	weight: number
	nordiskGuldPrice: number
	lowestCompetitorPrice: number
	formattedWeight: string // Ensure it is always a string
	lowestPrice: number
}
