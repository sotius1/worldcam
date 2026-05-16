import { createClient } from '@supabase/supabase-js'
import * as dotenv from 'dotenv'
import pLimit from 'p-limit'

dotenv.config({ path: '.env.local' })

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)

const CATEGORY_MAP: Record<string, string> = {
  cityscape: 'cityscape',
  beach: 'beach',
  traffic: 'traffic',
  nature: 'nature',
  landmark: 'landmark',
  weather: 'weather',
  ski: 'ski',
  harbor: 'harbor',
  highway: 'highway',
}

interface RawCamera {
  name: string
  lat: number
  lng: number
  country: string
  city: string
  category: string
  streamUrl: string
  snapshotUrl?: string
  thumbnailUrl?: string
  source: string
  sourceUrl?: string
  tags?: string[]
  timezone?: string
}

async function fetchWebcamsTravel(): Promise<RawCamera[]> {
  const cameras: RawCamera[] = []
  let offset = 0
  const limit = 100

  while (cameras.length < 300) {
    try {
      const res = await fetch(
        `https://api.webcams.travel/rest/webcams?limit=${limit}&offset=${offset}`
      )
      const data = await res.json()
      if (!data.webcams?.length) break

      for (const wc of data.webcams) {
        const loc = wc.location
        if (!loc?.latitude || !loc?.longitude) continue
        cameras.push({
          name: wc.title || 'Unknown',
          lat: loc.latitude,
          lng: loc.longitude,
          country: loc.country?.name || 'Unknown',
          city: loc.city || 'Unknown',
          category: mapCategory(wc.category),
          streamUrl: wc.player?.embed || wc.url || '',
          snapshotUrl: wc.images?.current?.preview,
          thumbnailUrl: wc.images?.current?.thumbnail,
          source: 'webcams.travel',
          sourceUrl: wc.url,
          tags: wc.tags?.map((t: any) => t.name) || [],
        })
      }
      offset += limit
      await new Promise((r) => setTimeout(r, 1000)) // Rate limit
    } catch (err) {
      console.error('Webcams.travel fetch error:', err)
      break
    }
  }
  return cameras
}

function mapCategory(cat: string): string {
  const lower = cat.toLowerCase()
  if (lower.includes('city')) return 'cityscape'
  if (lower.includes('beach') || lower.includes('surf')) return 'beach'
  if (lower.includes('traffic') || lower.includes('road')) return 'traffic'
  if (lower.includes('nature') || lower.includes('park') || lower.includes('forest')) return 'nature'
  if (lower.includes('landmark') || lower.includes('monument')) return 'landmark'
  if (lower.includes('weather')) return 'weather'
  if (lower.includes('ski') || lower.includes('snow')) return 'ski'
  if (lower.includes('harbor') || lower.includes('port')) return 'harbor'
  if (lower.includes('highway')) return 'highway'
  return 'cityscape'
}

async function upsertCameras(cameras: RawCamera[]) {
  const limit = pLimit(5)
  const results = await Promise.all(
    cameras.map((cam) =>
      limit(async () => {
        const { error } = await supabase
          .from('cameras')
          .upsert(
            {
              ...cam,
              is_active: true,
              last_checked: new Date().toISOString(),
            },
            { onConflict: 'stream_url' }
          )
        if (error) console.error('Upsert error:', cam.name, error.message)
      })
    )
  )
  return results.length
}

async function main() {
  console.log('Fetching cameras from Webcams.travel...')
  const cameras = await fetchWebcamsTravel()
  console.log(`Fetched ${cameras.length} cameras`)

  console.log('Upserting to Supabase...')
  const count = await upsertCameras(cameras)
  console.log(`Upserted ${count} cameras`)

  const { count: total } = await supabase
    .from('cameras')
    .select('*', { count: 'exact', head: true })

  console.log(`Total cameras in DB: ${total}`)
}

main().catch((err) => {
  console.error('Fatal:', err)
  process.exit(1)
})
