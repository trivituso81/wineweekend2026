import { useEffect, useMemo, useRef, useState } from 'react'
import L from 'leaflet'
import { MAP_HUBS, getVenuesByHub } from '../../data'
import { useTripStore } from '../../store/useTripStore'
import { googleMapsDirectionsUrl } from '../../utils/maps'

const TOPO =
  'https://services.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}'
const STREET =
  'https://services.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}'

const ROUTE_FILTERS = [
  { id: 'all', label: 'All 8 Hubs', hubs: MAP_HUBS.map((h) => h.id) },
  { id: 'fri', label: 'Fri Route', hubs: ['presquile', 'los_alamos'] },
  { id: 'sat', label: 'Sat Los Olivos', hubs: ['los_olivos'] },
  { id: 'sun', label: 'Sun Route', hubs: ['santa_ynez', 'buellton'] },
  { id: 'srh', label: 'Sta. Rita Hills', hubs: ['sta_rita_hills'] },
] as const

function berryIcon(num: number) {
  return L.divIcon({
    className: '',
    html: `<div style="display:flex;align-items:center;justify-content:center;width:28px;height:28px;border-radius:9999px;background:#9F1239;color:#fff;font-weight:700;font-size:12px;border:2.5px solid #fff;box-shadow:0 3px 10px rgba(15,23,42,.25)">${num}</div>`,
    iconSize: [28, 28],
    iconAnchor: [14, 14],
  })
}

export function MapTab() {
  const mapRef = useRef<HTMLDivElement>(null)
  const mapInstance = useRef<L.Map | null>(null)
  const tileLayer = useRef<L.TileLayer | null>(null)
  const markersLayer = useRef<L.LayerGroup | null>(null)
  const [basemap, setBasemap] = useState<'topo' | 'street'>('topo')
  const [routeFilter, setRouteFilter] = useState<(typeof ROUTE_FILTERS)[number]['id']>('all')
  const selectedHubId = useTripStore((s) => s.selectedHubId)
  const setSelectedHubId = useTripStore((s) => s.setSelectedHubId)
  const openVenueSheet = useTripStore((s) => s.openVenueSheet)
  const openQuickLog = useTripStore((s) => s.openQuickLog)
  const activeTab = useTripStore((s) => s.activeTab)

  const visibleHubs = useMemo(() => {
    const filter = ROUTE_FILTERS.find((f) => f.id === routeFilter) ?? ROUTE_FILTERS[0]
    const hubIds: readonly string[] = filter.hubs
    return MAP_HUBS.filter((h) => hubIds.includes(h.id))
  }, [routeFilter])

  const selectedHub = MAP_HUBS.find((h) => h.id === selectedHubId)
  const drawerVenues = getVenuesByHub(selectedHubId)

  useEffect(() => {
    if (!mapRef.current || mapInstance.current) return
    const map = L.map(mapRef.current, {
      center: [34.67, -120.2],
      zoom: 10,
      scrollWheelZoom: false,
    })
    tileLayer.current = L.tileLayer(TOPO, { attribution: 'Tiles © Esri', maxZoom: 16 }).addTo(map)
    markersLayer.current = L.layerGroup().addTo(map)
    mapInstance.current = map
    const t = window.setTimeout(() => map.invalidateSize(), 80)
    const onResize = () => map.invalidateSize()
    window.addEventListener('resize', onResize)
    return () => {
      window.clearTimeout(t)
      window.removeEventListener('resize', onResize)
      map.remove()
      mapInstance.current = null
    }
  }, [])

  useEffect(() => {
    if (activeTab === 'map') {
      window.setTimeout(() => mapInstance.current?.invalidateSize(), 60)
    }
  }, [activeTab])

  useEffect(() => {
    const map = mapInstance.current
    if (!map || !tileLayer.current) return
    map.removeLayer(tileLayer.current)
    tileLayer.current = L.tileLayer(basemap === 'topo' ? TOPO : STREET, {
      attribution: 'Tiles © Esri',
      maxZoom: 16,
    }).addTo(map)
    window.setTimeout(() => map.invalidateSize(), 40)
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
    window.setTimeout(() => map.invalidateSize(), 40)
  }, [visibleHubs, setSelectedHubId])

  return (
    <div className="space-y-3">
      <div>
        <h2 className="font-display text-3xl font-bold tracking-tight text-obsidian-900 sm:text-4xl">
          Valley Map
        </h2>
        <p className="mt-1 text-sm text-stone-600">Eight verified hubs across Santa Barbara wine country.</p>
      </div>

      <div className="no-scrollbar -mx-3.5 flex gap-2 overflow-x-auto px-3.5 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
        {ROUTE_FILTERS.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setRouteFilter(f.id)}
            className={`min-h-[38px] shrink-0 rounded-full px-3.5 text-xs font-semibold ${
              routeFilter === f.id ? 'bg-obsidian-900 text-white' : 'bg-white/90 text-stone-700 shadow-sm'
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
          className={`min-h-[38px] rounded-full px-3 text-xs font-semibold ${
            basemap === 'topo' ? 'bg-obsidian-900 text-white' : 'border border-stone-200 bg-white'
          }`}
        >
          Topo Terrain
        </button>
        <button
          type="button"
          onClick={() => setBasemap('street')}
          className={`min-h-[38px] rounded-full px-3 text-xs font-semibold ${
            basemap === 'street' ? 'bg-obsidian-900 text-white' : 'border border-stone-200 bg-white'
          }`}
        >
          Street Map
        </button>
      </div>

      <div className="relative z-0 isolate overflow-hidden rounded-[24px] border border-stone-900/10 shadow-lg">
        <div id="valleyMap" ref={mapRef} className="h-[260px] w-full sm:h-[380px] lg:h-[460px]" />
      </div>

      <aside className="surface-card p-4">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <span className="rounded-md bg-pinot-50 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-pinot-800">
              Hub {selectedHub?.num ?? '—'}
            </span>
            <h3 className="font-display mt-2 text-2xl font-bold tracking-tight text-obsidian-900">
              {selectedHub?.name ?? 'Select a hub'}
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-stone-500">{selectedHub?.summary}</p>
          </div>
        </div>
        <div className="mt-3 max-h-[320px] space-y-2 overflow-y-auto">
          {drawerVenues.map((venue) => (
            <div key={venue.id} className="rounded-xl border border-slate-200 bg-slate-50/80 p-3">
              <button
                type="button"
                onClick={() => openVenueSheet(venue.id)}
                className="w-full text-left"
              >
                <p className="text-sm font-semibold text-slate-900">{venue.name}</p>
                <p className="mt-0.5 text-xs text-slate-500">{venue.priceLabel}</p>
              </button>
              <div className="mt-2 grid grid-cols-2 gap-2">
                <a
                  href={googleMapsDirectionsUrl(venue.address)}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-10 items-center justify-center rounded-lg bg-slate-900 px-2 text-xs font-semibold text-white"
                >
                  Navigate
                </a>
                <button
                  type="button"
                  onClick={() => openQuickLog({ venueId: venue.id })}
                  className="inline-flex min-h-10 items-center justify-center rounded-lg bg-pinot-800 px-2 text-xs font-semibold text-white"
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
