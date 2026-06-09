export function WaferBg() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {/* Concentric circles simulating wafer */}
      <svg className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] opacity-[0.04]" viewBox="0 0 800 800">
        {[400, 350, 300, 250, 200, 150, 100, 50].map((r, i) => (
          <circle key={r} cx="400" cy="400" r={r} fill="none" stroke="#48BFE4" strokeWidth="0.5"
            strokeDasharray={i % 2 === 0 ? '4 8' : '2 12'} opacity={1 - i * 0.1} />
        ))}
        {/* Grid lines */}
        {[0, 45, 90, 135].map((angle) => (
          <line key={angle} x1="400" y1="0" x2="400" y2="800"
            stroke="#48BFE4" strokeWidth="0.3"
            transform={`rotate(${angle} 400 400)`} opacity="0.5" />
        ))}
      </svg>
    </div>
  )
}
