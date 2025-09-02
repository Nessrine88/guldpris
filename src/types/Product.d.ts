declare global {
	namespace Product {
		type ProductCompetitor = {
			url: string
			price: string
			stock_amount: string
			in_stock: string
			buy_prices: null
			buy_price: string
			buy_prices?: {
				interval: string
				price: string
			}[]
		}

		type ProductData = {
			vitus: ProductCompetitor
			tavex: ProductCompetitor
			nyfortuna: ProductCompetitor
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
	}
}

export {}
