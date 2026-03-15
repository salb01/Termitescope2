import React from 'react'

export default function Header({ inspection, onUpdate, onNew }) {
  const today = new Date().toISOString().split('T')[0]
  const now = new Date().toTimeString().slice(0, 5)

  return (
    <div className="bg-[#1B2D4F] text-white px-4 pt-10 pb-4">
      <div className="flex items-center justify-between mb-3">
        <div>
          <h1 className="text-xl font-bold tracking-tight leading-none">TermiteScope</h1>
          <p className="text-blue-300 text-xs mt-0.5">Termite Inspection Report</p>
        </div>
        <button
          onClick={onNew}
          className="bg-white/10 hover:bg-white/20 active:bg-white/30 text-white text-xs font-semibold px-3 py-1.5 rounded-full border border-white/20 transition-colors"
        >
          + New
        </button>
      </div>

      {/* Date / Time / Inspector row */}
      <div className="grid grid-cols-3 gap-2">
        <div className="bg-white/10 rounded-xl p-2.5">
          <p className="text-blue-300 text-[10px] uppercase tracking-wider mb-1">Date</p>
          <input
            type="date"
            value={inspection.date || today}
            onChange={(e) => onUpdate({ date: e.target.value })}
            className="bg-transparent text-white text-sm font-semibold w-full focus:outline-none"
          />
        </div>
        <div className="bg-white/10 rounded-xl p-2.5">
          <p className="text-blue-300 text-[10px] uppercase tracking-wider mb-1">Time</p>
          <input
            type="time"
            value={inspection.time || now}
            onChange={(e) => onUpdate({ time: e.target.value })}
            className="bg-transparent text-white text-sm font-semibold w-full focus:outline-none"
          />
        </div>
        <div className="bg-white/10 rounded-xl p-2.5">
          <p className="text-blue-300 text-[10px] uppercase tracking-wider mb-1">Inspector</p>
          <input
            type="text"
            value={inspection.inspector || ''}
            onChange={(e) => onUpdate({ inspector: e.target.value })}
            placeholder="Name"
            className="bg-transparent text-white text-sm font-semibold w-full focus:outline-none placeholder:text-white/30"
          />
        </div>
      </div>
    </div>
  )
}
