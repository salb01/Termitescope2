import React, { useState } from 'react'
import { exportToPDF } from '../utils/pdf'
import { FINDING_CODES } from '../constants'

const FINDING_CODES_MAP = Object.fromEntries(FINDING_CODES.map(f => [f.code, f]))

export default function ExportBar({ inspection }) {
  const [exporting, setExporting] = useState(false)
  const [showPreview, setShowPreview] = useState(false)

  const totalFindings = (inspection.structures || []).reduce(
    (acc, s) => acc + (s.findings || []).length, 0
  )
  const structureCount = (inspection.structures || []).length

  const handleExport = async () => {
    setExporting(true)
    try {
      exportToPDF(inspection)
    } catch (e) {
      alert('PDF export failed: ' + e.message)
    } finally {
      setTimeout(() => setExporting(false), 1200)
    }
  }

  return (
    <>
      {/* Sticky bottom bar */}
      <div className="fixed bottom-0 left-0 right-0 z-40">
        <div className="max-w-lg mx-auto">
          <div className="bg-[#1B2D4F] px-4 py-3 flex items-center gap-3">
            {/* Stats */}
            <div className="flex-1 min-w-0">
              <p className="text-white text-xs font-semibold truncate">
                {inspection.address
                  ? inspection.address.split(',')[0]
                  : 'No address set'}
              </p>
              <p className="text-blue-300 text-[10px] mt-0.5">
                {structureCount} structure{structureCount !== 1 ? 's' : ''}
                {' · '}
                {totalFindings} finding{totalFindings !== 1 ? 's' : ''}
              </p>
            </div>

            {/* Preview button */}
            <button
              onClick={() => setShowPreview(true)}
              className="bg-white/10 hover:bg-white/20 text-white text-xs font-semibold px-3 py-2 rounded-xl border border-white/20 transition-colors"
            >
              Preview
            </button>

            {/* Export PDF button */}
            <button
              onClick={handleExport}
              disabled={exporting}
              className="bg-white text-[#1B2D4F] text-xs font-bold px-4 py-2 rounded-xl transition-colors disabled:opacity-60 flex items-center gap-1.5 shadow"
            >
              {exporting ? (
                <>
                  <div className="w-3.5 h-3.5 border-2 border-[#1B2D4F] border-t-transparent rounded-full animate-spin" />
                  Generating…
                </>
              ) : (
                <>
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5}
                      d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Export PDF
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Preview modal */}
      {showPreview && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-end justify-center">
          <div className="max-w-lg w-full bg-white rounded-t-3xl max-h-[85vh] overflow-y-auto">
            <div className="sticky top-0 bg-white px-5 pt-4 pb-3 border-b border-gray-100 flex items-center justify-between">
              <h2 className="font-bold text-gray-800 text-base">Inspection Preview</h2>
              <button
                onClick={() => setShowPreview(false)}
                className="p-1.5 text-gray-400 hover:text-gray-600 rounded-lg"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="px-5 py-4 space-y-4 pb-8">
              {/* Property */}
              <div>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Property</p>
                <p className="font-semibold text-gray-800">{inspection.address || 'Not set'}</p>
                <p className="text-sm text-gray-500 mt-0.5">
                  {inspection.date} · {inspection.time}
                  {inspection.inspector && ` · ${inspection.inspector}`}
                </p>
              </div>

              {/* Structures + findings */}
              {(inspection.structures || []).map((s) => (
                <div key={s.id} className="border border-gray-100 rounded-2xl overflow-hidden">
                  <div className="flex items-center gap-2 px-4 py-2.5 bg-gray-50">
                    <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: s.color }} />
                    <span className="font-bold text-gray-700 text-sm">{s.name}</span>
                    <span className="ml-auto text-xs text-gray-400">{s.findings.length} findings</span>
                  </div>
                  {s.findings.length === 0 ? (
                    <p className="px-4 py-3 text-sm text-gray-400 italic">No findings recorded</p>
                  ) : (
                    <div className="divide-y divide-gray-50">
                      {s.findings.map((f) => (
                        <div key={f.id} className="flex items-start gap-3 px-4 py-2.5">
                          <span
                            className="flex-shrink-0 text-xs font-extrabold px-2 py-0.5 rounded-lg text-white mt-0.5"
                            style={{
                              backgroundColor: (FINDING_CODES_MAP[f.code] || {}).color || '#6B7280'
                            }}
                          >
                            {f.code}
                          </span>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-semibold text-gray-700">
                              {f.location || (FINDING_CODES_MAP[f.code] || {}).description || f.code}
                            </p>
                            {f.notes && <p className="text-xs text-gray-500 mt-0.5">{f.notes}</p>}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              {inspection.notes && (
                <div>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Inspector Notes</p>
                  <p className="text-sm text-gray-700">{inspection.notes}</p>
                </div>
              )}

              <button
                onClick={() => { setShowPreview(false); handleExport() }}
                className="w-full bg-[#1B2D4F] text-white font-bold py-3.5 rounded-2xl text-sm"
              >
                Export as PDF
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

