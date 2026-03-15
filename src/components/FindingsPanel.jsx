import React, { useState } from 'react'
import { FINDING_CODES, FINDING_SECTIONS, SECTION_CODE_MAP, QUICK_LOCATIONS } from '../constants'

export default function FindingsPanel({ structure, onAddFinding, onRemoveFinding }) {
  const [selectedCode, setSelectedCode] = useState(null)
  const [location, setLocation] = useState('')
  const [notes, setNotes] = useState('')

  const codeMap = Object.fromEntries(FINDING_CODES.map(f => [f.code, f]))

  const selectCode = (code) => {
    setSelectedCode(prev => prev === code ? null : code)
  }

  const addFinding = () => {
    if (!selectedCode) return
    onAddFinding({ code: selectedCode, location: location.trim(), notes: notes.trim() })
    setSelectedCode(null)
    setLocation('')
    setNotes('')
  }

  const selectedDef = selectedCode ? codeMap[selectedCode] : null

  return (
    <div className="mx-4 mt-5">
      {/* Section header */}
      <div className="flex items-center gap-2 mb-3">
        <div
          className="w-3 h-3 rounded-full flex-shrink-0 ring-2 ring-white shadow"
          style={{ backgroundColor: structure.color }}
        />
        <h2 className="text-xs font-bold text-gray-500 uppercase tracking-wider">
          Findings — {structure.name}
        </h2>
      </div>

      <div className="bg-white rounded-2xl border-2 border-gray-100 overflow-hidden">
        {/* Finding code buttons */}
        <div className="p-4 border-b border-gray-100">
          {FINDING_SECTIONS.map((section) => {
            const codes = SECTION_CODE_MAP[section.key]
            return (
              <div key={section.key} className="mb-3 last:mb-0">
                {/* Section label */}
                <div className="flex items-center gap-1.5 mb-1.5">
                  <div className="w-1 h-3 rounded-full" style={{ backgroundColor: section.color }} />
                  <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                    {section.label}
                  </span>
                  <span className="text-[10px] text-gray-300">·</span>
                  <span className="text-[10px] text-gray-400">{section.sublabel}</span>
                </div>

                {/* Code buttons */}
                <div className="flex flex-wrap gap-1.5">
                  {codes.map((code) => {
                    const def = codeMap[code]
                    const isSelected = selectedCode === code
                    return (
                      <button
                        key={code}
                        onClick={() => selectCode(code)}
                        style={{
                          backgroundColor: isSelected ? def.color : def.lightColor,
                          color: isSelected ? '#fff' : def.color,
                          borderColor: def.color,
                        }}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border-2 font-bold text-xs transition-all active:scale-95 shadow-sm"
                      >
                        <span className="text-sm font-extrabold">{code}</span>
                        <span className="font-medium opacity-80">{def.label}</span>
                      </button>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>

        {/* Location + notes (shown when a code is selected) */}
        {selectedDef && (
          <div className="p-4 bg-gray-50 border-b border-gray-100">
            <div className="flex items-center gap-2 mb-3">
              <div
                className="px-2.5 py-1 rounded-full text-white text-xs font-extrabold"
                style={{ backgroundColor: selectedDef.color }}
              >
                {selectedCode}
              </div>
              <span className="text-sm font-medium text-gray-700">{selectedDef.description}</span>
            </div>

            {/* Quick location chips */}
            <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1.5">Location</p>
            <div className="flex flex-wrap gap-1.5 mb-2">
              {QUICK_LOCATIONS.map((loc) => (
                <button
                  key={loc}
                  onClick={() => setLocation(prev => prev === loc ? '' : loc)}
                  className={`text-xs px-2.5 py-1 rounded-full border transition-colors font-medium ${
                    location === loc
                      ? 'bg-[#1B2D4F] text-white border-[#1B2D4F]'
                      : 'border-gray-200 text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  {loc}
                </button>
              ))}
            </div>

            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Or type a specific location…"
              className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-[#1B2D4F]/50 mb-3 bg-white"
            />

            {/* Notes */}
            <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1.5">Notes (optional)</p>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Describe the finding…"
              rows={2}
              className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-[#1B2D4F]/50 resize-none bg-white mb-3"
            />

            <div className="flex gap-2">
              <button
                onClick={() => { setSelectedCode(null); setLocation(''); setNotes('') }}
                className="flex-1 py-2.5 border border-gray-200 rounded-xl text-sm text-gray-500 font-medium"
              >
                Cancel
              </button>
              <button
                onClick={addFinding}
                style={{ backgroundColor: selectedDef.color }}
                className="flex-[2] py-2.5 text-white rounded-xl text-sm font-bold shadow-sm active:opacity-90"
              >
                + Add Finding [{selectedCode}]
              </button>
            </div>
          </div>
        )}

        {/* Existing findings list */}
        {structure.findings.length > 0 && (
          <div className="divide-y divide-gray-50">
            {structure.findings.map((f) => {
              const def = codeMap[f.code]
              return (
                <div key={f.id} className="flex items-start gap-3 px-4 py-3">
                  <div
                    className="flex-shrink-0 px-2 py-0.5 rounded-lg text-white text-xs font-extrabold mt-0.5"
                    style={{ backgroundColor: def?.color || '#6B7280' }}
                  >
                    {f.code}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-gray-800 truncate">{f.location || def?.description || f.code}</p>
                    {f.notes && <p className="text-xs text-gray-500 mt-0.5 line-clamp-2">{f.notes}</p>}
                  </div>
                  <button
                    onClick={() => onRemoveFinding(f.id)}
                    className="flex-shrink-0 p-1 text-gray-300 hover:text-red-500 rounded-lg hover:bg-red-50 transition-colors"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              )
            })}
          </div>
        )}

        {structure.findings.length === 0 && !selectedDef && (
          <div className="px-4 py-5 text-center text-gray-400 text-sm">
            Select a finding code above to get started
          </div>
        )}
      </div>
    </div>
  )
}
