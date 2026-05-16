'use client'
import Globe from '@/components/Globe'
import CameraPanelWrapper from '@/components/providers/CameraPanelWrapper'

export default function Home() {
  return (
    <main className="relative w-full h-screen">
      <Globe />
      <CameraPanelWrapper />
    </main>
  )
}
