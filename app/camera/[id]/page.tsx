'use client'
import { useEffect, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { useStore } from '@/lib/store'
import CameraPanel from '@/components/CameraPanel'

function CameraDetailContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const cameraId = searchParams.get('id')
  const { selectedCamera, setSelectedCamera } = useStore()

  useEffect(() => {
    if (cameraId) {
      fetch(`/api/cameras/${cameraId}`)
        .then((r) => r.json())
        .then((data) => {
          if (data.camera) setSelectedCamera(data.camera)
        })
        .catch(console.error)
    }
  }, [cameraId, setSelectedCamera])

  const handleClose = () => {
    setSelectedCamera(null)
    router.push('/')
  }

  if (!selectedCamera) {
    return <div className="w-full h-screen flex items-center justify-center bg-bg">
      <p className="text-text-secondary">Camera not found</p>
    </div>
  }

  return <CameraPanel camera={selectedCamera} onClose={handleClose} />
}

export default function CameraDetailPage() {
  return (
    <Suspense fallback={<div className="w-full h-screen flex items-center justify-center bg-bg">
      <div className="w-8 h-8 border-4 border-accent border-t-transparent rounded-full animate-spin" />
    </div>}>
      <CameraDetailContent />
    </Suspense>
  )
}
