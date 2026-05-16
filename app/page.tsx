'use client'
import dynamic from 'next/dynamic'
import CameraPanelWrapper from '@/components/providers/CameraPanelWrapper'

const Globe = dynamic(() => import('@/components/Globe'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-screen flex items-center justify-center bg-bg">
      <div className="text-center">
        <div className="w-16 h-16 border-4 border-accent border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="text-text-secondary">Loading globe...</p>
      </div>
    </div>
  ),
})

export default function Home() {
  return (
    <main className="relative w-full h-screen">
      <Globe />
      <CameraPanelWrapper />
    </main>
  )
}
