import { createServerClient } from '@/lib/supabase/client'
import { NextResponse } from 'next/server'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const lat = parseFloat(searchParams.get('lat') || '0')
  const lng = parseFloat(searchParams.get('lng') || '0')
  const radiusKm = parseFloat(searchParams.get('radius') || '100')

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  if (!supabaseUrl || supabaseUrl.includes('your-project')) {
    const { MOCK_CAMERAS } = await import('@/lib/mock/cameras')
    // Simple distance filter for mock data
    const nearby = MOCK_CAMERAS.filter((cam) => {
      const dist = Math.sqrt(Math.pow(cam.lat - lat, 2) + Math.pow(cam.lng - lng, 2))
      return dist < radiusKm / 100 // Rough approximation
    })
    return NextResponse.json({ cameras: nearby })
  }

  const supabase = createServerClient()

  // Haversine formula in SQL
  const { data, error } = await supabase.rpc('get_nearby_cameras', {
    lat,
    lng,
    radius_km: radiusKm,
  } as any)

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json({ cameras: data })
}
