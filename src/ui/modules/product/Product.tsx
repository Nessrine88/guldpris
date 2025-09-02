import { fetchSanity, groq } from '@/lib/sanity/fetch'
import Date from '@/ui/Date'
import TableOfContents from '@/ui/modules/RichtextModule/TableOfContents'
import Content from '../RichtextModule/Content'
import Breadcrumbs from '../Breadcrumbs'
import { cn } from '@/lib/utils'
import css from './Post.module.css'
import Link from 'next/link'
import LocaleNumber from '@/ui/fragments/LocaleNumber'
import Img from '@/ui/Img'
import { lang } from '@/lib/env'
import FAQ from '@/ui/fragments/Faq'
import { Line } from 'react-chartjs-2'
import ChartWrapper from '@/ui/fragments/ChartWrapper'

const rawData = [
	{
		date: '2024-08-05T00:00:00.000Z',
		weightUnit: 'g',
		price: 523.3585,
		currency: 'dkk',
	},
	{
		date: '2024-08-04T00:00:00.000Z',
		weightUnit: 'g',
		price: 536.8916,
		currency: 'dkk',
	},
	{
		date: '2024-08-03T00:00:00.000Z',
		weightUnit: 'g',
		price: 536.9084,
		currency: 'dkk',
	},
	{
		date: '2024-08-02T00:00:00.000Z',
		weightUnit: 'g',
		price: 536.9084,
		currency: 'dkk',
	},
	{
		date: '2024-08-01T00:00:00.000Z',
		weightUnit: 'g',
		price: 543.726,
		currency: 'dkk',
	},
	{
		date: '2024-07-31T00:00:00.000Z',
		weightUnit: 'g',
		price: 542.5126,
		currency: 'dkk',
	},
	{
		date: '2024-07-30T00:00:00.000Z',
		weightUnit: 'g',
		price: 534.399,
		currency: 'dkk',
	},
	{
		date: '2024-07-29T00:00:00.000Z',
		weightUnit: 'g',
		price: 528.4947,
		currency: 'dkk',
	},
	{
		date: '2024-07-28T00:00:00.000Z',
		weightUnit: 'g',
		price: 529.4185,
		currency: 'dkk',
	},
	{
		date: '2024-07-27T00:00:00.000Z',
		weightUnit: 'g',
		price: 527.5444,
		currency: 'dkk',
	},
	{
		date: '2024-07-26T00:00:00.000Z',
		weightUnit: 'g',
		price: 527.5444,
		currency: 'dkk',
	},
	{
		date: '2024-07-25T00:00:00.000Z',
		weightUnit: 'g',
		price: 522.7763,
		currency: 'dkk',
	},
	{
		date: '2024-07-24T00:00:00.000Z',
		weightUnit: 'g',
		price: 530.4416,
		currency: 'dkk',
	},
	{
		date: '2024-07-23T00:00:00.000Z',
		weightUnit: 'g',
		price: 532.586,
		currency: 'dkk',
	},
	{
		date: '2024-07-22T00:00:00.000Z',
		weightUnit: 'g',
		price: 527.6166,
		currency: 'dkk',
	},
	{
		date: '2024-07-21T00:00:00.000Z',
		weightUnit: 'g',
		price: 530.5829,
		currency: 'dkk',
	},
	{
		date: '2024-07-20T00:00:00.000Z',
		weightUnit: 'g',
		price: 529.184,
		currency: 'dkk',
	},
	{
		date: '2024-07-19T00:00:00.000Z',
		weightUnit: 'g',
		price: 529.184,
		currency: 'dkk',
	},
	{
		date: '2024-07-18T00:00:00.000Z',
		weightUnit: 'g',
		price: 538.1249,
		currency: 'dkk',
	},
	{
		date: '2024-07-17T00:00:00.000Z',
		weightUnit: 'g',
		price: 539.0985,
		currency: 'dkk',
	},
	{
		date: '2024-07-16T00:00:00.000Z',
		weightUnit: 'g',
		price: 543.0904,
		currency: 'dkk',
	},
	{
		date: '2024-07-15T00:00:00.000Z',
		weightUnit: 'g',
		price: 533.0981,
		currency: 'dkk',
	},
]

export default async function Product({ product }: { product: any }) {
	const query = groq`
			{
				"collaborators": *[_type == 'collaborators' && title == 'product collaborators'][0],
				"faq": *[_type == 'faq' && title == 'product-faq'][0]
			}
			`
	const fetched = await fetchSanity<{
		imageAsset: any
		collaborators: Sanity.Collaborators
		faq: Sanity.Faq
	}>(query, {})
	const collaborators = fetched.collaborators
	const faq = fetched.faq
	const image = { url: 'https://placehold.co/600x400' }
	// const crumbs = await fetchSanity<Sanity.Page[]>(
	// 	groq`*[_type == 'page' && metadata.slug.current in ['index', 'blog']]{
	// 		title,
	// 		metadata
	// 	}`,
	// )

	// assuming that competitors is the only object-values in the product object
	const competitors = product.bar_listing.filter(
		(item: any) => item.product_page_link,
	)

	const data = {
		labels: rawData.map((item: any) => item.date),
		datasets: [
			{
				label: 'Price',
				data: rawData.map((item: any) => item.price),
				fill: false,
				backgroundColor: 'rgb(255, 99, 132)',
				borderColor: 'rgba(255, 99, 132, 0.2)',
			},
		],
	}

	const options = {
		responsive: true,
		plugins: {
			legend: {
				position: 'top' as const,
			},
			title: {
				display: true,
				text: 'Chart.js Line Chart',
			},
		},
	}

	return (
		<>
			{/* <section className="section space-y-8 p-0 md:p-4">
				<ChartWrapper options={options} data={data} />
			</section> */}
			<section className="section space-y-8 p-0 md:p-4">
				<div className="flex flex-col md:flex-row">
					<div className="w-full">
						{image?.url ? (
							<img
								src={image.url}
								alt={product.title}
								className="m-auto max-h-[400px]"
							/>
						) : (
							<div className="mr-4 self-center">no image</div>
						)}
					</div>
					<div className="flex w-full flex-col space-y-4 p-4 md:p-8">
						<h2 className="text-2xl">{product.title}</h2>
						<div className="text-sm">
							<span className="font-bold">HARDCODED </span> 1g gold bars are
							among the smallest bars. The premium over the pure gold price is
							slightly higher, but a 1 gram gold bar can still be interesting
							for small investors or as a gift bar . They are available to buy,
							for example: B. from manufacturers such as Heraeus , Umicore ,
							Valcambi or Pamp. Kinebars (Kinebar), have a hologram (Kinegram)
							as an additional security feature. Under "Packages" there are
							GoldCards with several 1 g bars in e.g. B. in a round blister or
							credit card format e.g
						</div>
						<div className="mt-8 space-y-2 rounded-lg p-4 shadow-custom-light">
							<div className="flex justify-between">
								<div>Fineness</div>
								<div className="text-right">999.9</div>
							</div>
							<div className="flex justify-between">
								<div>VAT</div>
								<div className="text-right">0%</div>
							</div>
							<div className="flex justify-between">
								<div>Material</div>
								<div className="text-right">Gold</div>
							</div>
						</div>
					</div>
				</div>

				<div>
					<h2 className="p-6 text-center text-2xl md:text-left">
						Price Comparison
					</h2>

					<div className="product-table space-y-8 md:space-y-0">
						{competitors.map((item: any, index: any) => (
							<div
								key={item.product_page_link || index}
								className="product-row mx-4 flex flex-col items-start justify-between p-4 shadow-custom-light odd:rounded-lg md:w-full md:flex-row md:items-center md:shadow-none md:odd:bg-gray-100"
							>
								{image?.url ? (
									<img
										src={image.url}
										alt={product.title}
										style={{ width: '100px' }}
										className="mr-4 self-center"
									/>
								) : (
									<div className="mr-4 self-center">no image</div>
								)}

								<div className="mt-4 flex w-full flex-col md:mr-4 md:mt-0 md:w-auto">
									<div className="text-center font-bold md:text-left">
										{product.title}
									</div>
									<div className="flex flex-row md:flex-col">
										<div className="">{product.weight} g</div>
										<div className="w-full">
											{product.manufacturer || 'manufacturer fejl'}
										</div>
										<div className="">certificate???</div>
									</div>
								</div>
								<div className="w-full rounded-lg md:mr-4 md:mt-0 md:w-auto md:p-4">
									<div className="flex justify-between p-4 odd:rounded-lg odd:bg-gray-100 md:rounded-none md:!bg-transparent md:p-0">
										<div>Pr. gram:</div>
										<div className="text-right">
											<LocaleNumber
												amount={
													Number(item.ask_price || 0) /
													Number(product.weight || 0)
												}
												style="currency"
											/>
										</div>
									</div>
									<div className="flex justify-between p-4 odd:rounded-lg odd:bg-gray-100 md:rounded-none md:!bg-transparent md:p-0">
										<div>Spot price:</div>
										<div className="text-right text-green-600">+5.86%</div>
									</div>
									<div className="flex justify-between p-4 odd:rounded-lg odd:bg-gray-100 md:rounded-none md:!bg-transparent md:p-0">
										<div>Shipment:</div>
										<div className="text-right">
											<span className="text-xs">from </span>
											<LocaleNumber amount={49} style="currency" />
										</div>
									</div>
								</div>
								<div className="mt-4 hidden md:mr-4 md:mt-0 md:block md:w-auto">
									<div style={{ fontWeight: 'bold' }}>Payment Methods:</div>
									<div>Payment methods</div>
								</div>
								<div className="mt-4 flex w-full flex-row self-center text-center md:mt-0 md:w-auto md:flex-col md:text-right">
									<div className="w-full text-left">
										<div className="text-lg font-semibold">
											<LocaleNumber
												amount={Number(item.ask_price || 0)}
												style="currency"
											/>
										</div>
										<div className="text-xs text-gray-400">
											<LocaleNumber
												amount={Number(item.ask_price || 0)}
												style="currency"
											/>
										</div>
									</div>
									<a
										className="action mt-0 w-full rounded-2xl bg-gold text-ink md:mt-2"
										href={item.product_page_link || ''}
										target="_blank"
									>
										Gå til forhandler
									</a>
								</div>
							</div>
						))}
					</div>
				</div>

				{/* <Breadcrumbs
				crumbs={
					crumbs?.map((crumb) => ({
						type: 'internal',
						internal: crumb,
					})) as Omit<Sanity.Link[], '_type' | 'label'>
				}
				currentPage={post}
			/> */}
			</section>

			{faq && <FAQ faq={faq} />}

			{collaborators && (
				<section className="section mt-8 space-y-8 p-0 py-8 md:p-4">
					<div className="flex w-full flex-col px-2 md:pl-8">
						<div className="text-center text-2xl">Our Collaborators</div>
						<div className="collab-carousel py-4">
							{collaborators.collabs.map(
								(collaborator: Sanity.Collaborator) => (
									<div
										key={collaborator._key}
										className="flex flex-col rounded-md bg-canvas p-4"
									>
										<div className="p-4 shadow-custom-lighter-narrow">
											<Img image={collaborator.image} className="m-auto" />
										</div>
									</div>
								),
							)}
						</div>
					</div>
				</section>
			)}
		</>
	)
}
