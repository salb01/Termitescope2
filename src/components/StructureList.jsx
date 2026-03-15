import React, { useState } from 'react'

export default function StructureList({ structures, selectedId, onSelect, onRename, onRemove }) {
  const [editingId, setEditingId] = useState(null)
  const [editValue, setEditValue] = useState('')

  if (structures.length === 0) return null

  const startEdit = (s) => {
    setEditingId(s.id)
    setEditValue(s.name)
  }

  const saveEdit = () => {
    if (editValue.trim()) onRename(editingId, editValue.trim())
    setEditingId(null)
  }

  return (
    <div className="mx-4 mt-4">
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-xs font-bold text-gray-500 uppercase tracking-wider">
          Structures ({structures.length})
        </h2>
        <p className="text-xs text-gray-400">Tap to add findings</p>
      </div>

      <div className="flex flex-col gap-2">
        {structures.map((s) => {
          const isSelected = s.id === selectedId
          const findingCount = s.findings.length

          return (
            <div
              key={s.id}
              onClick={() => !editingId && onSelect(s.id)}
              className={`flex items-center gap-3 p-3 rounded-2xl border-2 transition-all cursor-pointer ${
                isSelected
                  ? 'border-[#1B2D4F] bg-[#1B2D4F]/5 shadow-sm'
                  : 'border-gray-100 bg-white hover:border-gray-200'
              }`}
            >
              {/* Color dot */}
              <div
                className="w-3 h-3 rounded-full flex-shrink-0 ring-2 ring-white shadow"
                style={{ backgroundColor: s.color }}
              />

              {/* Name / edit */}
              {editingId === s.id ? (
                <input
                  autoFocus
                  value={editValue}
                  onChange={(e) => setEditValue(e.target.value)}
                  onBlur={saveEdit}
                  onKeyDown={(e) => { if (e.key === 'Enter') saveEdit(); if (e.key === 'Escape') setEditingId(null) }}
                  onClick={(e) => e.stopPropagation()}
                  className="flex-1 text-sm font-semibold border-b border-[#1B2D4F] bg-transparent focus:outline-none"
                />
              ) : (
                <span className={`flex-1 text-sm font-semibold ${isSelected ? 'text-[#1B2D4F]' : 'text-gray-700'}`}>
                  {s.name}
                </span>
              )}

              {/* Finding count badge */}
              {findingCount > 0 && (
                <span className="bg-red-100 text-red-700 text-xs font-bold px-2 py-0.5 rounded-full">
                  {findingCount}
                </span>
              )}
              {findingCount === 0 && (
                <span className="text-gray-300 text-xs">No findings</span>
              )}

              {/* Edit/Delete buttons */}
              <div className="flex gap-1 ml-1" onClick={(e) => e.stopPropagation()}>
                <button
                  onClick={() => startEdit(s)}
                  className="p-1.5 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100"
                  title="Rename"
                >
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                      d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                </button>
                <button
                  onClick={() => onRemove(s.id)}
                  className="p-1.5 text-gray-400 hover:text-red-500 rounded-lg hover:bg-red-50"
                  title="Remove structure"
                >
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                      d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>

              {/* Arrow */}
              {isSelected && (
                <svg className="w-4 h-4 text-[#1B2D4F] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
