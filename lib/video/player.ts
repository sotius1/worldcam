import Hls from 'hls.js'
import { useCallback, useRef, useState } from 'react'
import type { Camera } from '@/lib/types/camera'

export function useVideoPlayer(
  streamUrl: string | null,
  snapshotUrl?: string | null
) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [isLive, setIsLive] = useState(true)
  const [error, setError] = useState(false)
  const [loading, setLoading] = useState(true)

  const initPlayer = useCallback(() => {
    const video = videoRef.current
    if (!video || !streamUrl) return

    setLoading(true)
    setError(false)

    if (streamUrl.endsWith('.m3u8')) {
      if (Hls.isSupported()) {
        const hls = new Hls({ enableWorker: true, lowLatencyMode: true })
        hls.loadSource(streamUrl)
        hls.attachMedia(video)
        hls.on(Hls.Events.MANIFEST_PARSED, () => {
          setLoading(false)
          video.play().catch(() => setIsLive(false))
        })
        hls.on(Hls.Events.ERROR, (_, data) => {
          if (data.fatal) {
            setIsLive(false)
            setLoading(false)
            // Fallback to MJPEG snapshot
            if (snapshotUrl) {
              video.poster = snapshotUrl
              setError(true)
            }
          }
        })
        return () => hls.destroy()
      } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
        // Safari native HLS
        video.src = streamUrl
        video.addEventListener('loadedmetadata', () => {
          setLoading(false)
          video.play().catch(() => setIsLive(false))
        })
        video.addEventListener('error', () => {
          setIsLive(false)
          setLoading(false)
          setError(true)
        })
      }
    } else {
      // Direct URL (MJPEG or native supported)
      video.src = streamUrl
      video.addEventListener('loadeddata', () => setLoading(false))
      video.addEventListener('error', () => {
        setIsLive(false)
        setLoading(false)
        setError(true)
      })
    }
  }, [streamUrl, snapshotUrl])

  return { videoRef, isLive, error, loading, initPlayer }
}
