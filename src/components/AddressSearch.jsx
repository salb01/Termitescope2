import React, { useState, useRef, useCallback, useEffect } from 'react'
import { MAPBOX_TOKEN } from '../constants'

const GEOCODE_URL = 'https://api.mapbox.com/geocoding/v5/mapbox.places'

export default function AddressSearch({ value, onSelect }) {
  const [query, setQuery] = useState(value || '')
  const [suggestions, setSuggestions] = useState([])
  const [loading, setLoading] = useState(false)
  const [open, setOpen] = useState(false)
  const debounceRef = useRef(null)
  const containerRef = useRef(null)

  // Sync external value changes
  useEffect(() => { setQuery(value || '') }, [value])

  // Close on outside click
  useEffect(() => {
    const handler = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const search = useCallback((q) => {
    if (!q || q.length < 4) { setSuggestions([]); setOpen(false); return }
    clearTimeout(debounceRef.current)
    debounceRef.current = setTimeout(async () => {
      setLoading(true)
      try {
        const url = `${GEOCODE_URL}/${encodeURIComponent(q)}.json?types=address&country=US&limit=5&access_token=${MAPBOX_TOKEN}`
        const res = await fetch(url)
        const data = await res.json()
        if (data.features) {
          setSuggestions(data.features)
          setOpen(true)
        }
      } catch (e) {
        console.warn('Geocoding error:', e)
      } finally {
        setLoading(false)
      }
    }, 300)
  }, [])

  const handleChange = (e) => {
    const q = e.target.value
    setQuery(q)
    search(q)
  }

  const handleSelect = (feature) => {
    const address = feature.place_name
    const [lng, lat] = feature.center
    setQuery(address)
    setSuggestions([])
    setOpen(false)
    onSelect(address, [lng, lat])
  }

  const handleClear = () => {
    setQuery('')
    setSuggestions([])
    setOpen(false)
    onSelect('', null)
  }

  return (
    <div className="mx-4 mt-4" ref={containerRef}>
      <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">
        Property Address
      </label>

      <div className="relative">
        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
        </div>

        <input
          type="text"
          value={query}
          onChange={handleChange}
          onFocus={() => suggestions.length > 0 && setOpen(true)}
          placeholder="Start typing an address…"
          className="w-full pl-9 pr-10 py-3 bg-white border-2 border-gray-200 rounded-2xl text-sm font-medium text-gray-800 placeholder:text-gray-400 focus:outline-none focus:border-[#1B2D4F]/50 transition-colors"
        />

        {/* Loading / clear */}
        <div className="absolute right-3 top-1/2 -translate-y-1/2">
          {loading ? (
            <div className="w-4 h-4 border-2 border-[#1B2D4F] border-t-transparent rounded-full animate-spin" />
          ) : query ? (
            <button onClick={handleClear} className="text-gray-400 hover:text-gray-600 p-0.5">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          ) : null}
        </div>

        {/* Dropdown */}
        {open && suggestions.length > 0 && (
          <div className="absolute z-50 top-full left-0 right-0 mt-1 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
            {suggestions.map((s) => (
              <button
                key={s.id}
                onClick={() => handleSelect(s)}
                className="w-full text-left px-4 py-3 hover:bg-gray-50 active:bg-gray-100 transition-colors border-b last:border-0 border-gray-50"
              >
                <p className="text-sm font-semibold text-gray-800 leading-tight">
                  {s.text}
                </p>
                <p className="text-xs text-gray-500 mt-0.5 truncate">
                  {s.place_name.replace(s.text + ', ', '')}
                </p>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
