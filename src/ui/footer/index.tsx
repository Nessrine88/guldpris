import { getSite } from '@/lib/sanity/queries'
import Navigation from './Navigation'
import Social from '@/ui/Social'
import { PortableText } from '@portabletext/react'
import Link from 'next/link'

export default async function Footer() {
	const { title, copyright } = await getSite()

	return (
		<footer className="bg-ink text-canvas">
			<div className="section border-b border-canvas/20">
				<div className="mx-auto max-w-screen-xl space-y-8">
					<div className="flex flex-col justify-between gap-x-12 gap-y-8 md:flex-row">
						<div className="flex flex-col gap-3 max-sm:mx-auto max-sm:items-center">
							<Link className="h2 md:h2" href="/">
								{title}
							</Link>

							{/* TODO: TRANSLATE */}
							<p>Follow us</p>
							<Social />

							<p>Newsletter</p>
						</div>

						<Navigation />
					</div>
				</div>
			</div>

			<div className="section pt-5 text-center text-[10px] text-canvas/50">
				<div className="flex flex-wrap justify-center gap-x-6 gap-y-2 p-4">
					&copy; {new Date().getFullYear()}{' '}
					{copyright ? <PortableText value={copyright} /> : title}
					<Link href="/privacy-policy">Privacy Policy</Link>
					<Link href="/terms-of-service">Terms of Service</Link>
					<Link href="/cookies-settings">Cookies Settings</Link>
				</div>
				<div className="">
					The concept, design and structure as well as all graphics, images and
					texts on this website are protected by copyright. Abuse will be warned
					without warning. All prices displayed are in euros including VAT (with
					the exception of investment gold), plus shipping costs, if applicable.
					Availability, collection prices, gold purchases and further
					information about individual items can be requested directly from the
					respective dealer. All statements without guarantee.
				</div>
			</div>
		</footer>
	)
}
