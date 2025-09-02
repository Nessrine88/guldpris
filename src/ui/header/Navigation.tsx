import { getSite } from '@/lib/sanity/queries'
import CTA from '@/ui/CTA'
import LinkList from './LinkList'

export default async function Menu() {
	const { headerMenu } = await getSite()

	return (
		// <nav className="max-md:anim-fade-to-r flex gap-y-2 [grid-area:nav] max-md:my-4 max-md:flex-col max-md:header-closed:hidden">
		<nav className="flex w-full justify-around md:justify-normal md:gap-x-4">
			{headerMenu?.items?.map((item, key) => {
				switch (item._type) {
					case 'link':
						return (
							<CTA
								className="hover:link text-center md:px-3"
								link={item}
								key={key}
							/>
						)

					// case 'link.list':
					// 	return <LinkList {...item} key={key} />

					default:
						return null
				}
			})}
		</nav>
	)
}
