# WorldCam — Global Live Camera Explorer

Build: `npm run dev` → http://localhost:3000

## Setup
1. `npm install`
2. Copy `.env.example` to `.env.local` and fill Supabase credentials
3. Run Supabase migrations: `supabase db push` (or use Supabase SQL editor with `supabase/migrations/001_initial_schema.sql`)
4. Seed cameras: `npm run seed` (requires `p-limit` and `dotenv` dev dependencies)
5. `npm run dev`

## Deploy to Vercel
1. Push to GitHub
2. Import repo in Vercel
3. Add environment variables
4. Deploy

## Scripts
| Command | Description |
|---|---|
| `npm run dev` | Start dev server |
| `npm run build` | Production build |
| `npm run seed` | Seed camera data (500+ from Webcams.travel API) |
| `npm run lint` | Run ESLint |

## Tech Stack
- Next.js 15 + TypeScript + App Router
- react-globe.gl (Three.js) for 3D globe
- Tailwind CSS v4 for styling
- Zustand for state management
- Supabase (PostgreSQL) for camera data
- HLS.js for video streaming

## Camera Seeding
The seed script (`scripts/seed-cameras.ts`) fetches from Webcams.travel public API (no auth needed) and upserts into Supabase. Rate-limited to 1 req/sec.

For more cameras, extend with EarthCam scraping (Phase 2).
