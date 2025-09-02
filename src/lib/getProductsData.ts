// getProductsData.ts
import axios from 'axios'
import dev from '@/lib/env'
import productsData from '@/demoData/productsData'

export const getProductsData = async () => {
	if (dev) {
		return { data: productsData }
	}
	return axios.get(
		process.env.SCRAPER_URL ?? 'http://localhost:3000/api/goldscraping',
		{
			headers: { Authorization: `Bearer ${process.env.SCRAPER_JWT_TOKEN}` },
		},
	)
}
