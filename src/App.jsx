import React, { useState, useCallback } from 'react'
import Header from './components/Header'
import AddressSearch from './components/AddressSearch'
import MapView from './components/MapView'
import StructureList from './components/StructureList'
import FindingsPanel from './components/FindingsPanel'
import FindingsSummary from './components/FindingsSummary'
import ExportBar from './components/ExportBar'
import { saveInspection, loadInspection, archiveInspection } from './utils/storage'

function newInspection() {
  const now = new Date()
  return {
    id: `insp_${Date.now()}`,
    address: '',
    coordinates: null,
    date: now.toISOString().split('T')[0],
    time: now.toTimeString().slice(0, 5),
    inspector: '',
    structures: [],
    notes: '',
    createdAt: now.toISOString(),
  }
}

export default function App() {
  const [inspection, setInspection] = useState(() => loadInspection() || newInspection())
  const [selectedStructureId, setSelectedStructureId] = useState(null)

  const updateInspection = useCallback((updates) => {
    setInspection((prev) => {
      const updated = { ...prev, ...updates }
      saveInspection(updated)
      return updated
    })
  }, [])

  const handleNew = useCallback(() => {
    if (inspection.structures.length > 0 || inspection.address) {
      archiveInspection(inspection)
    }
    const fresh = newInspection()
    saveInspection(fresh)
    setInspection(fresh)
    setSelectedStructureId(null)
  }, [inspection])

  const addStructure = useCallback((structure) => {
    setInspection((prev) => {
      const updated = { ...prev, structures: [...prev.structures, structure] }
      saveInspection(updated)
      return updated
    })
    setSelectedStructureId(structure.id)
  }, [])

  const updateStructure = useCallback((structureId, updates) => {
    setInspection((prev) => {
      const updated = {
        ...prev,
        structures: prev.structures.map((s) =>
          s.id === structureId ? { ...s, ...updates } : s
        ),
      }
      saveInspection(updated)
      return updated
    })
  }, [])

  const removeStructure = useCallback((structureId) => {
    setInspection((prev) => {
      const updated = {
        ...prev,
        structures: prev.structures.filter((s) => s.id !== structureId),
      }
      saveInspection(updated)
      return updated
    })
    setSelectedStructureId((prev) => (prev === structureId ? null : prev))
  }, [])

  const addFinding = useCallback((structureId, finding) => {
    setInspection((prev) => {
      const updated = {
        ...prev,
        structures: prev.structures.map((s) =>
          s.id === structureId
            ? {
                ...s,
                findings: [
                  ...s.findings,
                  { ...finding, id: `f_${Date.now()}`, timestamp: new Date().toISOString() },
                ],
              }
            : s
        ),
      }
      saveInspection(updated)
      return updated
    })
  }, [])

  const removeFinding = useCallback((structureId, findingId) => {
    setInspection((prev) => {
      const updated = {
        ...prev,
        structures: prev.structures.map((s) =>
          s.id === structureId
            ? { ...s, findings: s.findings.filter((f) => f.id !== findingId) }
            : s
        ),
      }
      saveInspection(updated)
      return updated
    })
  }, [])

  const selectedStructure = inspection.structures.find((s) => s.id === selectedStructureId) || null

  return (
    <div className="min-h-screen bg-gray-50 max-w-lg mx-auto relative">
      {/* Header */}
      <Header
        inspection={inspection}
        onUpdate={updateInspection}
        onNew={handleNew}
      />

      {/* Scrollable content */}
      <main className="pb-28 space-y-0">
        {/* Address search */}
        <AddressSearch
          value={inspection.address}
          onSelect={(address, coords) =>
            updateInspection({ address, coordinates: coords })
          }
        />

        {/* Satellite map with draw */}
        <MapView
          coordinates={inspection.coordinates}
          structures={inspection.structures}
          selectedStructureId={selectedStructureId}
          onStructureSelect={setSelectedStructureId}
          onStructureAdd={addStructure}
          onStructureRemove={removeStructure}
        />

        {/* Structures list */}
        <StructureList
          structures={inspection.structures}
          selectedId={selectedStructureId}
          onSelect={setSelectedStructureId}
          onRename={(id, name) => updateStructure(id, { name })}
          onRemove={removeStructure}
        />

        {/* Findings panel (only when a structure is selected) */}
        {selectedStructure ? (
          <FindingsPanel
            structure={selectedStructure}
            onAddFinding={(finding) => addFinding(selectedStructure.id, finding)}
            onRemoveFinding={(findingId) => removeFinding(selectedStructure.id, findingId)}
          />
        ) : inspection.structures.length > 0 ? (
          <div className="mx-4 mt-4 p-4 bg-blue-50 rounded-2xl border-2 border-blue-100 text-center">
            <p className="text-sm text-blue-700 font-medium">
              Tap a structure above to add findings
            </p>
          </div>
        ) : null}

        {/* Findings summary */}
        <FindingsSummary structures={inspection.structures} />

        {/* Inspector notes */}
        <div className="mx-4 mt-5">
          <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">
            Inspector Notes
          </label>
          <textarea
            className="w-full border-2 border-gray-100 bg-white rounded-2xl p-3.5 text-sm resize-none focus:outline-none focus:border-[#1B2D4F]/30 transition-colors"
            rows={3}
            placeholder="General observations, access limitations, recommendations…"
            value={inspection.notes}
            onChange={(e) => updateInspection({ notes: e.target.value })}
          />
        </div>
      </main>

      {/* Sticky bottom bar */}
      <ExportBar inspection={inspection} />
    </div>
  )
}
