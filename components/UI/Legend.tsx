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

export default function Legend() {
  const categories = Object.entries(CATEGORY_COLORS)

  return (
    <div className="absolute bottom-8 left-4 z-20 glass rounded-xl p-4">
      <p className="text-xs font-semibold text-text-secondary uppercase tracking-wider mb-3">
        Categories
      </p>
      <div className="grid grid-cols-2 gap-x-6 gap-y-2">
        {categories.map(([cat, color]) => (
          <div key={cat} className="flex items-center gap-2">
            <span
              className="w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: color }}
            />
            <span className="text-xs text-text-primary capitalize">{cat}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
