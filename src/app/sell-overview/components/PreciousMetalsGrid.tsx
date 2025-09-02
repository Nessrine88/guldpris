import Image from 'next/image'

const cardData = [
	{
		title: 'Old Gold',
		image: '/golds.png',
		alt: 'Old gold jewelry pieces',
		items: 20,
	},
	{
		title: 'Old Silver',
		image: '/coin.png',
		alt: 'Vintage silverware set',
		items: 20,
	},
	{
		title: 'Golden Bars',
		image: '/coin.png',
		alt: 'Gold bar',
		items: 20,
	},
	{
		title: 'Silver Bars',
		image: '/coin.png',
		alt: 'Silver bar',
		items: 20,
	},
	{
		title: 'Gold Coins',
		image: '/coin.png',
		alt: 'Gold coin',
		items: 20,
	},
	{
		title: 'Silver Coins',
		image: '/coin.png',
		alt: 'Silver coin',
		items: 20,
	},
	{
		title: 'Gold Coins',
		image: '/gold-bars.png',
		alt: 'Gold coin',
		items: 20,
	},
	{
		title: 'Silver Coins',
		image: '/silverBars.png',
		alt: 'Silver coin',
		items: 20,
	},
]

export default function PreciousMetalsGrid() {
	return (
		<div className="container px-4 py-28 md:mx-auto">
			<div className="mb-12 space-y-4">
				<h1 className="text-[42px] font-bold tracking-tight">
					Which Precious Metal Do You Want To Sell?
				</h1>
				<p className="text-muted-foreground text-lg">
					Find top precious metal purchasing prices, Denmark's largest price
					comparison for gold and silver. Over 30,000 precious metal products,
					constantly updated prices, only verified dealers. For price
					comparisons:
				</p>
			</div>

			<div className="grid grid-cols-1 gap-8 md:grid-cols-2">
				{cardData.map((card, index) => (
					<div key={index} className="h-[310px] hover:shadow-lg">
						<div className="space-y-4 bg-gray-50 p-6">
							<div className="relative aspect-[10/7] overflow-hidden rounded-lg border-b md:aspect-[10/3]">
								<Image
									src={card.image}
									alt={card.alt}
									fill
									className="object-contain p-8"
								/>
							</div>
							<div className="text-center">
								<h2 className="text-xl font-semibold">{card.title}</h2>
								<p className="text-muted-foreground text-sm">
									{card.items} Items
								</p>
							</div>
						</div>
					</div>
				))}
			</div>
		</div>
	)
}
