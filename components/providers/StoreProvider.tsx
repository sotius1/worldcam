'use client'
import { ReactNode } from 'react'
import { useStore } from '@/lib/store'

export default function StoreProvider({ children }: { children: ReactNode }) {
  // Initialize store on client to avoid hydration mismatch
  useStore.getState()

  return <>{children}</>
}
