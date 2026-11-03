import api from '../lib/axios'
import type { Project } from '../types'

export const fetchProjects = async (): Promise<Project[]> => {
  const res = await api.get('/api/projects?populate=*')
  return res.data.data
}

export const fetchProject = async (documentId: string): Promise<Project> => {
  const res = await api.get(`/api/projects/${documentId}`, {
    params: {
      populate: {
        coverImage: true,
        thumbnail: true,
        gallery: true,
        solutionCards: true,
      }
    }
  })
  return res.data.data
}