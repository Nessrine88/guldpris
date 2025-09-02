'use client'

import { useState, useEffect } from 'react'
import ProductsList from '@/ui/ProductsList'
import { getProductsData } from '@/ui/getProductsData'
import { groupBy } from 'lodash'
import { roundToNearestTroyOunce, calculateLowestPrice } from '@/lib/utils'
import { Product } from '../types'
import { ChevronDown } from 'lucide-react'

const ProductsOverview = () => {
	const [products, setProducts] = useState<Product[]>([])
	const [selectedTable, setSelectedTable] = useState<
		'Gold Coins' | 'Bars' | 'Silver Coins' | 'Silver Bars' | ''
	>('Gold Coins')
	const [isMobile, setIsMobile] = useState(false)
	const [isOpen, setIsOpen] = useState(false)
	const [isModalOpen, setIsModalOpen] = useState(false)

	useEffect(() => {
		const fetchProducts = async () => {
			const content = await getProductsData()
			const formattedProducts = content.data.products.map((product: any) => ({
				...product,
				lowestPrice: calculateLowestPrice(product),
				formattedWeight: roundToNearestTroyOunce(product.weight) || 'N/A',
			}))
			setProducts(formattedProducts)
		}

		fetchProducts()
	}, [])

	useEffect(() => {
		const handleResize = () => setIsMobile(window.innerWidth <= 768)
		handleResize()
		window.addEventListener('resize', handleResize)
		return () => window.removeEventListener('resize', handleResize)
	}, [])

	const groupedProducts = groupBy(products, 'type')
	const groupedByWeight = {
		'Gold Coins': groupBy(
			groupedProducts.coin || [],
			(item) => item.formattedWeight,
		),
		Bars: groupBy(groupedProducts.bars || [], (item) => item.formattedWeight),
		'Silver Coins': groupBy(
			groupedProducts.coin || [],
			(item) => item.formattedWeight,
		),
		'Silver Bars': groupBy(
			groupedProducts.bars || [],
			(item) => item.formattedWeight,
		),
	}

	const handleCloseModal = () => {
		setSelectedTable('')
		setIsModalOpen(false) // Close modal when the close button is clicked
	}

	const handleSelect = (item: {
		label: string
		value: 'Gold Coins' | 'Bars' | 'Silver Coins' | 'Silver Bars' | ''
	}) => {
		setSelectedTable(item.value)
		setIsOpen(false) // Close the dropdown when an item is selected
	}

	const menuItems: {
		label: string
		value: 'Gold Coins' | 'Bars' | 'Silver Coins' | 'Silver Bars' | ''
	}[] = [
		{ label: 'Gold Coins', value: 'Gold Coins' },
		{ label: 'Silver Coins', value: 'Silver Coins' },
		{ label: 'Bars', value: 'Bars' },
		{ label: 'Silver Bars', value: 'Silver Bars' },
	]

	return (
		<div className="w-full">
			{isMobile ? (
				<div className="inline-block w-full text-left">
					{/* Custom Dropdown for Mobile View */}
					<div className="relative inline-block w-full">
						<button
							type="button"
							onClick={() => setIsOpen(!isOpen)}
							className="my-3 flex w-full min-w-[200px] items-center justify-between rounded-lg border border-gray-300 bg-[#f8f8f8] px-4 py-2 text-sm transition-all duration-200 ease-in-out hover:bg-[#f0f0f0] focus:outline-none focus:ring-2"
						>
							<span>{selectedTable}</span>
							<ChevronDown
								className={`ml-2 h-4 w-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
							/>
						</button>

						{/* Dropdown Menu */}
						{isOpen && (
							<div className="absolute left-0 mt-1 w-full rounded-md border bg-white shadow-lg">
								<div className="py-1">
									{menuItems.map((item, index) => (
										<a
											key={index}
											href="#"
											onClick={() => handleSelect(item)}
											className="block px-4 py-2 text-sm text-[#7A7572] hover:bg-[#f8f8f8] hover:text-[#181515]"
										>
											{item.label}
										</a>
									))}
								</div>
							</div>
						)}
					</div>

					<div>
						{/* Display the list of products for the selected table */}
						{selectedTable &&
						groupedByWeight[selectedTable] &&
						groupedByWeight[selectedTable]['1oz'] &&
						groupedByWeight[selectedTable]['1oz'].length > 0 ? (
							<ProductsList
								products={groupedByWeight[selectedTable]['1oz']}
								tableTitle={selectedTable}
								isModal={false}
							/>
						) : (
							<div className="rounded-lg border py-10 text-center">
								No Products Available
							</div>
						)}
					</div>
				</div>
			) : (
				<div className="grid grid-cols-1 gap-5 md:grid-cols-2">
					{Object.entries(groupedByWeight).map(([tableTitle, weights]) => (
						<div key={tableTitle} className="flex-1">
							<div className="mb-5 cursor-pointer">
								{/* Only show the modal if the user clicks on a specific table */}
								{weights['1oz'] && weights['1oz'].length > 0 ? (
									<ProductsList
										products={weights['1oz']}
										tableTitle={tableTitle}
										isModal={false}
									/>
								) : (
									<div className="rounded-lg border py-10 text-center">
										{`No Products Available`}
									</div>
								)}
							</div>
						</div>
					))}
				</div>
			)}

			{/* Modal for Full Table View */}
			{selectedTable &&
			groupedByWeight[selectedTable]?.['1oz'] &&
			!isMobile &&
			isModalOpen ? (
				<div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
					<div className="section relative w-full max-w-4xl rounded-lg bg-white p-6 shadow-lg">
						<button
							onClick={handleCloseModal}
							className="absolute right-2 top-2 text-[10px] font-bold text-gray-500 hover:text-black"
						>
							✖
						</button>
						<div className="max-h-[70vh] overflow-y-auto p-2">
							<ProductsList
								products={groupedByWeight[selectedTable]['1oz']}
								tableTitle={selectedTable}
								isModal={true}
							/>
						</div>
					</div>
				</div>
			) : null}
		</div>
	)
}

export default ProductsOverview
