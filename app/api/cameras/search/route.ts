import { createServerClient } from '@/lib/supabase/client'
import { NextResponse } from 'next/server'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const q = searchParams.get('q') || ''
  const limit = parseInt(searchParams.get('limit') || '20')

  if (!q.trim()) {
    return NextResponse.json({ cameras: [] })
  }

  const supabase = createServerClient()

  const { data, error } = await supabase
    .from('cameras')
    .select('*')
    .eq('is_active', true)
    .textSearch('search_vector', q, { type: 'websearch', config: 'english' })
    .limit(limit)

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json({ cameras: data })
}
