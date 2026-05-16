'use client'
import { useState, useEffect, useCallback } from 'react'
import { useStore } from '@/lib/store'
import { searchCameras, createFuseIndex } from '@/lib/fuse/setup'
import type { Camera } from '@/lib/types/camera'

const CATEGORY_COLORS: Record<string, string> = {
  cityscape: '#3b82f6',
  beach: '#10b981',
  traffic: '#f59e0b',
  nature: '#22c55e',
  landmark: '#8b5cf6',
  weather: '#06b6d4',
  ski: '#e0f2fe',
  harbor: '#64748b',
  highway: '#f97316',
}

export default function SearchBar({ cameras }: { cameras: Camera[] }) {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<Camera[]>([])
  const [showDropdown, setShowDropdown] = useState(false)
  const [fuse, setFuse] = useState<ReturnType<typeof createFuseIndex> | null>(null)

  const { setSelectedCamera, addRecentSearch } = useStore()

  useEffect(() => {
    setFuse(createFuseIndex(cameras))
  }, [cameras])

  const handleSearch = useCallback(
    (value: string) => {
      setQuery(value)
      if (fuse && value.trim()) {
        const matches = searchCameras(fuse, value)
        setResults(matches.slice(0, 8))
        setShowDropdown(true)
      } else {
        setResults([])
        setShowDropdown(false)
      }
    },
    [fuse]
  )

  const handleSelect = (cam: Camera) => {
    setSelectedCamera(cam)
    addRecentSearch(cam.name)
    setQuery(cam.name)
    setShowDropdown(false)
  }

  return (
    <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 w-full max-w-lg px-4">
      <div className="relative">
        <div className="glass rounded-2xl px-5 py-4 flex items-center gap-4 shadow-2xl ring-2 ring-white/10">
          <svg
            className="w-6 h-6 flex-shrink-0"
            style={{ color: 'var(--accent)' }}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          <input
            type="text"
            value={query}
            onChange={(e) => handleSearch(e.target.value)}
            onFocus={() => results.length > 0 && setShowDropdown(true)}
            onBlur={() => setTimeout(() => setShowDropdown(false), 200)}
            placeholder="Search cameras by city, country, or landmark..."
            className="bg-transparent w-full text-lg font-medium placeholder-text-tertiary outline-none"
            style={{ color: 'var(--text-primary)' }}
          />
          {query && (
            <button
              onClick={() => {
                setQuery('')
                setResults([])
                setShowDropdown(false)
              }}
              className="flex-shrink-0 p-1.5 rounded-lg hover:bg-white/10 transition-colors"
              style={{ color: 'var(--text-secondary)' }}
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}
          <kbd className="hidden sm:inline-block px-3 py-1.5 text-xs font-bold rounded-lg border-2"
               style={{
                 color: 'var(--text-tertiary)',
                 backgroundColor: 'var(--surface)',
                 borderColor: 'var(--border)'
               }}>
            /
          </kbd>
        </div>

        {showDropdown && results.length > 0 && (
          <div className="absolute top-full left-0 right-0 mt-3 glass rounded-2xl overflow-hidden shadow-2xl ring-2 ring-white/10 max-h-[60vh] overflow-y-auto">
            {results.map((cam) => (
              <button
                key={cam.id}
                onClick={() => handleSelect(cam)}
                className="w-full px-5 py-4 flex items-center gap-4 hover:bg-white/5 text-left transition-colors border-b border-white/5 last:border-0"
              >
                <div className="w-20 h-14 rounded-lg overflow-hidden flex-shrink-0 ring-1 ring-white/10">
                  {cam.thumbnailUrl ? (
                    <img src={cam.thumbnailUrl} alt={cam.name} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-text-tertiary text-sm font-bold"
                         style={{ backgroundColor: 'var(--surface)' }}>
                      {cam.category[0].toUpperCase()}
                    </div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-base font-bold truncate" style={{ color: 'var(--text-primary)' }}>
                    {cam.name}
                  </p>
                  <p className="text-sm truncate" style={{ color: 'var(--text-secondary)' }}>
                    {cam.city}, {cam.country}
                  </p>
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-bold capitalize"
                      style={{
                        color: 'var(--text-primary)',
                        backgroundColor: CATEGORY_COLORS[cam.category] || 'var(--accent)'
                      }}>
                  {cam.category}
                </span>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
