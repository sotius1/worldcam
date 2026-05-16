'use client'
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

const CATEGORIES = Object.keys(CATEGORY_COLORS)

export default function FilterChips() {
  const { filters, setFilters } = useStore()

  const toggleCategory = (cat: string) => {
    const newCats = filters.categories.includes(cat)
      ? filters.categories.filter((c) => c !== cat)
      : [...filters.categories, cat]
    setFilters({ categories: newCats })
  }

  return (
    <div className="absolute top-4 right-4 z-20">
      <div className="glass rounded-full px-3 py-2.5 flex gap-2 overflow-x-auto max-w-[calc(100vw-2rem)] shadow-xl ring-1 ring-white/5">
        <button
          onClick={() => setFilters({ categories: [] })}
          className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${
            filters.categories.length === 0
              ? 'bg-accent text-white'
              : 'bg-transparent border border-border text-text-secondary hover:border-accent'
          }`}
        >
          All
        </button>
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => toggleCategory(cat)}
            className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap transition-colors capitalize ${
              filters.categories.includes(cat)
                ? 'text-white'
                : 'bg-transparent border border-border text-text-secondary hover:border-accent'
            }`}
            style={
              filters.categories.includes(cat)
                ? { backgroundColor: CATEGORY_COLORS[cat] }
                : undefined
            }
          >
            {cat}
          </button>
        ))}
      </div>
    </div>
  )
}

import { useStore } from '@/lib/store'
