import React, { useState } from 'react'
import { Button } from './button'
import { Product } from '@/app/types'

interface ProductsListProps {
	products: Product[]
	tableTitle: string
	isModal?: boolean
}

const troyOunceValues = [
	{ value: 1, label: '1 oz' },
	{ value: 0.5, label: '1/2 oz' },
	{ value: 0.25, label: '1/4 oz' },
	{ value: 0.1, label: '1/10 oz' },
]

const ProductsList: React.FC<ProductsListProps> = ({
	products,
	tableTitle,
	isModal = false,
}) => {
	const [selectedWeight, setSelectedWeight] = useState(troyOunceValues[0].label)
	const [isModalOpen, setIsModalOpen] = useState(false)

	const getTroyOunceValue = (label: string) => {
		const selectedTroyOunce = troyOunceValues.find(
			(troyOunce) => troyOunce.label === label,
		)
		return selectedTroyOunce ? selectedTroyOunce.value : 1
	}

	const calculateFormattedWeight = (weight: string) => {
		const troyOunceValue = getTroyOunceValue(weight)
		return `${troyOunceValue} oz`
	}

	return (
		<div className="w-full">
			{/* Title */}
			<h2 className="mb-6 text-sm font-bold md:text-[22px]">{tableTitle}</h2>

			{/* Weight Selection Buttons */}
			<div className="flex gap-2 rounded-lg bg-[#F8F8F8] p-5">
				{troyOunceValues.map((weight) => (
					<Button
						key={weight.label}
						variant={selectedWeight === weight.label ? 'default' : 'outline'}
						size="sm"
						className={`rounded-[32px] ${
							selectedWeight === weight.label ? 'bg-black text-white' : ''
						}`}
						onClick={() => setSelectedWeight(weight.label)}
					>
						{weight.label}
					</Button>
				))}
			</div>

			{/* Products List */}
			<div className="h-[400px] w-full overflow-y-scroll bg-[#F8F8F8] p-4">
				{products?.map((product, index) => (
					<div
						key={index}
						className={`flex items-center justify-between p-4 ${index % 2 === 0 ? 'bg-white' : 'bg-[#F8F8F8]'}`}
					>
						{/* Title */}
						<span
							className={`flex-1 text-left text-sm font-medium md:text-sm ${
								isModalOpen ? '' : 'truncate'
							}`}
						>
							{product.title}
						</span>

						{/* Formatted Weight */}
						<span className="ml-10 flex-1 text-left text-sm text-gray-500">
							{calculateFormattedWeight(selectedWeight)}
						</span>

						{/* Lowest Price */}
						<span className="flex-1 text-right text-sm font-semibold text-[#181515]">
							<span className="text-xs text-gray-500">from </span> €
							{(
								product.lowestPrice * getTroyOunceValue(selectedWeight)
							).toFixed(2)}
						</span>
					</div>
				))}
			</div>

			{/* "See All" Button */}
			<button
				className="w-full rounded-b-lg bg-[#f8f8f8] py-3 text-center text-sm font-semibold text-ink hover:bg-orange-100 focus:outline-none"
				onClick={() => setIsModalOpen(true)}
			>
				See All
			</button>

			{/* Modal */}
			{isModalOpen && (
				<div className="fixed inset-0 z-50 flex items-center justify-center px-5">
					{/* Modal Overlay */}
					<div
						className="absolute inset-0 bg-black opacity-50"
						onClick={() => setIsModalOpen(false)}
					></div>

					{/* Modal Content */}
					<div className="section relative mx-auto rounded bg-white p-6 shadow-lg">
						{/* Modal Header */}
						<div className="mb-4 flex items-center justify-between">
							<h2 className="text-xl font-bold">{tableTitle}</h2>
							<button
								className="text-gray-600 hover:text-gray-800"
								onClick={() => setIsModalOpen(false)}
							>
								&#x2715;
							</button>
						</div>

						{/* Weight Selection Buttons in Modal */}
						<div className="mb-4 flex gap-2">
							{troyOunceValues.map((weight) => (
								<Button
									key={weight.label}
									variant={
										selectedWeight === weight.label ? 'default' : 'outline'
									}
									size="sm"
									className={`rounded-[32px] ${
										selectedWeight === weight.label ? 'bg-black text-white' : ''
									}`}
									onClick={() => setSelectedWeight(weight.label)}
								>
									{weight.label}
								</Button>
							))}
						</div>

						{/* Products List in Modal */}
						<div className="max-h-96 overflow-y-auto">
							{products?.map((product, index) => (
								<div
									key={index}
									className={`flex items-center justify-between p-4 ${
										index % 2 === 0 ? 'bg-white' : 'bg-[#F8F8F8]'
									}`}
								>
									{/* Title */}
									<span className="flex-1 text-sm font-medium md:text-sm">
										{product.title}
									</span>

									{/* Formatted Weight */}
									<span className="flex-1 text-center text-sm text-gray-500">
										{calculateFormattedWeight(selectedWeight)}
									</span>

									{/* Lowest Price */}
									<span className="flex-1 text-right text-sm font-semibold text-[#181515]">
										<span className="text-xs text-gray-500">from </span> €
										{(
											product.lowestPrice * getTroyOunceValue(selectedWeight)
										).toFixed(2)}
									</span>
								</div>
							))}
						</div>
					</div>
				</div>
			)}
		</div>
	)
}

export default ProductsList
