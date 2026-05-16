import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Camera, CameraFilters } from '@/lib/types/camera'

interface AppState {
  selectedCamera: Camera | null
  setSelectedCamera: (cam: Camera | null) => void
  filters: CameraFilters
  setFilters: (partial: Partial<CameraFilters>) => void
  recentSearches: string[]
  addRecentSearch: (query: string) => void
  viewState: 'globe' | 'explore'
  setViewState: (state: 'globe' | 'explore') => void
}

export const useStore = create<AppState>()(
  persist(
    (set, get) => ({
      selectedCamera: null,
      setSelectedCamera: (cam) => set({ selectedCamera: cam }),
      filters: { categories: [], searchQuery: '' },
      setFilters: (partial) => set((s) => ({
        filters: { ...s.filters, ...partial },
      })),
      recentSearches: [],
      addRecentSearch: (query) => set((s) => ({
        recentSearches: [query, ...s.recentSearches.filter((r) => r !== query)].slice(0, 10),
      })),
      viewState: 'globe',
      setViewState: (state) => set({ viewState: state }),
    }),
    {
      name: 'worldcam-store',
      partialize: (state) => ({
        recentSearches: state.recentSearches,
        filters: state.filters,
      }),
    }
  )
)
