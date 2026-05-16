# WorldCam — Quick Start Guide

## Run Immediately (Mock Mode)

No Supabase needed. Just 2 commands:

```bash
cd /home/zaza/Pulpit/PROJEKTY/worldcam-feature
npm run dev
```

Open http://localhost:3000 — you'll see the 3D globe with 8 mock camera pins (Times Square, Shibuya, Eiffel Tower, etc.).

**What works in mock mode:**
- 3D globe with rotation and zoom
- Camera pins (color-coded by category)
- Search (filters the 8 mock cameras)
- Category filter chips
- Click pin → camera panel with mock data
- Responsive layout

**What's mock (placeholder):**
- Video streams (show placeholder, not real HLS)
- Camera count (8 instead of 500+)
- API endpoints return mock data

## Full Setup (Real Data)

1. **Create Supabase project** at supabase.com (free tier)

2. **Add credentials** to `.env.local`:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
   ```

3. **Run database migration:**
   - Open Supabase SQL Editor
   - Paste contents of `supabase/migrations/001_initial_schema.sql`
   - Execute

4. **Install earth textures:**
   ```bash
   # Download NASA Blue Marble textures
   curl -o public/textures/earth-day.jpg https://unpkg.com/three-globe/example/img/earth-day.jpg
   curl -o public/textures/earth-night.jpg https://unpkg.com/three-globe/example/img/earth-night.jpg
   ```

5. **Seed cameras (500+ from Webcams.travel API):**
   ```bash
   npm run seed
   ```
   This runs `scripts/seed-cameras.ts` which fetches from Webcams.travel public API and upserts into Supabase. Takes ~5 minutes for 600 cameras (rate-limited).

6. **Restart dev server:**
   ```bash
   npm run dev
   ```

## Deploy to Vercel

1. Push to GitHub
2. Import repo in Vercel
3. Add the same Supabase env vars in Vercel dashboard
4. Deploy

## Project Structure

```
worldcam-feature/
├── app/                      # Next.js App Router
│   ├── page.tsx             # Globe home
│   ├── layout.tsx           # Root layout + StoreProvider
│   ├── globals.css          # Design tokens + Tailwind
│   ├── camera/[id]/page.tsx # Camera detail
│   ├── explore/page.tsx     # Grid view
│   ├── about/page.tsx       # About page
│   └── api/                 # API routes
├── components/
│   ├── Globe/index.tsx      # 3D globe + pins
│   ├── CameraPanel/         # Slide-in camera detail
│   ├── SearchBar/           # Floating search
│   ├── FilterChips/         # Category filters
│   └── UI/                  # Legend, ZoomControls
├── lib/
│   ├── store/index.ts       # Zustand state
│   ├── supabase/            # Supabase clients + types
│   ├── video/player.ts      # HLS.js + MJPEG
│   ├── fuse/setup.ts        # Client-side search
│   └── mock/cameras.ts      # Dev mock data
├── scripts/seed-cameras.ts  # Camera data seeding
└── supabase/migrations/     # SQL schema
```

## Next Steps (P1 Features)

- [ ] Add more camera sources (EarthCam scraping)
- [ ] Camera health check cron (Supabase Edge Functions)
- [ ] User auth + favorites
- [ ] Camera detail page (`/camera/[id]`) with URL sync
- [ ] Explore grid view improvements
