'use client'
import { useEffect, useState } from 'react'
import type { Camera } from '@/lib/types/camera'

export default function ExplorePage() {
  const [cameras, setCameras] = useState<Camera[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/cameras?limit=100')
      .then((r) => r.json())
      .then((data) => {
        setCameras(data.cameras || [])
        setLoading(false)
      })
  }, [])

  return (
    <div className="min-h-screen bg-bg p-6">
      <h1 className="text-2xl font-bold text-text-primary mb-6">Explore Cameras</h1>
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className="skeleton aspect-video rounded-lg" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {cameras.map((cam) => (
            <a
              key={cam.id}
              href={`/camera/${cam.id}?id=${cam.id}`}
              className="group block rounded-lg overflow-hidden border border-border hover:border-accent transition-colors"
            >
              <div className="aspect-video bg-surface relative overflow-hidden">
                {cam.thumbnailUrl ? (
                  <img
                    src={cam.thumbnailUrl}
                    alt={cam.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-text-tertiary">
                    No preview
                  </div>
                )}
                <span className="absolute top-2 left-2 px-2 py-0.5 rounded text-xs font-medium bg-surface/80 capitalize">
                  {cam.category}
                </span>
              </div>
              <div className="p-3">
                <h3 className="font-medium text-text-primary truncate">{cam.name}</h3>
                <p className="text-sm text-text-secondary truncate">
                  {cam.city}, {cam.country}
                </p>
              </div>
            </a>
          ))}
        </div>
      )}
    </div>
  )
}
