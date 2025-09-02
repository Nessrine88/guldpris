'use client'

import * as React from 'react'
import useEmblaCarousel, {
	type UseEmblaCarouselType,
} from 'embla-carousel-react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from './button'

type CarouselApi = UseEmblaCarouselType[1]
type UseCarouselParameters = Parameters<typeof useEmblaCarousel>
type CarouselOptions = UseCarouselParameters[0]
type CarouselPlugin = UseCarouselParameters[1]

type CarouselProps = {
	opts?: CarouselOptions
	plugins?: CarouselPlugin
	orientation?: 'horizontal' | 'vertical'
	setApi?: (api: CarouselApi) => void
	hideDots?: boolean
}

type CarouselContextProps = {
	carouselRef: ReturnType<typeof useEmblaCarousel>[0]
	api: ReturnType<typeof useEmblaCarousel>[1]
	scrollPrev: () => void
	scrollNext: () => void
	canScrollPrev: boolean
	canScrollNext: boolean
} & CarouselProps

const CarouselContext = React.createContext<CarouselContextProps | null>(null)

function useCarousel() {
	const context = React.useContext(CarouselContext)
	if (!context) {
		throw new Error('useCarousel must be used within a <Carousel />')
	}
	return context
}

/* 
  Moved CarouselContent definition above Carousel to ensure it's defined before use
*/
const CarouselContent = React.forwardRef<
	HTMLDivElement,
	React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
	const { carouselRef, orientation } = useCarousel()
	return (
		<div ref={carouselRef} className="overflow-hidden">
			<div
				ref={ref}
				className={cn(
					'flex',
					orientation === 'horizontal' ? '-ml-4' : '-mt-4 flex-col',
					className,
				)}
				{...props}
			/>
		</div>
	)
})
CarouselContent.displayName = 'CarouselContent'

const Carousel = React.forwardRef<
	HTMLDivElement,
	React.HTMLAttributes<HTMLDivElement> & CarouselProps
>(
	(
		{
			orientation = 'horizontal',
			opts,
			setApi,
			plugins,
			className,
			children,
			hideDots,
			...props
		},
		ref,
	) => {
		// Initialize Embla with looping enabled
		const [carouselRef, api] = useEmblaCarousel(
			{
				...opts,
				loop: true, // Enable infinite looping
				axis: orientation === 'horizontal' ? 'x' : 'y',
				slidesToScroll: 1,
			},
			plugins,
		)

		const [canScrollPrev, setCanScrollPrev] = React.useState(false)
		const [canScrollNext, setCanScrollNext] = React.useState(false)
		const [selectedIndex, setSelectedIndex] = React.useState(0)
		const [slideCount, setSlideCount] = React.useState(0)

		// Count the original slides
		React.useEffect(() => {
			let count = 0
			React.Children.forEach(children, (child) => {
				if (
					React.isValidElement(child) &&
					typeof child.type !== 'string' &&
					child.type === CarouselContent
				) {
					const items = React.Children.toArray(child.props.children)
					count += items.length
				}
			})
			setSlideCount(count)
		}, [children])

		const onSelect = React.useCallback(() => {
			if (!api || slideCount === 0) return
			setCanScrollPrev(api.canScrollPrev())
			setCanScrollNext(api.canScrollNext())

			const internalIndex = api.selectedScrollSnap()
			// Adjusted modulo operation to handle negative indices correctly
			const actualIndex =
				((internalIndex % slideCount) + slideCount) % slideCount
			setSelectedIndex(actualIndex)
		}, [api, slideCount])

		// Initial setup and event listeners
		React.useEffect(() => {
			if (!api) return
			onSelect()
			api.on('select', onSelect)
			api.on('reInit', onSelect)
			return () => {
				api.off('select', onSelect)
				api.off('reInit', onSelect)
			}
		}, [api, onSelect])

		// Optional: Expose API to parent
		React.useEffect(() => {
			if (api && setApi) {
				setApi(api)
			}
		}, [api, setApi])

		return (
			<CarouselContext.Provider
				value={{
					carouselRef,
					api,
					opts,
					orientation,
					scrollPrev: () => api?.scrollPrev(),
					scrollNext: () => api?.scrollNext(),
					canScrollPrev,
					canScrollNext,
				}}
			>
				<div
					ref={ref}
					className={cn('relative', className)}
					role="region"
					aria-roledescription="carousel"
					{...props}
				>
					{children}
					{!hideDots && (
						<CarouselDots
							count={slideCount}
							selectedIndex={selectedIndex}
							hideDots={hideDots}
						/>
					)}
				</div>
			</CarouselContext.Provider>
		)
	},
)
Carousel.displayName = 'Carousel'

const CarouselItem = React.forwardRef<
	HTMLDivElement,
	React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
	const { orientation } = useCarousel()
	return (
		<div
			ref={ref}
			role="group"
			aria-roledescription="slide"
			className={cn(
				'embla__slide flex-[0_0_100%]', // Ensures each slide takes up full width
				orientation === 'horizontal' ? 'pl-4' : 'pt-4',
				className,
			)}
			{...props}
		/>
	)
})
CarouselItem.displayName = 'CarouselItem'

const CarouselPrevious = React.forwardRef<
	HTMLButtonElement,
	React.ComponentProps<typeof Button>
>(({ className, variant = 'outline', size = 'icon', ...props }, ref) => {
	const { scrollPrev } = useCarousel()
	return (
		<Button
			ref={ref}
			variant={variant}
			size={size}
			className={cn(
				'absolute -left-12 top-1/2 h-8 w-8 -translate-y-1/2 rounded-full',
				className,
			)}
			onClick={scrollPrev}
			{...props}
		>
			<ArrowLeft className="h-4 w-4" />
			<span className="sr-only">Previous slide</span>
		</Button>
	)
})
CarouselPrevious.displayName = 'CarouselPrevious'

const CarouselNext = React.forwardRef<
	HTMLButtonElement,
	React.ComponentProps<typeof Button>
>(({ className, variant = 'outline', size = 'icon', ...props }, ref) => {
	const { scrollNext } = useCarousel()
	return (
		<Button
			ref={ref}
			variant={variant}
			size={size}
			className={cn(
				'absolute -right-12 top-1/2 h-8 w-8 -translate-y-1/2 rounded-full',
				className,
			)}
			onClick={scrollNext}
			{...props}
		>
			<ArrowRight className="h-4 w-4" />
			<span className="sr-only">Next slide</span>
		</Button>
	)
})
CarouselNext.displayName = 'CarouselNext'

const CarouselDots = ({
	count,
	selectedIndex,
	hideDots,
}: {
	count: number
	selectedIndex: number
	hideDots?: boolean
}) => {
	const { api } = useCarousel()

	if (hideDots || count === 0) {
		return null
	}

	return (
		<div className="absolute bottom-[-30px] left-1/2 mt-20 flex -translate-x-1/2 transform gap-2">
			{Array.from({ length: count }).map((_, index) => (
				<button
					key={index}
					onClick={() => api && api.scrollTo(index)}
					className={cn(
						'h-3 w-3 rounded-full transition-all duration-300 ease-in-out focus:outline-none',
						selectedIndex === index
							? 'scale-110 bg-[#EAC463]'
							: 'cursor-pointer bg-gray-400 hover:bg-gray-500',
					)}
					aria-label={`Go to slide ${index + 1}`}
				/>
			))}
		</div>
	)
}

export {
	type CarouselApi,
	Carousel,
	CarouselContent,
	CarouselItem,
	CarouselPrevious,
	CarouselNext,
	CarouselDots,
}
