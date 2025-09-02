import type { SanityImageObject } from '@sanity/image-url/lib/types/types'
import type { SanityDocument } from 'next-sanity'

declare global {
	namespace Sanity {
		// documents

		type Site = SanityDocument<{
			title: string
			logo: Logo
			announcements?: Announcement[]
			ctas?: CTA[]
			copyright?: any
			headerMenu?: Navigation
			footerMenu?: Navigation
			social?: Navigation
			ogimage?: string
		}>

		type PageBase = SanityDocument<{
			title?: string
			metadata: Metadata
		}>

		type Page = PageBase & {
			readonly _type: 'page'
			modules?: Module[]
		}

		type Navigation = SanityDocument<{
			title: string
			// items?: (Link | LinkList)[]
			items?: Link[]
		}>

		type Announcement = SanityDocument<{
			content: any
			cta?: Link
			start?: string
			end?: string
		}>

		type BlogPost = PageBase & {
			readonly _type: 'blog.post'
			body: any
			readTime: number
			headings?: { style: string; text: string }[]
			categories: BlogCategory[]
			publishDate: string
		}

		type BlogCategory = SanityDocument<{
			title: string
		}>

		// miscellaneous

		type Logo = SanityDocument<{
			name: string
			image: {
				default?: Image
				light?: Image
				dark?: Image
			}
		}>

		type Pricing = SanityDocument<{
			title: string
			highlight?: string
			price: {
				base: number
				strikethrough?: number
				suffix?: string
			}
			ctas?: CTA[]
			content?: any
		}>

		type Testimonial = SanityDocument<{
			content: any
			author?: {
				name: string
				title?: string
				image?: Image
			}
		}>

		// objects

		type CTA = {
			link?: Link
			style?: string
		}

		type Image = SanityImageObject &
			Partial<{
				alt: string
				loading: 'lazy' | 'eager'
			}>

		type Link = {
			_key?: string
			_type?: T
			readonly _type: 'link'
			label: { [key: string]: string }
			type: 'internal' | 'external'
			internal?: Page | BlogPost
			external?: string
			params?: string
			icon?: string
		}

		type LinkList = {
			readonly _type: 'link.list'
			link: Link
			links?: Link[]
		}

		type Metadata = {
			title: string
			description: string
			slug: { current: string }
			image?: Image
			ogimage?: string
			noIndex: boolean
		}

		type Module<T = any> = {
			_type: T
			_key: string
		} & T

		type Highlight = SanityDocument<{
			_key: string
			_type: T
			icon: string
			title: { [key: string]: string }
			content: { [key: string]: any }
		}>

		type HeroHighlight = SanityDocument<{
			title: { [key: string]: string }
			content: { [key: string]: any }
			image?: Image
			highlights?: Highlight[]
		}>

		type Product = SanityDocument<{
			_type: T
			_key: string
			id: string
			title: { [key: string]: string }
			link: Link
			image: Image
		}>

		type FeaturedProducts = SanityDocument<{
			title: { [key: string]: string }
			content: { [key: string]: any }
			bars?: Product[]
			coins?: Product[]
		}>

		type Collaborator = SanityDocument<{
			_key: string
			title: string
			image: Image
		}>

		type Collaborators = SanityDocument<{
			title: string
			collabs: Collaborator[]
		}>

		type FaqEntry = SanityDocument<{
			question: { [key: string]: string }
			answer: { [key: string]: any }
			_key: string
		}>

		type Faq = SanityDocument<{
			title: string
			items: FaqEntry[]
		}>
	}
}

export {}
