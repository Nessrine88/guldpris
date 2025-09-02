'use client'
import usePageData from '@/lib/usePageData'
import Collaborators from '@/ui/fragments/Collaborators'
import Modules from '@/ui/modules'
import CollaboratorsSection from '../CollaboratorsSection'

export default function GoldDealersPage() {
	const { page, loading, error } = usePageData('sell-scrapgold')

	if (loading) return <div>Loading...</div>
	if (error) return <div>{error}</div>

	return (
		<div>
			<Modules modules={page?.modules} />
			<CollaboratorsSection />
		</div>
	)
}
