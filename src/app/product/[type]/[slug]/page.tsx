import { notFound } from 'next/navigation'
import Product from '@/ui/modules/product/Product'
import { fetchProduct, fetchProducts } from '@/lib/backend/client'

export default async function Page({ params }: Props) {
	if (!params.slug || !params.type) {
		console.error('Invalid params:', params)
		return notFound()
	}

	const product = await getProduct(params)
	if (!product) {
		console.error('Product not found:', params)
		return notFound()
	}

	return <Product product={product} />
}

export async function generateStaticParams() {
	try {
		const products = await fetchProducts()

		console.log('Fetched products:', products) // Debugging

		// Ensure `products` is always an array
		if (!Array.isArray(products)) {
			console.error(
				'Fetched products is not an array or is undefined:',
				products,
			)
			return []
		}

		if (products.length === 0) {
			console.warn('No products found.')
			return []
		}

		return products
			.filter((product) => {
				const isValid =
					product &&
					typeof product.id !== 'undefined' &&
					typeof product.type !== 'undefined'
				if (!isValid) {
					console.warn('Invalid product entry:', product)
				}
				return isValid
			})
			.map((product) => ({
				slug: `${product.name}-${product.id}`,
				type: product.type,
			}))
	} catch (error) {
		console.error('Error fetching products:', error)
		return []
	}
}

async function getProduct(params: Props['params']) {
	if (!params.slug || !params.type) return null

	const decodedSlug = decodeURIComponent(params.slug)
	const id = decodedSlug.split('-').pop()

	if (!id || isNaN(Number(id))) {
		console.error('Invalid product ID extracted from slug:', decodedSlug)
		return null
	}

	const product = await fetchProduct(Number(id), params.type)
	if (!product) {
		console.error('Product fetch returned null for ID:', id)
		return null
	}

	return product
}

type Props = {
	params: {
		slug: string
		type: string
	}
}
