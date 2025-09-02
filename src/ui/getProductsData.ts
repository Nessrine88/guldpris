import axios from 'axios'
import productsData from '@/demoData/productsData'

export const getProductsData = async () => {
	try {
		if (process.env.NODE_ENV === 'development') {
			return { data: productsData }
		}
		const response = await axios.get(
			process.env.SCRAPER_URL ?? 'http://localhost:3000/api/goldscraping',
			{
				headers: { Authorization: `Bearer ${process.env.SCRAPER_JWT_TOKEN}` },
			},
		)
		if (response.data && Array.isArray(response.data)) {
			return response
		} else {
			// Fallback to productsData if the response data is not an array
			return { data: productsData }
		}
	} catch (error) {
		if (axios.isAxiosError(error)) {
			// Axios error
			console.error('Error fetching products data:', error.message)
		} else {
			// Non-Axios error
			console.error('Unexpected error:', error)
		}

		// Fallback to productsData if the scraping URL doesn't work
		return { data: productsData }
	}
}
