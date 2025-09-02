import React from 'react'

// Define the PricingItem type
interface PricingItem {
	name: string
	purity?: string
	price: string
}

// Data arrays for different precious metal items
const oldGold: PricingItem[] = [
	{ name: '8 karat', purity: '333%', price: '19.28 EUR/g' },
	{ name: '14 karat', purity: '585%', price: '33.81 EUR/g' },
	{ name: '18 karat', purity: '750%', price: '19.28 EUR/g' },
	{ name: '21 karat', purity: '875%', price: '33.81 EUR/g' },
	{ name: '21,6 karat', purity: '900%', price: '19.28 EUR/g' },
	{ name: '22 karat', purity: '916%', price: '33.81 EUR/g' },
	{ name: '24 karat', purity: '999%', price: '19.28 EUR/g' },
	{ name: 'Guldbar', purity: '9999%', price: '33.81 EUR/g' },
]

const oldSilver: PricingItem[] = [
	{ name: 'Tretårnet', purity: '830%', price: '19.28 EUR/g' },
	{ name: 'Sterling', purity: '925%', price: '33.81 EUR/g' },
	{ name: 'Finsølv', purity: '999%', price: '19.28 EUR/g' },
	{ name: 'Sølvbar', purity: 'Sølvbar', price: '33.81 EUR/g' },
	{ name: 'Pletsølv', price: '19.28 EUR/g' },
]

const goldBars: PricingItem[] = [
	{ name: '1kg Gold Bar', price: '19.28 EUR/g' },
	{ name: '500g Gold Bars', price: '33.81 EUR/g' },
	{ name: '100g Gold Bar', price: '19.28 EUR/g' },
]

const silverBars: PricingItem[] = [
	{ name: '1kg Silver Bar', price: '19.28 EUR/g' },
	{ name: '100g Silver Bars', price: '33.61 EUR/g' },
	{ name: '1oz Silver Bar', price: '19.28 EUR/g' },
]

const goldCoins: PricingItem[] = [
	{ name: '1oz Krugerrand', price: '19.28 EUR/g' },
	{ name: '1oz Gold Euro', price: '33.81 EUR/g' },
	{ name: '1oz American Eagle', price: '19.28 EUR/g' },
]

const silverCoins: PricingItem[] = [
	{ name: '1oz Maple Leaf', price: '19.28 EUR/g' },
	{ name: '1oz Kangaroo(Perth Mint)', price: '33.61 EUR/g' },
	{ name: '1oz Viena Philharmonic Orchestra', price: '19.28 EUR/g' },
]

// Table component that accepts tableName and tableData as props
const Table = ({
	tableName,
	tableData,
}: {
	tableName: string
	tableData: PricingItem[]
}) => {
	return (
		<div>
			<h2 className="bg-[#F8F8F8] px-2 py-5 text-2xl font-bold">{tableName}</h2>
			<table className="mx-auto w-full table-auto border-collapse border bg-white p-3 text-left">
				<tbody className="m-3 flex flex-col justify-between">
					{tableData.map((data, index) => (
						<tr
							key={index}
							className={
								index % 2 === 0
									? 'flex justify-between bg-white'
									: 'flex justify-between bg-[#F8F8F8]'
							}
						>
							<td className="px-4 py-2">
								<span>{data.name}</span> {data.purity || '--'}
							</td>
							<td className="px-4 py-2">
								up to <span>{data.price}</span>
							</td>
						</tr>
					))}
				</tbody>
			</table>
		</div>
	)
}

const PricesTableEuro = () => {
	const tableName = 'Old Gold'

	return (
		<div className="w-full bg-[#F8F8F8] md:py-16">
			<div className="section container mx-auto grid grid-cols-1 gap-16 p-5 md:grid-cols-2">
				<div className="flex h-fit flex-col bg-white">
					<Table tableData={oldGold} tableName={tableName} />
				</div>
				<div className="flex h-full flex-col bg-white">
					<Table tableData={oldSilver} tableName="Old Silver" />
				</div>
				<div className="flex h-full flex-col bg-white">
					<Table tableData={goldBars} tableName="Gold Bars" />
				</div>
				<div className="flex h-full flex-col bg-white">
					<Table tableData={silverBars} tableName="Silver Bars" />
				</div>
				<div className="flex h-full flex-col bg-white">
					<Table tableData={goldCoins} tableName="Gold Coins" />
				</div>
				<div className="flex h-full flex-col">
					<Table tableData={silverCoins} tableName="Silver Coins" />
				</div>
			</div>
		</div>
	)
}

export default PricesTableEuro
