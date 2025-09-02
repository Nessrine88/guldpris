import { useState, useEffect } from 'react'
import { getCollaborators } from '../fetch'

const useCollaborators = () => {
	const [collaborators, setCollaborators] = useState({})

	useEffect(() => {
		const fetchData = async () => {
			try {
				const data = await getCollaborators()
				setCollaborators({ collabs: data })
			} catch (error) {
				console.error('Failed to fetch collaborators:', error)
			}
		}

		fetchData()
	}, [])

	return collaborators
}

export default useCollaborators
