'use client'
import CameraPanel from '@/components/CameraPanel'
import { useStore } from '@/lib/store'

export default function CameraPanelWrapper() {
  const { selectedCamera, setSelectedCamera } = useStore()

  if (!selectedCamera) return null

  return (
    <CameraPanel camera={selectedCamera} onClose={() => setSelectedCamera(null)} />
  )
}
