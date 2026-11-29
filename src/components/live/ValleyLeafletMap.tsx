import { useEffect, useMemo, useRef, useState } from 'react'
import L from 'leaflet'
import { MAP_HUBS, getVenuesByHub } from '../../data'
import { useTripStore } from '../../store/useTripStore'
import { googleMapsDirectionsUrl } from '../../utils/maps'

const TOPO = 'https://services.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}'
const STREET = 'https://services.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}'

const ROUTE_FILTERS = [
  { id: 'all', label: 'All 8 Hubs', hubs: MAP_HUBS.map((h) => h.id) },
  { id: 'fri', label: 'Fri Route', hubs: ['presquile', 'los_alamos'] },
  { id: 'sat', label: 'Sat Los Olivos', hubs: ['los_olivos'] },
  { id: 'sun', label: 'Sun Route', hubs: ['santa_ynez', 'buellton'] },
  { id: 'srh', label: 'Sta. Rita Hills Loop', hubs: ['sta_rita_hills'] },
] as const

function berryIcon(num: number) {
  return L.divIcon({
    className: '',
    html: `<div style="display:flex;align-items:center;justify-content:center;width:28px;height:28px;border-radius:9999px;background:#751F42;color:#fff;font-weight:700;font-size:12px;border:2.5px solid #fff;box-shadow:0 3px 10px rgba(41,9,21,.35)">${num}</div>`,
    iconSize: [28, 28],
    iconAnchor: [14, 14],
  })
}

export function ValleyLeafletMap() {
  const mapRef = useRef<HTMLDivElement>(null)
  const mapInstance = useRef<L.Map | null>(null)
  const tileLayer = useRef<L.TileLayer | null>(null)
  const markersLayer = useRef<L.LayerGroup | null>(null)
  const [basemap, setBasemap] = useState<'topo' | 'street'>('topo')
  const [routeFilter, setRouteFilter] = useState<(typeof ROUTE_FILTERS)[number]['id']>('all')
  const selectedHubId = useTripStore((s) => s.selectedHubId)
  const setSelectedHubId = useTripStore((s) => s.setSelectedHubId)
  const setDossierVenueId = useTripStore((s) => s.setDossierVenueId)
  const setActiveMode = useTripStore((s) => s.setActiveMode)
  const showToast = useTripStore((s) => s.showToast)

  const visibleHubs = useMemo(() => {
    const filter = ROUTE_FILTERS.find((f) => f.id === routeFilter) ?? ROUTE_FILTERS[0]
    const hubIds: readonly string[] = filter.hubs
    return MAP_HUBS.filter((h) => hubIds.includes(h.id))
  }, [routeFilter])

  const drawerVenues = getVenuesByHub(selectedHubId)
  const selectedHub = MAP_HUBS.find((h) => h.id === selectedHubId)

  useEffect(() => {
    if (!mapRef.current || mapInstance.current) return

    const map = L.map(mapRef.current, {
      center: [34.67, -120.2],
      zoom: 10,
      scrollWheelZoom: false,
    })
    tileLayer.current = L.tileLayer(TOPO, {
      attribution: 'Tiles © Esri',
      maxZoom: 16,
    }).addTo(map)
    markersLayer.current = L.layerGroup().addTo(map)
    mapInstance.current = map

    const t = window.setTimeout(() => map.invalidateSize(), 80)
    return () => {
      window.clearTimeout(t)
      map.remove()
      mapInstance.current = null
    }
  }, [])

  useEffect(() => {
    const map = mapInstance.current
    if (!map || !tileLayer.current) return
    map.removeLayer(tileLayer.current)
    tileLayer.current = L.tileLayer(basemap === 'topo' ? TOPO : STREET, {
      attribution: 'Tiles © Esri',
      maxZoom: 16,
    }).addTo(map)
    window.setTimeout(() => map.invalidateSize(), 50)
  }, [basemap])

  useEffect(() => {
    const map = mapInstance.current
    if (!map || !markersLayer.current) return
    markersLayer.current.clearLayers()
    for (const hub of visibleHubs) {
      const marker = L.marker([hub.lat, hub.lng], { icon: berryIcon(hub.num) })
      marker.bindTooltip(`#${hub.num} ${hub.name}`, { direction: 'top' })
      marker.on('click', () => setSelectedHubId(hub.id))
      markersLayer.current.addLayer(marker)
    }
    if (visibleHubs.length > 0) {
      const bounds = L.latLngBounds(visibleHubs.map((h) => [h.lat, h.lng] as [number, number]))
      map.fitBounds(bounds.pad(0.25))
    }
    window.setTimeout(() => map.invalidateSize(), 50)
  }, [visibleHubs, setSelectedHubId])

  useEffect(() => {
    window.setTimeout(() => mapInstance.current?.invalidateSize(), 100)
  }, [])

  return (
    <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
      <div className="space-y-3">
        <div className="flex flex-wrap gap-2">
          {ROUTE_FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setRouteFilter(f.id)}
              className={`min-h-11 rounded-xl px-3 text-xs font-semibold sm:text-sm ${
                routeFilter === f.id
                  ? 'bg-berry-800 text-white'
                  : 'border border-parchment-200 bg-white text-berry-800'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setBasemap('topo')}
            className={`min-h-11 rounded-xl px-3 text-sm font-semibold ${
              basemap === 'topo' ? 'bg-vine-600 text-white' : 'border border-parchment-200 bg-white'
            }`}
          >
            Topo
          </button>
          <button
            type="button"
            onClick={() => setBasemap('street')}
            className={`min-h-11 rounded-xl px-3 text-sm font-semibold ${
              basemap === 'street' ? 'bg-vine-600 text-white' : 'border border-parchment-200 bg-white'
            }`}
          >
            Streets
          </button>
        </div>
        <div
          ref={mapRef}
          className="h-[420px] w-full overflow-hidden rounded-2xl border border-parchment-200 shadow-sm"
        />
      </div>

      <aside className="rounded-2xl border border-parchment-200 bg-white/80 p-4">
        <h3 className="font-serif text-lg font-semibold text-berry-950">
          {selectedHub ? `#${selectedHub.num} ${selectedHub.name}` : 'Hub venues'}
        </h3>
        <p className="mt-1 text-sm text-berry-700">{selectedHub?.summary}</p>
        <div className="custom-scrollbar mt-4 max-h-[360px] space-y-2 overflow-y-auto pr-1">
          {drawerVenues.map((venue) => (
            <div
              key={venue.id}
              className="rounded-xl border border-parchment-200 bg-parchment-50 p-3"
            >
              <button
                type="button"
                onClick={() => setDossierVenueId(venue.id)}
                className="w-full text-left"
              >
                <p className="font-semibold text-berry-950">{venue.name}</p>
                <p className="mt-0.5 text-xs text-berry-700">{venue.priceLabel}</p>
              </button>
              <div className="mt-2 flex gap-2">
                <a
                  href={googleMapsDirectionsUrl(venue.address)}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 flex-1 items-center justify-center rounded-lg bg-vine-600 px-2 text-xs font-semibold text-white"
                >
                  Navigate
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setActiveMode('live')
                    showToast(`Ready to log at ${venue.name}`)
                    document.getElementById('pour-logger')?.scrollIntoView({ behavior: 'smooth' })
                  }}
                  className="inline-flex min-h-11 flex-1 items-center justify-center rounded-lg bg-berry-800 px-2 text-xs font-semibold text-white"
                >
                  + Log Pour
                </button>
              </div>
            </div>
          ))}
        </div>
      </aside>
    </div>
  )
}
