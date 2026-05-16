-- Camera health check cron (run weekly via GitHub Actions or Supabase cron)
-- Marks cameras as inactive if stream is unreachable

-- Helper function to check camera health
CREATE OR REPLACE FUNCTION check_camera_health(camera_id uuid, stream_url text)
RETURNS boolean AS $$
BEGIN
  -- Extension to make HTTP requests (requires pg_net)
  PERFORM net.http_get(stream_url);
  RETURN true;
EXCEPTION
  WHEN OTHERS THEN
    RETURN false;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Increment view count
CREATE OR REPLACE FUNCTION increment_view_count(camera_id uuid)
RETURNS void AS $$
BEGIN
  UPDATE cameras SET view_count = view_count + 1 WHERE id = camera_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Nearby cameras (Haversine)
CREATE OR REPLACE FUNCTION get_nearby_cameras(
  lat float8,
  lng float8,
  radius_km float8
)
RETURNS SETOF cameras AS $$
BEGIN
  RETURN QUERY
  SELECT c.*
  FROM cameras c
  WHERE c.is_active = true
    AND (
      6371 * acos(
        cos(radians(lat)) * cos(radians(c.lat))
        * cos(radians(c.lng) - radians(lng))
        + sin(radians(lat)) * sin(radians(c.lat))
      )
    ) <= radius_km
  ORDER BY (
      6371 * acos(
        cos(radians(lat)) * cos(radians(c.lat))
        * cos(radians(c.lng) - radians(lng))
        + sin(radians(lat)) * sin(radians(c.lat))
      )
  ) ASC;
END;
$$ LANGUAGE plpgsql STABLE;
