"use client"

import Image from "next/image"
import { LocateFixed, Minus, Plus } from "lucide-react"
import { useCallback, useEffect, useMemo, useRef, useState } from "react"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { cn } from "@/lib/utils"

type PointFeature = {
  type: "Feature"
  properties: Record<string, never>
  geometry: {
    type: "Point"
    coordinates: [number, number]
  }
}

type PointCollection = {
  type: "FeatureCollection"
  features: PointFeature[]
}

type Position = {
  longitude: number
  latitude: number
}

type Tile = {
  key: string
  sourceX: number
  sourceY: number
  left: number
  top: number
}

type MarkerGroup = {
  key: string
  pointIndex: number | null
  count: number
  x: number
  y: number
}

const tileSize = 256
const minimumZoom = 3
const maximumZoom = 18
const dataUrl = "/maps/familinet-service-points.geojson"

function project({ longitude, latitude }: Position, zoom: number) {
  const scale = tileSize * 2 ** zoom
  const limitedLatitude = Math.max(-85.0511, Math.min(85.0511, latitude))
  const sin = Math.sin((limitedLatitude * Math.PI) / 180)

  return {
    x: ((longitude + 180) / 360) * scale,
    y: (0.5 - Math.log((1 + sin) / (1 - sin)) / (4 * Math.PI)) * scale,
  }
}

function unproject(x: number, y: number, zoom: number): Position {
  const scale = tileSize * 2 ** zoom
  const longitude = (x / scale) * 360 - 180
  const mercator = Math.PI * (1 - (2 * y) / scale)
  const latitude = (180 / Math.PI) * Math.atan(Math.sinh(mercator))

  return { longitude, latitude }
}

function wrapTileX(x: number, tileCount: number) {
  return ((x % tileCount) + tileCount) % tileCount
}

function fitPoints(
  points: PointFeature[],
  width: number,
  height: number
): { center: Position; zoom: number } | null {
  if (points.length === 0 || width === 0 || height === 0) return null

  const projected = points.map((point) =>
    project(
      {
        longitude: point.geometry.coordinates[0],
        latitude: point.geometry.coordinates[1],
      },
      maximumZoom
    )
  )
  const minX = Math.min(...projected.map(({ x }) => x))
  const maxX = Math.max(...projected.map(({ x }) => x))
  const minY = Math.min(...projected.map(({ y }) => y))
  const maxY = Math.max(...projected.map(({ y }) => y))
  const padding = 72
  const availableWidth = Math.max(1, width - padding * 2)
  const availableHeight = Math.max(1, height - padding * 2)
  const ratio = Math.max(
    (maxX - minX) / availableWidth,
    (maxY - minY) / availableHeight,
    1
  )
  const zoom = Math.max(
    minimumZoom,
    Math.min(maximumZoom, Math.floor(maximumZoom - Math.log2(ratio)))
  )
  const center = unproject((minX + maxX) / 2, (minY + maxY) / 2, maximumZoom)

  return { center, zoom }
}

export function InteractiveServiceMap({
  className,
}: {
  className?: string
}) {
  const mapRef = useRef<HTMLDivElement>(null)
  const dragRef = useRef<{
    pointerId: number
    startX: number
    startY: number
    startCenter: Position
  } | null>(null)
  const [points, setPoints] = useState<PointFeature[]>([])
  const [center, setCenter] = useState<Position>({
    longitude: 104.49,
    latitude: -5.01,
  })
  const [zoom, setZoom] = useState(12)
  const [size, setSize] = useState({ width: 0, height: 0 })
  const [error, setError] = useState(false)
  const [dragging, setDragging] = useState(false)

  useEffect(() => {
    let active = true

    fetch(dataUrl)
      .then((response) => {
        if (!response.ok) throw new Error("Peta tidak dapat dimuat")
        return response.json() as Promise<PointCollection>
      })
      .then((data) => {
        if (active) setPoints(data.features)
      })
      .catch(() => {
        if (active) setError(true)
      })

    return () => {
      active = false
    }
  }, [])

  useEffect(() => {
    const element = mapRef.current
    if (!element) return

    const resizeObserver = new ResizeObserver(([entry]) => {
      setSize({
        width: entry.contentRect.width,
        height: entry.contentRect.height,
      })
    })

    resizeObserver.observe(element)
    return () => resizeObserver.disconnect()
  }, [])

  useEffect(() => {
    const fitted = fitPoints(points, size.width, size.height)
    if (!fitted) return
    setCenter(fitted.center)
    setZoom(fitted.zoom)
  }, [points, size.height, size.width])

  const centerWorld = useMemo(() => project(center, zoom), [center, zoom])
  const tiles = useMemo<Tile[]>(() => {
    if (size.width === 0 || size.height === 0) return []

    const tileCount = 2 ** zoom
    const firstX = Math.floor((centerWorld.x - size.width / 2) / tileSize) - 1
    const lastX = Math.floor((centerWorld.x + size.width / 2) / tileSize) + 1
    const firstY = Math.floor((centerWorld.y - size.height / 2) / tileSize) - 1
    const lastY = Math.floor((centerWorld.y + size.height / 2) / tileSize) + 1
    const visibleTiles: Tile[] = []

    for (let sourceX = firstX; sourceX <= lastX; sourceX += 1) {
      for (let sourceY = firstY; sourceY <= lastY; sourceY += 1) {
        if (sourceY < 0 || sourceY >= tileCount) continue
        visibleTiles.push({
          key: `${zoom}-${sourceX}-${sourceY}`,
          sourceX: wrapTileX(sourceX, tileCount),
          sourceY,
          left: sourceX * tileSize - centerWorld.x + size.width / 2,
          top: sourceY * tileSize - centerWorld.y + size.height / 2,
        })
      }
    }

    return visibleTiles
  }, [centerWorld, size.height, size.width, zoom])

  const markerGroups = useMemo(() => {
    const positions = points.map((point) => {
      const world = project(
        {
          longitude: point.geometry.coordinates[0],
          latitude: point.geometry.coordinates[1],
        },
        zoom
      )
      return {
        x: world.x - centerWorld.x + size.width / 2,
        y: world.y - centerWorld.y + size.height / 2,
      }
    })
    const buckets = new Map<string, number[]>()

    positions.forEach((position, index) => {
      if (
        position.x < -32 ||
        position.y < -32 ||
        position.x > size.width + 32 ||
        position.y > size.height + 32
      ) {
        return
      }

      const key = `${Math.floor(position.x / 44)}-${Math.floor(position.y / 44)}`
      buckets.set(key, [...(buckets.get(key) ?? []), index])
    })

    return Array.from(buckets.entries()).map(([key, indexes]): MarkerGroup => {
      const x =
        indexes.reduce((total, index) => total + positions[index].x, 0) /
        indexes.length
      const y =
        indexes.reduce((total, index) => total + positions[index].y, 0) /
        indexes.length

      return {
        key,
        pointIndex: indexes.length === 1 ? indexes[0] : null,
        count: indexes.length,
        x,
        y,
      }
    })
  }, [centerWorld, points, size.height, size.width, zoom])

  const centerOnPoints = useCallback(() => {
    const fitted = fitPoints(points, size.width, size.height)
    if (!fitted) return
    setCenter(fitted.center)
    setZoom(fitted.zoom)
  }, [points, size.height, size.width])

  const changeZoom = useCallback((amount: number) => {
    setZoom((currentZoom) =>
      Math.max(minimumZoom, Math.min(maximumZoom, currentZoom + amount))
    )
  }, [])

  function handlePointerDown(event: React.PointerEvent<HTMLDivElement>) {
    if (event.button !== 0 || (event.target as HTMLElement).closest("button"))
      return
    event.currentTarget.setPointerCapture(event.pointerId)
    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      startCenter: center,
    }
    setDragging(true)
  }

  function handlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
    const drag = dragRef.current
    if (!drag || drag.pointerId !== event.pointerId) return
    const initialWorld = project(drag.startCenter, zoom)
    setCenter(
      unproject(
        initialWorld.x - (event.clientX - drag.startX),
        initialWorld.y - (event.clientY - drag.startY),
        zoom
      )
    )
  }

  function handlePointerUp(event: React.PointerEvent<HTMLDivElement>) {
    if (dragRef.current?.pointerId !== event.pointerId) return
    dragRef.current = null
    setDragging(false)
    if (mapRef.current?.hasPointerCapture(event.pointerId)) {
      mapRef.current.releasePointerCapture(event.pointerId)
    }
  }

  return (
    <Card className={cn("overflow-hidden p-0", className)}>
      <div
        ref={mapRef}
        className={cn(
          "relative h-[min(68vh,44rem)] min-h-[26rem] touch-none overflow-hidden bg-muted select-none",
          dragging ? "cursor-grabbing" : "cursor-grab"
        )}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        role="region"
        aria-label="Peta titik jaringan Familinet"
      >
        {tiles.map((tile) => (
          <Image
            key={tile.key}
            src={`https://tile.openstreetmap.org/${zoom}/${tile.sourceX}/${tile.sourceY}.png`}
            alt=""
            aria-hidden="true"
            width={tileSize}
            height={tileSize}
            unoptimized
            draggable={false}
            className="pointer-events-none absolute max-w-none"
            style={{
              width: tileSize,
              height: tileSize,
              left: tile.left,
              top: tile.top,
            }}
          />
        ))}

        {markerGroups.map((marker) =>
          marker.pointIndex === null ? (
            <button
              key={marker.key}
              type="button"
              className="absolute z-10 grid size-8 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-background bg-primary text-[10px] font-semibold text-primary-foreground shadow-md focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              style={{ left: marker.x, top: marker.y }}
              aria-label={`Perbesar peta untuk melihat ${marker.count} titik`}
              onPointerDown={(event) => event.stopPropagation()}
              onClick={(event) => {
                event.stopPropagation()
                setCenter(
                  unproject(
                    centerWorld.x + marker.x - size.width / 2,
                    centerWorld.y + marker.y - size.height / 2,
                    zoom
                  )
                )
                setZoom((currentZoom) =>
                  Math.min(maximumZoom, currentZoom + 2)
                )
              }}
            >
              {marker.count}
            </button>
          ) : (
            <span
              key={marker.key}
              aria-hidden="true"
              className="absolute z-10 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-background bg-primary shadow-sm"
              style={{ left: marker.x, top: marker.y }}
            />
          )
        )}

        <div className="absolute top-3 right-3 z-20 grid gap-2">
          <div className="grid overflow-hidden rounded-xl border bg-background shadow-sm">
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label="Perbesar peta"
              onClick={() => changeZoom(1)}
            >
              <Plus />
            </Button>
            <div className="h-px bg-border" />
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label="Perkecil peta"
              onClick={() => changeZoom(-1)}
            >
              <Minus />
            </Button>
          </div>
          <Button
            type="button"
            variant="outline"
            size="icon"
            aria-label="Tampilkan semua titik"
            onClick={centerOnPoints}
            className="bg-background shadow-sm"
          >
            <LocateFixed />
          </Button>
        </div>

        <div className="absolute bottom-2 left-2 z-20 rounded-md bg-background/95 px-2 py-1 text-[10px] text-muted-foreground shadow-sm">
          ©{" "}
          <a
            href="https://www.openstreetmap.org/copyright"
            target="_blank"
            rel="noreferrer"
            className="underline underline-offset-2"
            onPointerDown={(event) => event.stopPropagation()}
          >
            OpenStreetMap
          </a>
        </div>

        <div className="absolute right-3 bottom-3 z-20 rounded-md border bg-background/95 px-2.5 py-1.5 text-xs shadow-sm">
          Gambaran awal jaringan
        </div>

        {points.length === 0 && !error && (
          <div className="absolute inset-0 z-30 grid place-items-center bg-background/50 text-sm text-muted-foreground backdrop-blur-[1px]">
            Memuat titik jaringan…
          </div>
        )}
        {error && (
          <div className="absolute inset-0 z-30 grid place-items-center bg-background/90 p-6 text-center text-sm text-muted-foreground">
            Data titik jaringan belum dapat dimuat. Silakan muat ulang halaman.
          </div>
        )}
      </div>
    </Card>
  )
}
