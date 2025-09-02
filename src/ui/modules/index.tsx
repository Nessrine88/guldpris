import AccordionList from './AccordionList'
import BlogRollup from './blog/Rollup'
import Breadcrumbs from './Breadcrumbs'
import Callout from './Callout'
import CreativeModule from './CreativeModule'
import CustomHTML from './CustomHTML'
import FlagList from './FlagList'
import Hero from './Hero'
import HeroSplit from './HeroSplit'
import HeroSaaS from './HeroSaaS'
import LogoList from './LogoList'
import PricingList from './PricingList'
import RichtextModule from './RichtextModule'
import StatList from './StatList'
import StepList from './StepList'
import TestimonialList from './TestimonialList'
import TestimonialFeatured from './TestimonialFeatured'
import Shortcode from './Shortcode'
import HeroHighlights from './HeroHighlights'
import LinkRollup from './LinkRollup'
import FeaturedProducts from './FeaturedProducts'
import CardModule from './Card'
import EssentialsList from '../EssentialsList'
import Grid4 from '../Grid4'
import GuldPrisCalculator from './GuldPrisCalculator'
import HelpfulLinks from '../HelpfulLinks'
import PricesChart from './PricesChart'
import ProductCarousel from '@/ui/modules/ProductCarousel'
import SilverInvestmentGuide from '../SilverInvestmentTable'
import ComparisonTable from '../ComparisonTable'
import ProductsCategory from './ProductsCategory'
import Comparison from '@/app/gold-bars/components/RatingTable'
import ProductView from '@/app/product-page/components/ProductView'
import GoldBarView from '@/app/product-page/components/PriceComparison'
import BusinessCards from '@/app/gold-dealers/components/BusinessCards'
import VideoPlayer from '@/app/gold-dealer/Video'
import HeroSplitBuyGold from '@/app/buy-gold/components/HeroSplitBuyGold'
import SellGoldBars from '@/app/sell-gold/components/SellGoldBars'
import GoldPricesTable from '@/app/sell-scrapgold/components/GoldPricesTable'
import PerformanceTable from '@/app/gold-price/components/PerformanceTable'
import PricePerformance from '@/app/gold-price/components/PricePerformance'
import GoldPrices from '@/app/gold-price/components/GoldPrices'

export default function Modules({
	modules,
	page,
}: {
	modules?: Sanity.Module[]
	page?: Sanity.Page
}) {
	return (
		<>
			{modules?.map((module) => {
				switch (module._type) {
					case 'accordion-list':
						return <AccordionList {...module} key={module._key} />
					case 'blog-rollup':
						return <BlogRollup {...module} key={module._key} />
					case 'breadcrumbs':
						return (
							<Breadcrumbs {...module} currentPage={page} key={module._key} />
						)
					case 'callout':
						return <Callout {...module} key={module._key} />
					case 'creative-module':
						return <CreativeModule {...module} key={module._key} />
					case 'custom-html':
						return <CustomHTML {...module} key={module._key} />
					case 'flag-list':
						return <FlagList {...module} key={module._key} />
					case 'hero':
						return <Hero {...module} key={module._key} />
					case 'hero.split':
						return <HeroSplit {...module} key={module._key} />
					case 'hero.saas':
						return <HeroSaaS {...module} key={module._key} />
					case 'logo-list':
						return <LogoList {...module} key={module._key} />
					case 'pricing-list':
						return <PricingList {...module} key={module._key} />
					case 'richtext-module':
						return <RichtextModule {...module} key={module._key} />
					case 'stat-list':
						return <StatList {...module} key={module._key} />
					case 'step-list':
						return <StepList {...module} key={module._key} />
					case 'testimonial-list':
						return <TestimonialList {...module} key={module._key} />
					case 'testimonial.featured':
						return <TestimonialFeatured {...module} key={module._key} />
					case 'shortcode':
						return <Shortcode {...module} key={module._key} />
					case 'hero.highlights':
						return <HeroHighlights {...module} key={module._key} />
					case 'link.rollup':
						return <LinkRollup {...module} key={module._key} />
					case 'featured-products':
						return <FeaturedProducts {...module} key={module._key} />
						// Add the CardModule 
					case 'card': 
						return <CardModule {...module} key={module._key} />
					case 'essentialsList':
						return <EssentialsList {...module} key={module._key} />
					case 'grid4':
						return <Grid4 {...module} key={module._key} />
					case 'guldPrisCalculator':
						return <GuldPrisCalculator {...module} key={module._key} />
					case 'helpfulLinks':
						return <HelpfulLinks {...module} key={module._key} />
					case 'pricesChart':
						return <PricesChart {...module} key={module._key} />
					case 'productCarousel':
						return <ProductCarousel {...module} key={module._key} />
					case 'silverInvestmentGuide':
						return <SilverInvestmentGuide {...module} key={module._key} />
					case 'comparisonTable':
						return <ComparisonTable {...module} key={module._key} />
					case 'productsCategory':
						return <ProductsCategory {...module} key={module._key} />
					case 'ratingTable':
						return <Comparison {...module} key={module._key} />
					case 'productView':
						return <ProductView {...module} key={module._key} />
					case 'goldTable':
						return <GoldBarView {...module} key={module._key} />
					case 'businessCards':
						return <BusinessCards {...module} key={module._key} />
					case 'heroSplitBuyGold':
						return <HeroSplitBuyGold {...module} key={module._key} />
					case 'sellGoldBars':
						return <SellGoldBars {...module} key={module._key} />
					case 'goldPriceTable':
						return <GoldPricesTable {...module} key={module._key} />
					case 'performanceTable':
						return <PerformanceTable {...module} key={module._key} />
					case 'pricePerformance':
						return <PricePerformance {...module} key={module._key} />
					case 'goldPricesOverview':
						return <GoldPrices {...module} key={module._key} />

					default:
						return <div data-type={module._type} key={module._key} />
				}
			})}
		</>
	)
}
