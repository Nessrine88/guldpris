// components/CollaboratorsSection.tsx (Client Component)
'use client'
import React from 'react'
import Collaborators from './components/Collaborators'
import useCollaborators from '@/lib/useCollaborators'

const CollaboratorsSection = () => {
	const collaborators = useCollaborators()
	return <Collaborators collaborators={collaborators} />
}

export default CollaboratorsSection
