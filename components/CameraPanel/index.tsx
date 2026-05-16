'use client'
import { useEffect } from 'react'
import type { Camera } from '@/lib/types/camera'
import { useVideoPlayer } from '@/lib/video/player'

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
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
      />

      {/* Panel */}
      <div className="fixed top-0 right-0 bottom-0 w-full sm:w-[420px] z-50 glass animate-slide-in-right flex flex-col overflow-hidden shadow-2xl ring-1 ring-white/10">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-border">
          <div className="flex-1 min-w-0">
            <h2 className="text-lg font-semibold text-text-primary truncate">{camera.name}</h2>
            <p className="text-sm text-text-secondary">
              {camera.city}, {camera.country}
            </p>
          </div>
          <button
            onClick={onClose}
            className="ml-4 p-2 rounded-lg hover:bg-surface-hover text-text-secondary hover:text-text-primary transition-colors"
            aria-label="Close panel"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Video */}
        <div className="relative aspect-video bg-black flex-shrink-0">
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
            <div className="absolute inset-0 flex items-center justify-center bg-surface">
              <div className="skeleton w-full h-full" />
            </div>
          )}
          {error && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-surface">
              <p className="text-text-secondary mb-3">Stream unavailable</p>
              <button
                onClick={initPlayer}
                className="px-4 py-2 bg-accent text-white rounded-lg text-sm font-medium hover:bg-accent-hover transition-colors"
              >
                Retry
              </button>
            </div>
          )}
          {!isLive && !error && (
            <div className="absolute top-2 right-2 px-2 py-1 bg-warning/80 text-black text-xs font-medium rounded">
              Offline
            </div>
          )}
        </div>

        {/* Info */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-surface-hover capitalize">
              {camera.category}
            </span>
            {camera.tags.slice(0, 3).map((tag) => (
              <span key={tag} className="px-2.5 py-1 rounded-full text-xs bg-border text-text-secondary">
                {tag}
              </span>
            ))}
          </div>

          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-text-tertiary">Source</span>
              <a
                href={camera.sourceUrl || '#'}
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:underline"
              >
                {camera.source}
              </a>
            </div>
            <div className="flex justify-between">
              <span className="text-text-tertiary">Views</span>
              <span className="text-text-primary">{camera.viewCount.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-text-tertiary">Timezone</span>
              <span className="text-text-primary">{camera.timezone || 'Unknown'}</span>
            </div>
          </div>

          <div className="flex gap-3 pt-2">
            <a
              href={camera.sourceUrl || '#'}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 py-2.5 rounded-lg border border-border text-text-secondary text-center text-sm font-medium hover:bg-surface-hover transition-colors"
            >
              Open Source
            </a>
            <button className="flex-1 py-2.5 rounded-lg bg-accent text-white text-sm font-medium hover:bg-accent-hover transition-colors">
              Share
            </button>
          </div>
        </div>
      </div>
    </>
  )
}

