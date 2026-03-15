import React, { useEffect, useRef, useState } from 'react'
import mapboxgl from 'mapbox-gl'
import MapboxDraw from '@mapbox/mapbox-gl-draw'
import 'mapbox-gl/dist/mapbox-gl.css'
import '@mapbox/mapbox-gl-draw/dist/mapbox-gl-draw.css'
import { MAPBOX_TOKEN, STRUCTURE_PRESET_NAMES, STRUCTURE_COLORS } from '../constants'

mapboxgl.accessToken = MAPBOX_TOKEN

// Default San Diego center
const DEFAULT_CENTER = [-117.1611, 32.7157]
const DEFAULT_ZOOM = 10

export default function MapView({
  coordinates,
  structures,
  selectedStructureId,
  onStructureSelect,
  onStructureAdd,
  onStructureRemove,
}) {
  const mapContainer = useRef(null)
  const map = useRef(null)
  const draw = useRef(null)
  const structuresRef = useRef(structures)

  const [namingFeatureId, setNamingFeatureId] = useState(null)
  const [pendingName, setPendingName] = useState('Main Dwelling')
  const [mapReady, setMapReady] = useState(false)

  // Keep ref in sync
  useEffect(() => { structuresRef.current = structures }, [structures])

  // Init map once
  useEffect(() => {
    if (map.current) return

    map.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: 'mapbox://styles/mapbox/satellite-streets-v12',
      center: DEFAULT_CENTER,
      zoom: DEFAULT_ZOOM,
    })

    map.current.addControl(new mapboxgl.NavigationControl({ showCompass: false }), 'top-right')
    map.current.addControl(new mapboxgl.ScaleControl({ unit: 'imperial' }), 'bottom-right')

    draw.current = new MapboxDraw({
      displayControlsDefault: false,
      controls: { polygon: true, trash: true },
      defaultMode: 'simple_select',
      styles: drawStyles(),
    })

    map.current.addControl(draw.current, 'top-left')

    map.current.on('load', () => setMapReady(true))

    map.current.on('draw.create', (e) => {
      const feature = e.features[0]
      // Auto-suggest next name based on existing structures
      const existing = structuresRef.current.map(s => s.name)
      const suggestion =
        STRUCTURE_PRESET_NAMES.find(n => !existing.includes(n)) || 'Structure'
      setPendingName(suggestion)
      setNamingFeatureId(feature.id)
    })

    map.current.on('draw.delete', (e) => {
      e.features.forEach((f) => {
        const match = structuresRef.current.find(s => s.featureId === f.id)
        if (match) onStructureRemove(match.id)
      })
    })

    return () => {
      if (map.current) {
        map.current.remove()
        map.current = null
      }
    }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  // Fly to address coordinates
  useEffect(() => {
    if (map.current && coordinates && mapReady) {
      map.current.flyTo({ center: coordinates, zoom: 19, duration: 1800 })
    }
  }, [coordinates, mapReady])

  const confirmName = () => {
    if (!namingFeatureId || !pendingName.trim()) return
    const structureIndex = structuresRef.current.length
    const structure = {
      id: `s_${Date.now()}`,
      featureId: namingFeatureId,
      name: pendingName.trim(),
      color: STRUCTURE_COLORS[structureIndex % STRUCTURE_COLORS.length],
      findings: [],
    }
    onStructureAdd(structure)
    setNamingFeatureId(null)
    setPendingName('Main Dwelling')
  }

  const cancelNaming = () => {
    if (draw.current && namingFeatureId) draw.current.delete(namingFeatureId)
    setNamingFeatureId(null)
  }

  return (
    <div className="mx-4 mt-4">
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-sm font-bold text-gray-700 uppercase tracking-wide">
          Property Map
        </h2>
        <span className="text-xs text-gray-400 italic">
          Tap polygon tool → trace roofline
        </span>
      </div>

      <div
        className="relative rounded-2xl overflow-hidden border-2 border-gray-200 shadow-sm"
        style={{ height: 320 }}
      >
        <div ref={mapContainer} className="w-full h-full" />

        {/* Structure color legend */}
        {structures.length > 0 && (
          <div className="absolute bottom-8 left-2 flex flex-col gap-1 pointer-events-none">
            {structures.map((s) => (
              <div
                key={s.id}
                className="flex items-center gap-1 bg-black/60 rounded-full px-2 py-0.5"
              >
                <div
                  className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                  style={{ backgroundColor: s.color }}
                />
                <span className="text-white text-xs font-medium">{s.name}</span>
              </div>
            ))}
          </div>
        )}

        {/* Naming overlay */}
        {namingFeatureId && (
          <div className="absolute inset-0 bg-black/60 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl p-5 w-full max-w-xs shadow-xl">
              <h3 className="font-bold text-gray-800 text-base mb-1">Name this structure</h3>
              <p className="text-xs text-gray-500 mb-3">Select a preset or type a custom name</p>

              <div className="grid grid-cols-2 gap-2 mb-3">
                {STRUCTURE_PRESET_NAMES.map((name) => (
                  <button
                    key={name}
                    onClick={() => setPendingName(name)}
                    className={`text-sm py-2 px-2 rounded-xl border font-medium transition-colors ${
                      pendingName === name
                        ? 'bg-[#1B2D4F] text-white border-[#1B2D4F]'
                        : 'border-gray-200 text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    {name}
                  </button>
                ))}
              </div>

              <input
                type="text"
                value={pendingName}
                onChange={(e) => setPendingName(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && confirmName()}
                className="w-full border border-gray-300 rounded-xl px-3 py-2 text-sm mb-4 focus:outline-none focus:ring-2 focus:ring-[#1B2D4F]/30"
                placeholder="Custom name..."
              />

              <div className="flex gap-2">
                <button
                  onClick={cancelNaming}
                  className="flex-1 py-2.5 border border-gray-200 rounded-xl text-sm text-gray-600 font-medium"
                >
                  Cancel
                </button>
                <button
                  onClick={confirmName}
                  disabled={!pendingName.trim()}
                  className="flex-1 py-2.5 bg-[#1B2D4F] text-white rounded-xl text-sm font-bold disabled:opacity-40"
                >
                  Save Structure
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      <p className="text-xs text-gray-400 mt-1.5 text-center">
        Use the draw tool (top-left) to trace each structure's roofline · Trash icon removes last polygon
      </p>
    </div>
  )
}

// Custom MapboxDraw styles — clean white/navy
function drawStyles() {
  return [
    {
      id: 'gl-draw-polygon-fill-inactive',
      type: 'fill',
      filter: ['all', ['==', 'active', 'false'], ['==', '$type', 'Polygon'], ['!=', 'mode', 'static']],
      paint: { 'fill-color': '#3B82F6', 'fill-outline-color': '#3B82F6', 'fill-opacity': 0.25 },
    },
    {
      id: 'gl-draw-polygon-fill-active',
      type: 'fill',
      filter: ['all', ['==', 'active', 'true'], ['==', '$type', 'Polygon']],
      paint: { 'fill-color': '#10B981', 'fill-outline-color': '#10B981', 'fill-opacity': 0.35 },
    },
    {
      id: 'gl-draw-polygon-midpoint',
      type: 'circle',
      filter: ['all', ['==', '$type', 'Point'], ['==', 'meta', 'midpoint']],
      paint: { 'circle-radius': 4, 'circle-color': '#ffffff', 'circle-stroke-color': '#3B82F6', 'circle-stroke-width': 2 },
    },
    {
      id: 'gl-draw-polygon-stroke-inactive',
      type: 'line',
      filter: ['all', ['==', 'active', 'false'], ['==', '$type', 'Polygon'], ['!=', 'mode', 'static']],
      layout: { 'line-cap': 'round', 'line-join': 'round' },
      paint: { 'line-color': '#3B82F6', 'line-width': 2.5 },
    },
    {
      id: 'gl-draw-polygon-stroke-active',
      type: 'line',
      filter: ['all', ['==', 'active', 'true'], ['==', '$type', 'Polygon']],
      layout: { 'line-cap': 'round', 'line-join': 'round' },
      paint: { 'line-color': '#10B981', 'line-dasharray': [0.2, 2], 'line-width': 3 },
    },
    {
      id: 'gl-draw-line-inactive',
      type: 'line',
      filter: ['all', ['==', 'active', 'false'], ['==', '$type', 'LineString'], ['!=', 'mode', 'static']],
      layout: { 'line-cap': 'round', 'line-join': 'round' },
      paint: { 'line-color': '#3B82F6', 'line-width': 2.5 },
    },
    {
      id: 'gl-draw-line-active',
      type: 'line',
      filter: ['all', ['==', 'active', 'true'], ['==', '$type', 'LineString']],
      layout: { 'line-cap': 'round', 'line-join': 'round' },
      paint: { 'line-color': '#10B981', 'line-dasharray': [0.2, 2], 'line-width': 3 },
    },
    {
      id: 'gl-draw-polygon-and-line-vertex-stroke-inactive',
      type: 'circle',
      filter: ['all', ['==', 'meta', 'vertex'], ['==', '$type', 'Point'], ['!=', 'mode', 'static']],
      paint: { 'circle-radius': 6, 'circle-color': '#fff' },
    },
    {
      id: 'gl-draw-polygon-and-line-vertex-inactive',
      type: 'circle',
      filter: ['all', ['==', 'meta', 'vertex'], ['==', '$type', 'Point'], ['!=', 'mode', 'static']],
      paint: { 'circle-radius': 4, 'circle-color': '#3B82F6' },
    },
    {
      id: 'gl-draw-point-point-stroke-inactive',
      type: 'circle',
      filter: ['all', ['==', 'active', 'false'], ['==', '$type', 'Point'], ['==', 'meta', 'feature'], ['!=', 'mode', 'static']],
      paint: { 'circle-radius': 6, 'circle-opacity': 1, 'circle-color': '#fff' },
    },
    {
      id: 'gl-draw-point-inactive',
      type: 'circle',
      filter: ['all', ['==', 'active', 'false'], ['==', '$type', 'Point'], ['==', 'meta', 'feature'], ['!=', 'mode', 'static']],
      paint: { 'circle-radius': 4, 'circle-color': '#3B82F6' },
    },
    {
      id: 'gl-draw-point-stroke-active',
      type: 'circle',
      filter: ['all', ['==', '$type', 'Point'], ['==', 'active', 'true'], ['!=', 'meta', 'midpoint']],
      paint: { 'circle-radius': 8, 'circle-color': '#fff' },
    },
    {
      id: 'gl-draw-point-active',
      type: 'circle',
      filter: ['all', ['==', '$type', 'Point'], ['!=', 'meta', 'midpoint'], ['==', 'active', 'true']],
      paint: { 'circle-radius': 5, 'circle-color': '#10B981' },
    },
  ]
}
