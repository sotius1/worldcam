import { createServerClient } from '@/lib/supabase/client'
import { NextResponse } from 'next/server'

export async function GET() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL

  if (!supabaseUrl || supabaseUrl.includes('your-project')) {
    return NextResponse.json({
      status: 'ok',
      timestamp: new Date().toISOString(),
      cameras: {
        total: 8,
        online: 8,
      },
      mode: 'mock',
    })
  }

  const supabase = createServerClient()

  const { count, error } = await supabase
    .from('cameras')
    .select('*', { count: 'exact', head: true })
    .eq('is_active', true)

  const online = count || 0

  return NextResponse.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    cameras: {
      total: online,
      online,
    },
  })
}
