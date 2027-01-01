import { existsSync, readFileSync, writeFileSync } from "node:fs"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"

const projectRoot = join(dirname(fileURLToPath(import.meta.url)), "..")
const sourcePath = join(projectRoot, "data", "maps", "familinet.kml")
const outputPath = join(
  projectRoot,
  "public",
  "maps",
  "familinet-service-points.geojson"
)

if (!existsSync(sourcePath)) {
  console.info(
    "KML sumber tidak ada di data/maps/familinet.kml; memakai GeoJSON yang sudah tersedia."
  )
  process.exit(0)
}

const xml = readFileSync(sourcePath, "utf8")
const hasKmlRoot = /<(?:[\w.-]+:)?kml\b[^>]*>/i.test(xml)
const hasKmlClose = /<\/(?:[\w.-]+:)?kml\s*>/i.test(xml)

if (!hasKmlRoot || !hasKmlClose) {
  throw new Error("File KML belum lengkap atau formatnya tidak valid.")
}

const placemarkPattern =
  /<(?:[\w.-]+:)?Placemark\b[^>]*>([\s\S]*?)<\/(?:[\w.-]+:)?Placemark\s*>/gi
const pointPattern =
  /<(?:[\w.-]+:)?Point\b[^>]*>([\s\S]*?)<\/(?:[\w.-]+:)?Point\s*>/i
const coordinatesPattern =
  /<(?:[\w.-]+:)?coordinates\b[^>]*>([\s\S]*?)<\/(?:[\w.-]+:)?coordinates\s*>/i

const features = []

for (const [, placemark] of xml.matchAll(placemarkPattern)) {
  const point = placemark.match(pointPattern)?.[1]
  if (!point) continue

  const coordinateText = point.match(coordinatesPattern)?.[1]?.trim()
  if (!coordinateText) continue

  const [longitudeText, latitudeText] = coordinateText.split(/\s+/)[0].split(",")
  const longitude = Number(longitudeText)
  const latitude = Number(latitudeText)

  if (
    !Number.isFinite(longitude) ||
    !Number.isFinite(latitude) ||
    longitude < -180 ||
    longitude > 180 ||
    latitude < -90 ||
    latitude > 90
  ) {
    continue
  }

  features.push({
    type: "Feature",
    properties: {},
    geometry: {
      type: "Point",
      coordinates: [longitude, latitude],
    },
  })
}

if (features.length === 0) {
  throw new Error(
    "KML tidak berisi Placemark Point dengan koordinat yang valid. GeoJSON lama tidak diubah."
  )
}

const collection = {
  type: "FeatureCollection",
  features,
}

writeFileSync(outputPath, `${JSON.stringify(collection, null, 2)}\n`, "utf8")
console.info(`Peta diperbarui dari KML: ${features.length} titik tanpa label.`)
