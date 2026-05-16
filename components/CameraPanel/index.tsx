'use client'
import { useEffect } from 'react'
import type { Camera } from '@/lib/types/camera'
import { useVideoPlayer } from '@/lib/video/player'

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

interface CameraPanelProps {
  camera: Camera
  onClose: () => void
}

export default function CameraPanel({ camera, onClose }: CameraPanelProps) {
  const { videoRef, isLive, error, loading, initPlayer } = useVideoPlayer(
    camera.streamUrl,
    camera.snapshotUrl || undefined
  )

  useEffect(() => {
    initPlayer()
  }, [initPlayer])

  return (
    <>
      <div
        className="fixed inset-0 z-40 bg-black/70 backdrop-blur-md animate-fade-in"
        onClick={onClose}
      />

      <div className="fixed top-0 right-0 bottom-0 w-full sm:w-[480px] z-50 glass animate-slide-in-right flex flex-col overflow-hidden shadow-2xl ring-2 ring-white/20">
        <div className="flex items-center justify-between px-6 py-5 border-b-2" style={{ borderColor: 'var(--border)' }}>
          <div className="flex-1 min-w-0">
            <h2 className="text-2xl font-bold truncate" style={{ color: 'var(--text-primary)' }}>
              {camera.name}
            </h2>
            <p className="text-base mt-1" style={{ color: 'var(--text-secondary)' }}>
              {camera.city}, {camera.country}
            </p>
          </div>
          <button
            onClick={onClose}
            className="ml-4 p-2.5 rounded-xl hover:bg-white/10 transition-colors ring-2 ring-white/10"
            style={{ color: 'var(--text-secondary)' }}
            aria-label="Close panel"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="relative aspect-video bg-black flex-shrink-0 ring-2 ring-white/10">
          <video
            ref={videoRef}
            className="w-full h-full object-contain"
            autoPlay
            muted
            playsInline
            controls={false}
            poster={error ? camera.snapshotUrl || undefined : undefined}
          />
          {loading && (
            <div className="absolute inset-0 flex items-center justify-center" style={{ backgroundColor: 'var(--surface)' }}>
              <div className="skeleton w-full h-full" />
            </div>
          )}
          {error && (
            <div className="absolute inset-0 flex flex-col items-center justify-center" style={{ backgroundColor: 'var(--surface)' }}>
              <svg className="w-16 h-16 mb-4" style={{ color: 'var(--error)' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              <p className="text-lg font-bold mb-4" style={{ color: 'var(--text-primary)' }}>Stream unavailable</p>
              <button
                onClick={initPlayer}
                className="px-6 py-3 rounded-xl font-bold hover:opacity-90 transition-opacity ring-2 ring-white/20"
                style={{ backgroundColor: 'var(--accent)', color: '#ffffff' }}
              >
                Retry
              </button>
            </div>
          )}
          {!isLive && !error && (
            <div className="absolute top-4 right-4 px-4 py-2 rounded-xl text-sm font-bold shadow-xl"
                 style={{ backgroundColor: 'var(--warning)', color: '#000000' }}>
              Offline
            </div>
          )}
          {isLive && !error && (
            <div className="absolute top-4 right-4 px-4 py-2 rounded-xl text-sm font-bold shadow-xl ring-2 ring-white/30"
                 style={{ backgroundColor: 'var(--success)', color: '#ffffff' }}>
              LIVE
            </div>
          )}
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
          <div className="flex items-center gap-3 flex-wrap">
            <span className="px-4 py-2 rounded-xl text-sm font-bold capitalize"
                  style={{ backgroundColor: CATEGORY_COLORS[camera.category] || 'var(--accent)', color: '#ffffff' }}>
              {camera.category}
            </span>
            {camera.tags.slice(0, 5).map((tag) => (
              <span key={tag} className="px-3 py-2 rounded-xl text-sm font-semibold"
                    style={{ backgroundColor: 'var(--surface)', color: 'var(--text-secondary)', border: '1px solid var(--border)' }}>
                {tag}
              </span>
            ))}
          </div>

          <div className="space-y-4">
            <div className="flex justify-between items-center py-3 border-b" style={{ borderColor: 'var(--border)' }}>
              <span className="text-base font-bold uppercase tracking-wide" style={{ color: 'var(--text-tertiary)' }}>Source</span>
              <a
                href={camera.sourceUrl || '#'}
                target="_blank"
                rel="noopener noreferrer"
                className="text-base font-bold hover:underline"
                style={{ color: 'var(--accent)' }}
              >
                {camera.source}
              </a>
            </div>
            <div className="flex justify-between items-center py-3 border-b" style={{ borderColor: 'var(--border)' }}>
              <span className="text-base font-bold uppercase tracking-wide" style={{ color: 'var(--text-tertiary)' }}>Views</span>
              <span className="text-base font-bold" style={{ color: 'var(--text-primary)' }}>
                {camera.viewCount.toLocaleString()}
              </span>
            </div>
            <div className="flex justify-between items-center py-3 border-b" style={{ borderColor: 'var(--border)' }}>
              <span className="text-base font-bold uppercase tracking-wide" style={{ color: 'var(--text-tertiary)' }}>Timezone</span>
              <span className="text-base font-bold" style={{ color: 'var(--text-primary)' }}>
                {camera.timezone || 'Unknown'}
              </span>
            </div>
          </div>

          <div className="flex gap-4 pt-4">
            <a
              href={camera.sourceUrl || '#'}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 py-4 rounded-xl text-center font-bold hover:opacity-90 transition-opacity ring-2"
              style={{
                backgroundColor: 'var(--surface)',
                color: 'var(--text-primary)',
                borderColor: 'var(--border)'
              }}
            >
              Open Source
            </a>
            <button className="flex-1 py-4 rounded-xl font-bold hover:opacity-90 transition-opacity ring-2 ring-white/20"
                    style={{ backgroundColor: 'var(--accent)', color: '#ffffff' }}>
              Share
            </button>
          </div>
        </div>
      </div>
    </>
  )
}
