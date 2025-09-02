// types.ts

export interface SpotPrices {
	id: number
	goldPriceDKK: number
	goldPriceSEK: number
	goldPriceNOK: number
	goldPriceEUR: number
	goldPriceUSD: number
	goldPriceGBP: number
	silverPriceDKK: number
	silverPriceSEK: number
	silverPriceNOK: number
	silverPriceEUR: number
	silverPriceUSD: number
	silverPriceGBP: number
	createdAt: string
	updatedAt: string
}

export interface BuyPrice {
	interval: string
	price: string
}

export interface ProductVendor {
	url: string
	price: string
	stock_amount: string | boolean
	in_stock: boolean
	buy_prices: BuyPrice[] | null
	buy_price: string
	tavexId?: string
}

export interface Product {
	vitus: ProductVendor
	tavex: ProductVendor
	nyfortuna: ProductVendor
	_id: string
	type: string
	title: string
	createdAt: string
	weight: string
	carat: number
	manufacturer: string
	circulated: string
	lowest: number
	highest: number
	fallback: number
	scraper_id: string
	tavexId: string
	nordiskGuldPrice: number
	appliedRule: string
	lowestCompetitorPrice: number
	lowestCompetitor: string
	highestCompetitorBuyPrice: number
	highestCompetitorBuy: string
}

export interface ApiResponse {
	spot: SpotPrices
	products: Product[]
}
