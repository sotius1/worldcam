'use client'
import { useState, useEffect, useCallback } from 'react'
import { useStore } from '@/lib/store'
import { searchCameras, createFuseIndex } from '@/lib/fuse/setup'
import type { Camera } from '@/lib/types/camera'

interface SearchBarProps {
  cameras: Camera[]
}

export default function SearchBar({ cameras }: SearchBarProps) {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<Camera[]>([])
  const [showDropdown, setShowDropdown] = useState(false)
  const [fuse, setFuse] = useState<ReturnType<typeof createFuseIndex> | null>(null)

  const { setSelectedCamera, addRecentSearch, filters } = useStore()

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
    <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 w-full max-w-md px-4">
      <div className="relative">
        <div className="glass rounded-full px-4 py-3.5 flex items-center gap-3 shadow-2xl ring-1 ring-white/5">
          <svg
            className="w-5 h-5 text-text-tertiary flex-shrink-0"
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
            className="bg-transparent w-full text-text-primary placeholder-text-tertiary outline-none text-sm"
          />
          {query && (
            <button
              onClick={() => {
                setQuery('')
                setResults([])
                setShowDropdown(false)
              }}
              className="text-text-tertiary hover:text-text-primary"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}
          <kbd className="hidden sm:inline-block px-2 py-0.5 text-xs text-text-tertiary bg-surface-hover rounded border border-border">
            /
          </kbd>
        </div>

        {/* Autocomplete dropdown */}
        {showDropdown && results.length > 0 && (
          <div className="absolute top-full left-0 right-0 mt-2 glass rounded-xl overflow-hidden shadow-xl animate-fade-in">
            {results.map((cam) => (
              <button
                key={cam.id}
                onClick={() => handleSelect(cam)}
                className="w-full px-4 py-3 flex items-center gap-3 hover:bg-surface-hover text-left transition-colors"
              >
                <div className="w-12 h-9 rounded bg-surface overflow-hidden flex-shrink-0">
                  {cam.thumbnailUrl ? (
                    <img src={cam.thumbnailUrl} alt={cam.name} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-text-tertiary text-xs">
                      {cam.category[0].toUpperCase()}
                    </div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-text-primary truncate">{cam.name}</p>
                  <p className="text-xs text-text-secondary truncate">
                    {cam.city}, {cam.country}
                  </p>
                </div>
                <span className="text-xs text-text-tertiary capitalize">{cam.category}</span>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
