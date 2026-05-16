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

export default function Legend() {
  const categories = Object.entries(CATEGORY_COLORS)

  return (
    <div className="absolute bottom-8 left-6 z-30">
      <div className="glass rounded-2xl p-5 shadow-2xl ring-2 ring-white/10 min-w-[200px]">
        <p className="text-sm font-bold mb-4 uppercase tracking-widest" style={{ color: 'var(--text-primary)' }}>
          Categories
        </p>
        <div className="grid grid-cols-2 gap-x-6 gap-y-3">
          {categories.map(([cat, color]) => (
            <div key={cat} className="flex items-center gap-3">
              <span
                className="w-3 h-3 rounded-full ring-2 ring-white/30 shadow-lg"
                style={{ backgroundColor: color }}
              />
              <span className="text-sm font-semibold capitalize" style={{ color: 'var(--text-primary)' }}>
                {cat}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
