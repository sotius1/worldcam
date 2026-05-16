# ORCHESTRATOR PROMPT: WorldCam — Global Live Camera Explorer

## PROJECT VISION

Build a production-ready web application called **WorldCam** that displays a fully interactive 3D globe with live public webcam feeds from around the world. Users can rotate the globe, zoom in/out, and click on camera markers to view live streams. Think Google Earth meets EarthCam.

## CORE EXPERIENCE

The landing page IS the globe. No navbars, no sidebars, no clutter — just a photorealistic 3D Earth filling the viewport with camera pins scattered across continents. The interaction model is:

1. **Rotate** — click and drag to spin the globe freely in any direction
2. **Zoom** — scroll wheel or pinch to zoom from full-globe view down to street level
3. **Click pins** — camera markers on the globe open a live video panel
4. **Search** — find cameras by city, country, or landmark name
5. **Filter** — filter by category (cityscape, beach, traffic, nature, landmark, weather)

## TECHNICAL ARCHITECTURE

### Stack
- **Framework:** Next.js 15+ (App Router) with TypeScript
- **3D Globe:** Three.js via `three-globe` or `react-globe.gl` (preferred: react-globe.gl for React integration)
- **Styling:** Tailwind CSS v4 with custom design system
- **State:** Zustand for global state (selected camera, filters, view mode)
- **Database:** Supabase (PostgreSQL) for camera metadata, user favorites, view counts
- **Auth:** Supabase Auth (optional — for favorites, history)
- **Video:** HLS/DASH streaming via `<video>` element with fallback to MJPEG snapshots
- **Deployment:** Vercel (frontend) + Supabase (backend)
- **Maps/Geo:** Natural Earth Data for country boundaries, GeoJSON for camera coordinates

### Globe Rendering
- Use `react-globe.gl` as the primary 3D engine
- Globe texture: NASA Blue Marble or similar high-res Earth texture (public domain)
- Atmosphere glow effect (subtle blue rim lighting)
- Night-side darkness with city lights (optional day/night cycle)
- Smooth camera transitions (fly-to animation when selecting a pin)
- Minimum 60fps on mid-range devices

### Camera Data Model
```typescript
interface Camera {
  id: string
  name: string
  lat: number
  lng: number
  country: string
  city: string
  category: 'cityscape' | 'beach' | 'traffic' | 'nature' | 'landmark' | 'weather' | 'ski' | 'harbor' | 'highway'
  streamUrl: string        // HLS (.m3u8) or DASH (.mpd) URL
  snapshotUrl: string      // Fallback MJPEG or JPEG snapshot
  thumbnailUrl: string     // Static thumbnail image
  source: string           // Data source (e.g., "earthcam.com", "webcams.travel", "windy.com")
  sourceUrl: string        // Link to original source page
  isActive: boolean        // Whether stream is currently online
  viewCount: number        // Popularity metric
  lastChecked: ISO8601     // Last health check timestamp
  tags: string[]           // Searchable tags
  timezone: string         // IANA timezone for "local time" display
}
```

### Camera Data Sources (Phase 1 — minimum 500 cameras)
Scrape/aggregate from these public sources:
1. **EarthCam** (earthcam.com) — ~2000+ cameras worldwide
2. **Webcams.travel** (api.webcams.travel) — free API, 60000+ cameras
3. **Windy.com** (windy.com/cameras) — weather cameras
4. **Insecam** (public IP cameras) — traffic, city
5. **SkylineWebcams** (skylinewebcams.com) — tourist destinations
6. **Surf-forecast.com** — beach/surf cameras

**IMPORTANT:** Only include cameras that are explicitly public and intended for public viewing. Respect robots.txt and rate limits. Cache aggressively.

## UI/DESIGN SPECIFICATION

### Color System
```
Background:     #0a0a0f (deep space black)
Surface:        #12121a (panel background)
Surface-hover:  #1a1a25
Border:         #2a2a3a
Border-accent:  #3a3a5a
Text-primary:   #f0f0f5
Text-secondary: #a0a0b0
Text-tertiary:  #606070
Accent:         #3b82f6 (electric blue)
Accent-hover:   #2563eb
Success:        #10b981 (online indicator)
Warning:        #f59e0b
Error:          #ef4444
Glow:           rgba(59, 130, 246, 0.15)
```

### Typography
- **Font:** Inter (Google Fonts)
- **Hierarchy:** 32/24/18/14/12px scale
- **Weights:** 700 (headings), 600 (labels), 400 (body)

### Globe View (Default State)
- Full viewport globe, centered
- Camera pins as small glowing dots (color-coded by category)
- Subtle particle effect for atmosphere
- Bottom-center: search bar (floating, glassmorphism)
- Top-right: filter chips (category toggles)
- Top-left: logo + camera count badge
- Bottom-right: zoom controls (+/- buttons)
- Bottom-left: legend (category color key)

### Camera Panel (opens on pin click)
- Slides in from right side (380px width on desktop, full-screen on mobile)
- Header: camera name, location (city, country), local time, close button
- Video player: 16:9 aspect ratio, autoplay muted, HLS with fallback
- Below video: category badge, tags, source link, "open in new tab" button
- Footer: view count, report button, share button
- Smooth slide-in animation (300ms ease-out)
- Backdrop blur on globe behind panel

### Search Bar
- Floating pill shape, glassmorphism (backdrop-blur-xl, bg-white/10)
- Icon: search SVG
- Placeholder: "Search cameras by city, country, or landmark..."
- Autocomplete dropdown with camera thumbnails
- Keyboard shortcut: "/" to focus
- Recent searches (stored in localStorage)

### Filter Chips
- Horizontal scrollable row
- Categories: All, Cityscape, Beach, Traffic, Nature, Landmark, Weather, Ski, Harbor
- Active state: accent color background
- Inactive: transparent with border
- Show count per category

### Mobile Experience
- Globe takes full screen
- Camera panel: bottom sheet (slides up from bottom, 60vh height)
- Search: full-screen overlay with results
- Filters: horizontal scrollable chips below search
- Touch gestures: pinch to zoom, two-finger rotate, tap pins
- Haptic feedback on pin selection (if supported)

### Loading States
- Globe: show wireframe Earth while loading textures
- Pins: staggered fade-in animation
- Video: skeleton placeholder with camera icon
- Search: skeleton list items

### Error States
- Camera offline: show last snapshot with "Offline" badge
- Stream error: retry button + fallback to snapshot
- No results: empty state with illustration
- Globe load error: fallback to 2D map view (Leaflet)

## PAGES & ROUTES

1. **`/`** — Main globe view (the entire app)
2. **`/camera/[id]`** — Direct link to specific camera (opens globe focused on that camera)
3. **`/explore`** — Grid/list view of all cameras (alternative to globe)
4. **`/about`** — About page, data sources, how it works
5. **`/api/cameras`** — GET: list cameras (paginated, filterable)
6. **`/api/cameras/[id]`** — GET: single camera details
7. **`/api/cameras/nearby`** — GET: cameras near lat/lng (for proximity search)
8. **`/api/cameras/featured`** — GET: curated featured cameras
9. **`/api/cameras/search`** — GET: search cameras by query
10. **`/api/health`** — GET: health check + camera count

## FEATURES (PRIORITY ORDER)

### P0 — Must Have
- [ ] Interactive 3D globe with rotation and zoom
- [ ] Camera pins on globe (min 500 cameras)
- [ ] Click pin → open video panel with live stream
- [ ] Search with autocomplete
- [ ] Category filters
- [ ] Responsive design (mobile + desktop)
- [ ] Smooth fly-to animation on camera select
- [ ] Video player with HLS support + MJPEG fallback

### P1 — Should Have
- [ ] Camera detail page (`/camera/[id]`)
- [ ] Grid/list explore view
- [ ] Camera health monitoring (mark offline cameras)
- [ ] View counts and popularity sorting
- [ ] Share camera link (copy URL)
- [ ] Keyboard shortcuts (arrow keys to rotate, +/- to zoom, Esc to close)
- [ ] Day/night terminator line on globe
- [ ] Country hover tooltip (name + camera count)

### P2 — Nice to Have
- [ ] User accounts (Supabase Auth) for favorites
- [ ] "Random camera" button (serendipity feature)
- [ ] Time-lapse mode (cycle through snapshots over time)
- [ ] Fullscreen mode for video
- [ ] Picture-in-picture for video
- [ ] Camera submission form (user-contributed)
- [ ] Heat map view (camera density visualization)
- [ ] "On this day" — historical snapshots

## PERFORMANCE REQUIREMENTS

- **First Contentful Paint:** < 1.5s
- **Time to Interactive:** < 3s
- **Globe render:** < 2s on 3G connection
- **Pin click to video:** < 500ms
- **Search results:** < 200ms
- **Lighthouse score:** > 90 (Performance, Accessibility, Best Practices, SEO)
- **Bundle size:** < 200KB initial JS (globe library loaded on demand)
- **Camera data:** paginated (50 per request), cached in IndexedDB for offline

## SEO & META

- Title: "WorldCam — Explore Live Cameras Around the World"
- Description: "Watch live webcams from 1000+ locations worldwide. Explore cities, beaches, landmarks, and nature in real-time on an interactive 3D globe."
- OG Image: screenshot of globe with camera pins
- Structured data: WebApplication schema
- Sitemap: all camera detail pages

## ACCESSIBILITY

- All interactive elements keyboard-navigable
- ARIA labels on globe controls
- Alt text on camera thumbnails
- Reduced motion mode (disable globe auto-rotation)
- High contrast mode support
- Screen reader announcements for camera selection

## DELIVERABLES

1. Complete Next.js application with all routes
2. Supabase schema + migrations
3. Camera data seeding script (Python/Node) that populates initial 500+ cameras
4. Environment variable documentation
5. README with setup instructions
6. Deployed to Vercel with production URL

## DESIGN REFERENCES

- **EarthCam.com** — camera browsing patterns
- **Google Earth** — globe interaction model
- **Flightradar24** — real-time data visualization
- **Windy.com** — map-based data exploration
- **Linear.app** — UI polish and dark theme quality

## CONSTRAINTS

- Do NOT use Google Maps API (cost). Use Three.js globe only.
- Do NOT embed iframes from camera sources. Use direct stream URLs only.
- Do NOT store video data. Only store metadata (URLs, coordinates, names).
- Respect CORS — use proxy API routes for external camera data.
- Rate limit scraping — max 1 request/second per source.
- All camera data must be from explicitly public sources.

## SUCCESS CRITERIA

The app is considered complete when:
1. Globe renders with 500+ camera pins
2. Clicking a pin opens a working live video stream
3. Search returns results in < 200ms
4. Mobile experience is smooth (60fps globe interaction)
5. Deployed to Vercel and accessible via public URL
6. No console errors in production build
