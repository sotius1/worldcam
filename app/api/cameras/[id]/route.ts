import { createServerClient } from '@/lib/supabase/client'
import { NextResponse } from 'next/server'

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const supabase = createServerClient()

  const { data, error } = await supabase
    .from('cameras')
    .select('*')
    .eq('id', id)
    .single()

  if (error || !data) {
    return NextResponse.json({ error: 'Camera not found' }, { status: 404 })
  }

  // Increment view count
  await supabase.rpc('increment_view_count', { camera_id: id } as any)

  return NextResponse.json({ camera: data })
}
