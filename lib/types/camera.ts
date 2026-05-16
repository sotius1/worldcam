export interface Camera {
  id: string
  name: string
  lat: number
  lng: number
  country: string
  city: string
  category: 'cityscape' | 'beach' | 'traffic' | 'nature' | 'landmark' | 'weather' | 'ski' | 'harbor' | 'highway'
  streamUrl: string
  snapshotUrl?: string | null
  thumbnailUrl?: string | null
  source: string
  sourceUrl?: string | null
  isActive: boolean
  viewCount: number
  lastChecked?: string | null
  tags: string[]
  timezone?: string | null
  createdAt?: string
  updatedAt?: string
}

export interface CameraFilters {
  categories: string[]
  searchQuery: string
}

export type ViewState = 'globe' | 'explore'
