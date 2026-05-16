import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import StoreProvider from '@/components/providers/StoreProvider'
import './globals.css'

const inter = Inter({ subsets: ['latin'], display: 'swap' })

export const metadata: Metadata = {
  title: 'WorldCam — Explore Live Cameras Around the World',
  description:
    'Watch live webcams from 1000+ locations worldwide. Explore cities, beaches, landmarks, and nature in real-time on an interactive 3D globe.',
  openGraph: {
    title: 'WorldCam — Explore Live Cameras Around the World',
    description:
      'Watch live webcams from 1000+ locations worldwide on an interactive 3D globe.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <StoreProvider>{children}</StoreProvider>
      </body>
    </html>
  )
}
