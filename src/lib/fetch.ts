import groq from 'groq'
import client from './sanity/client'

export async function getCollaborators() {
	const query = groq`*[_type == 'collaborators']`
	const data = await client.fetch(query)
	// console.log("collabs",data[0].collabs)
	return data[0].collabs || []
}

export async function getGoldPortal() {
	try {
		const query = groq`*[_type == "page" && title == "buy-gold"]`
		const data = await client.fetch(query)

		// Check if the necessary modules and subModules exist before trying to access them
		if (data && Array.isArray(data) && data.length > 0) {
			const modules = data[0]?.modules

			if (modules && Array.isArray(modules) && modules.length > 0) {
				const subModules = modules[0]?.modules?.[0]?.subModules

				// If subModules exist, return them, otherwise return an empty array
				return subModules || []
			}
		}

		// Fallback: return empty array if the data is malformed
		console.error('Gold portal data is malformed or empty.')
		return []
	} catch (error) {
		console.error('Failed to fetch gold portal data:', error)
		return []
	}
}
