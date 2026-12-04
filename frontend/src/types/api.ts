export interface Project {
  _id: string
  title: string
  slug: string
  description: string
  techStack: string[]
  repoUrl: string
  liveUrl: string
  imageUrl: string
  featured: boolean
  order: number
  createdAt: string
  updatedAt: string
}

export interface Profile {
  name: string
  headline: string
  bio: string
  photoUrl: string
  location: string
  createdAt: string
  updatedAt: string
}

export type SkillLevel = 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert'

export interface Skill {
  _id: string
  name: string
  category: string
  level?: SkillLevel
  order: number
}

export interface Experience {
  _id: string
  role: string
  company: string
  startDate: string
  endDate: string | null
  description: string
  order: number
}

export interface Message {
  _id: string
  name: string
  email: string
  message: string
  read: boolean
  createdAt: string
  updatedAt: string
}

export interface ApiSuccess<T> {
  success: true
  data: T
}

export interface ApiError {
  success: false
  message: string
}
