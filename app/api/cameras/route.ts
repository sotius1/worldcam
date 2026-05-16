import { createServerClient } from '@/lib/supabase/client'
import { NextResponse } from 'next/server'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const page = parseInt(searchParams.get('page') || '1')
  const limit = parseInt(searchParams.get('limit') || '50')
  const category = searchParams.get('category')

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  if (!supabaseUrl || supabaseUrl.includes('your-project')) {
    // Return mock data if Supabase not configured
    const { MOCK_CAMERAS } = await import('@/lib/mock/cameras')
    let cameras = MOCK_CAMERAS
    if (category) cameras = cameras.filter((c) => c.category === category)
    const start = (page - 1) * limit
    return NextResponse.json({
      cameras: cameras.slice(start, start + limit),
      total: cameras.length,
      page,
      limit,
    })
  }

  const supabase = createServerClient()
  let query = supabase
    .from('cameras')
    .select('*', { count: 'exact' })
    .eq('is_active', true)

  if (category) query = query.eq('category', category)
  query = query
    .range((page - 1) * limit, page * limit - 1)
    .order('view_count', { ascending: false })

  const { data, error, count } = await query

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json({ cameras: data, total: count, page, limit })
}
