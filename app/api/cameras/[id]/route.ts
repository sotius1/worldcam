import { createServerClient } from '@/lib/supabase/client'
import { NextResponse } from 'next/server'

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL

  if (!supabaseUrl || supabaseUrl.includes('your-project')) {
    const { MOCK_CAMERAS } = await import('@/lib/mock/cameras')
    const camera = MOCK_CAMERAS.find((c) => c.id === id)
    if (!camera) {
      return NextResponse.json({ error: 'Camera not found' }, { status: 404 })
    }
    return NextResponse.json({ camera })
  }

  const supabase = createServerClient()

  const { data, error } = await supabase
    .from('cameras')
    .select('*')
    .eq('id', id)
    .single()

  if (error || !data) {
    return NextResponse.json({ error: 'Camera not found' }, { status: 404 })
  }

  await supabase.rpc('increment_view_count', { camera_id: id } as any)

  return NextResponse.json({ camera: data })
}
