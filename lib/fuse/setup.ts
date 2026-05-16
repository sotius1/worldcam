import Fuse from 'fuse.js'
import type { Camera } from '@/lib/types/camera'

const FUSE_OPTIONS = {
  keys: ['name', 'city', 'country', 'tags'],
  threshold: 0.3,
  includeScore: true,
  minMatchCharLength: 2,
}

export function createFuseIndex(cameras: Camera[]): Fuse<Camera> {
  return new Fuse(cameras, FUSE_OPTIONS)
}

export function searchCameras(fuse: Fuse<Camera>, query: string): Camera[] {
  if (!query.trim()) return []
  const results = fuse.search(query)
  return results.map(r => r.item)
}
