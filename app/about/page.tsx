export default function AboutPage() {
  return (
    <div className="min-h-screen bg-bg p-6 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold text-text-primary mb-6">About WorldCam</h1>
      <div className="prose prose-invert">
        <p className="text-text-secondary mb-4">
          WorldCam lets you explore the world through live public webcams. Rotate the 3D globe, zoom into cities, and click on camera pins to watch live streams from around the globe.
        </p>
        <h2 className="text-xl font-semibold text-text-primary mt-8 mb-4">Data Sources</h2>
        <ul className="text-text-secondary space-y-2 list-disc list-inside">
          <li>EarthCam — public webcams worldwide</li>
          <li>Webcams.travel — API with 60,000+ cameras</li>
          <li>Windy.com — weather cameras</li>
          <li>SkylineWebcams — tourist destinations</li>
        </ul>
        <p className="text-text-secondary mt-4 text-sm">
          Only public cameras intended for public viewing are included. Camera data is cached and health-checked weekly.
        </p>
      </div>
    </div>
  )
}
