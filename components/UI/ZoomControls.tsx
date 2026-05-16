'use client'
import { useRef } from 'react'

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

export default function ZoomControls() {
  const globeRef = useRef<any>(null)

  const zoomIn = () => {
    globeRef.current?.pointOfView({ altitude: 0.5 }, 500)
  }

  const zoomOut = () => {
    globeRef.current?.pointOfView({ altitude: 3 }, 500)
  }

  return (
    <div className="absolute bottom-8 right-4 z-20 flex flex-col gap-2">
      <button
        onClick={zoomIn}
        className="glass w-10 h-10 rounded-lg flex items-center justify-center text-text-primary hover:bg-surface-hover transition-colors"
        aria-label="Zoom in"
      >
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
        </svg>
      </button>
      <button
        onClick={zoomOut}
        className="glass w-10 h-10 rounded-lg flex items-center justify-center text-text-primary hover:bg-surface-hover transition-colors"
        aria-label="Zoom out"
      >
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
        </svg>
      </button>
    </div>
  )
}

