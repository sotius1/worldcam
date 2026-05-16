'use client'
import type { Camera } from '@/lib/types/camera'
import { useStore } from '@/lib/store'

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
    <div className="absolute top-6 right-6 z-30">
      <div className="glass rounded-2xl px-4 py-3 flex gap-2.5 overflow-x-auto max-w-[calc(100vw-5rem)] shadow-2xl ring-2 ring-white/10">
        <button
          onClick={() => setFilters({ categories: [] })}
          className={`px-4 py-2 rounded-xl text-sm font-bold whitespace-nowrap transition-all ${
            filters.categories.length === 0
              ? 'ring-2 ring-white/30'
              : 'hover:ring-2 hover:ring-white/20'
          }`}
          style={{
            color: 'var(--text-primary)',
            backgroundColor: filters.categories.length === 0 ? 'var(--accent)' : 'var(--surface)'
          }}
        >
          All
        </button>
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => toggleCategory(cat)}
            className={`px-4 py-2 rounded-xl text-sm font-bold whitespace-nowrap transition-all capitalize ${
              filters.categories.includes(cat)
                ? 'ring-2 ring-white/40 shadow-lg'
                : 'hover:ring-2 hover:ring-white/20'
            }`}
            style={{
              color: filters.categories.includes(cat) ? '#ffffff' : 'var(--text-secondary)',
              backgroundColor: filters.categories.includes(cat)
                ? CATEGORY_COLORS[cat]
                : 'var(--surface)'
            }}
          >
            {cat}
          </button>
        ))}
      </div>
    </div>
  )
}
