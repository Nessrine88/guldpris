export async function fetchProduct<T = any>(
	id: number,
	type: string,
): Promise<T | null> {
	try {
		const res = await fetch(`${process.env.LAMBDA_BASE_URL}/${type}s/${id}`, {
			headers: { Authorization: process.env.LAMBDA_API_TOKEN || '' },
		})

		if (!res.ok) {
			const text = await res.text()
			console.error('Failed to fetch product:', text)
			throw new Error('Failed to fetch product - ' + text)
		}

		const data = await res.json()

		if (!data || !data[type]) {
			console.error(`No product found for type: ${type} with id: ${id}`)
			return null
		}

		return data[type] // Return the specific product data (bar or coin)
	} catch (error) {
		console.error('Error in fetchProduct:', error)
		return null
	}
}

function formatProduct(product: any, type: 'bar' | 'coin') {
	const weight = product.weight || 0
	const weight_unit = product.weight_unit || 'g'
	const name = product.name || 'Unknown product'
	const suffix = type === 'bar' ? 'guldbar' : 'guldmønt'
	const title = `${weight}${weight_unit} ${name} ${suffix}`

	return {
		...product,
		slug: `${title.split(' ').join('-')}-${product.id}`,
		type,
		title,
		url: `/product/${type}/${title.split(' ').join('-')}-${product.id}`,
	}
}

export async function fetchProducts() {
	try {
		const res = await fetch(`${process.env.LAMBDA_BASE_URL}/products`, {
			headers: { Authorization: process.env.LAMBDA_API_TOKEN || '' },
		})

		if (!res.ok) {
			const text = await res.text()
			console.error('Failed to fetch products for static paths:', text)
			throw new Error('Failed to fetch products for static paths - ' + text)
		}

		const data = await res.json()

		const bars = Array.isArray(data.bars)
			? data.bars.map((bar: any) => formatProduct(bar, 'bar'))
			: []
		const coins = Array.isArray(data.coins)
			? data.coins.map((coin: any) => formatProduct(coin, 'coin'))
			: []

		return [...bars, ...coins]
	} catch (error) {
		console.error('Error in fetchProducts:', error)
		return []
	}
}
