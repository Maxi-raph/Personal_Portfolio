export type StrapiImageFormat = {
  url: string
  width: number
  height: number
}

export type StrapiImage = {
  id: number
  documentId: string
  url: string
  formats?: {
    thumbnail?: StrapiImageFormat
    small?: StrapiImageFormat
    medium?: StrapiImageFormat
    large?: StrapiImageFormat
  }
}

export type SolutionCard = {
  id: number
  title: string
  description: string
}

export type Project = {
  id: number
  order: number
  documentId: string
  title: string
  slug: string
  description: string
  category: "Web app" | "Landing page" | "Dashboard" | "Experiment"
  featured: boolean
  liveUrl: string | null
  githubUrl: string | null
  role: string | null
  timeline: string | null
  stacks: string 
  challengeTitle: string | null
  challengeDesc: string | null
  solutionTitle: string | null
  solutionDesc: string | null
  solutionCards: SolutionCard[] | null
  resultsTitle: string | null
  resultsDesc: string | null
  thumbnail: StrapiImage | null
  coverImage: StrapiImage[] | null
  gallery: StrapiImage[] | null
  createdAt: string
}