import React, { useState } from 'react'
import { FINDING_CODES } from '../constants'

const codeMap = Object.fromEntries(FINDING_CODES.map(f => [f.code, f]))

export default function FindingsSummary({ structures }) {
  const [expanded, setExpanded] = useState(true)
  const totalFindings = structures.reduce((acc, s) => acc + s.findings.length, 0)
  if (totalFindings === 0) return null

  return (
    <div className="mx-4 mt-5">
      <button
        onClick={() => setExpanded(v => !v)}
        className="w-full flex items-center justify-between mb-2"
      >
        <h2 className="text-xs font-bold text-gray-500 uppercase tracking-wider">
          Findings Summary ({totalFindings})
        </h2>
        <svg
          className={`w-4 h-4 text-gray-400 transition-transform ${expanded ? 'rotate-180' : ''}`}
          fill="none" stroke="currentColor" viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {expanded && (
        <div className="bg-white rounded-2xl border-2 border-gray-100 overflow-hidden divide-y divide-gray-50">
          {structures
            .filter(s => s.findings.length > 0)
            .map((s) => (
              <div key={s.id} className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: s.color }} />
                  <span className="text-sm font-bold text-gray-700">{s.name}</span>
                  <span className="ml-auto text-xs text-gray-400">{s.findings.length} finding{s.findings.length !== 1 ? 's' : ''}</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {s.findings.map((f) => {
                    const def = codeMap[f.code]
                    return (
                      <div
                        key={f.id}
                        title={`${def?.description || f.code}${f.location ? ' — ' + f.location : ''}${f.notes ? '\n' + f.notes : ''}`}
                        className="flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-bold"
                        style={{ backgroundColor: def?.lightColor || '#F3F4F6', color: def?.color || '#6B7280' }}
                      >
                        <span className="font-extrabold">{f.code}</span>
                        {f.location && (
                          <span className="font-medium opacity-70 max-w-[80px] truncate">{f.location}</span>
                        )}
                      </div>
                    )
                  })}
                </div>
              </div>
            ))}
        </div>
      )}
    </div>
  )
}
