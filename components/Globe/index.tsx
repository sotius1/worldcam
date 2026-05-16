'use client'
import { useEffect, useState, useRef } from 'react'
import ReactGlobe from 'react-globe.gl'
import SearchBar from '@/components/SearchBar'
import FilterChips from '@/components/FilterChips'
import Legend from '@/components/UI/Legend'
import { useStore } from '@/lib/store'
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

export default function Globe() {
  const [cameras, setCameras] = useState<Camera[]>([])
  const [loading, setLoading] = useState(true)
  const { setSelectedCamera, filters } = useStore()
  const globeRef = useRef<any>(null)

  useEffect(() => {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
    if (!supabaseUrl || supabaseUrl.includes('your-project')) {
      console.log('Using mock camera data (Supabase not configured)')
      import('@/lib/mock/cameras').then((mod) => {
        setCameras(mod.MOCK_CAMERAS)
        setLoading(false)
      })
      return
    }

    fetch('/api/cameras?limit=1000')
      .then((r) => r.json())
      .then((data) => {
        setCameras(data.cameras || [])
        setLoading(false)
      })
      .catch((err) => {
        console.error('Failed to fetch cameras:', err)
        setLoading(false)
      })
  }, [])

  const filteredCameras = cameras.filter((cam) => {
    if (!cam.isActive) return false
    if (filters.categories.length > 0 && !filters.categories.includes(cam.category)) return false
    return true
  })

  const handlePinClick = (cam: Camera) => {
    setSelectedCamera(cam)
    globeRef.current?.pointOfView(
      { lat: cam.lat, lng: cam.lng, altitude: 1.5 },
      1000
    )
  }

  if (loading) {
    return (
      <div className="w-full h-screen flex items-center justify-center" style={{ background: 'var(--bg)' }}>
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-accent border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-text-secondary">Loading cameras...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="relative w-full h-screen overflow-hidden" style={{ background: 'var(--bg)' }}>
      <div className="absolute inset-0 z-0">
        <ReactGlobe
          ref={globeRef}
          globeImageUrl="/textures/earth-day.jpg"
          backgroundImageUrl="//unpkg.com/three-globe/example/img/night-sky.png"
          pointsData={filteredCameras}
          pointLat="lat"
          pointLng="lng"
          pointColor={(cam: any) => CATEGORY_COLORS[cam.category] || '#ffffff'}
          pointAltitude={0.02}
          pointRadius={0.8}
          pointResolution={3}
          onPointClick={(cam: any) => handlePinClick(cam as Camera)}
          animateIn
          enablePointerInteraction={true}
        />
      </div>

      <div className="absolute inset-0 z-10 pointer-events-none">
        <div className="pointer-events-auto">
          <SearchBar cameras={cameras} />
        </div>
        <div className="pointer-events-auto">
          <FilterChips />
        </div>
        <div className="pointer-events-auto">
          <Legend />
        </div>
      </div>
    </div>
  )
}
