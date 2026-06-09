// ============================================================
// 半导体行业 Mock 图片 — 纯 SVG，高质量占位，零外部请求
// ============================================================

export function WaferInspectionLab({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 600 400" className={className} xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="wbg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1a2940"/><stop offset="100%" stopColor="#0d1520"/>
        </linearGradient>
        <radialGradient id="wglow" cx="0.5" cy="0.4" r="0.5">
          <stop offset="0%" stopColor="#48BFE4" stopOpacity="0.15"/><stop offset="100%" stopColor="transparent"/>
        </radialGradient>
      </defs>
      <rect width="600" height="400" fill="url(#wbg)"/>
      <rect width="600" height="400" fill="url(#wglow)"/>
      {/* Wafer on stage */}
      <ellipse cx="280" cy="220" rx="110" ry="110" fill="#0d1a2e" stroke="#48BFE4" strokeWidth="0.8" strokeOpacity="0.3"/>
      <ellipse cx="280" cy="220" rx="80" ry="80" fill="none" stroke="#48BFE4" strokeWidth="0.4" strokeOpacity="0.15"/>
      <ellipse cx="280" cy="220" rx="50" ry="50" fill="none" stroke="#71B941" strokeWidth="0.4" strokeOpacity="0.15"/>
      {/* Grid pattern on wafer */}
      {[0,15,30,45,60].map(deg => (
        <line key={deg} x1="280" y1="110" x2="280" y2="330" stroke="#48BFE4" strokeWidth="0.3" strokeOpacity="0.1"
          transform={`rotate(${deg} 280 220)`} />
      ))}
      {/* Inspection arm */}
      <rect x="380" y="60" width="6" height="180" rx="3" fill="#334155" stroke="#475569" strokeWidth="0.5"/>
      <rect x="383" y="85" width="4" height="40" rx="2" fill="#48BFE4" fillOpacity="0.3"/>
      <circle cx="383" cy="95" r="3" fill="#48BFE4" fillOpacity="0.6"/>
      {/* Magnified view */}
      <rect x="440" y="60" width="130" height="110" rx="8" fill="#0f172a" stroke="#334155" strokeWidth="0.5"/>
      <rect x="450" y="70" width="110" height="90" rx="4" fill="#0d1a2e" stroke="#48BFE4" strokeWidth="0.5" strokeOpacity="0.3"/>
      {/* Grid in magnifier */}
      {Array.from({length:6}).map((_,i) => (
        <line key={`h${i}`} x1="450" y1={75+i*16} x2="560" y2={75+i*16} stroke="#48BFE4" strokeWidth="0.2" strokeOpacity="0.2"/>
      ))}
      {Array.from({length:8}).map((_,i) => (
        <line key={`v${i}`} x1={450+i*15} y1="70" x2={450+i*15} y2="160" stroke="#48BFE4" strokeWidth="0.2" strokeOpacity="0.2"/>
      ))}
      <rect x="495" y="100" width="20" height="20" rx="2" fill="#71B941" fillOpacity="0.2" stroke="#71B941" strokeWidth="0.8"/>
      {/* Data overlays */}
      <text x="520" y="200" fill="#48BFE4" fontSize="9" fontFamily="monospace" opacity="0.6">Bond Wire OK</text>
      <text x="520" y="215" fill="#64748b" fontSize="8" fontFamily="monospace" opacity="0.5">Mag: 500x</text>
      {/* Bottom bar */}
      <rect x="40" y="340" width="520" height="1" fill="#48BFE4" fillOpacity="0.08"/>
      <text x="300" y="370" textAnchor="middle" fill="#64748b" fontSize="10" fontFamily="monospace">ISO 9001:2015 Certified Inspection Lab</text>
    </svg>
  )
}

export function GlobalSupplyChain({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 600 400" className={className} xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="gbg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0d1520"/><stop offset="100%" stopColor="#152238"/>
        </linearGradient>
      </defs>
      <rect width="600" height="400" fill="url(#gbg)"/>
      {/* Earth approximation */}
      <ellipse cx="300" cy="220" rx="200" ry="160" fill="none" stroke="#48BFE4" strokeWidth="0.4" strokeOpacity="0.15"/>
      <ellipse cx="300" cy="220" rx="160" ry="120" fill="none" stroke="#48BFE4" strokeWidth="0.3" strokeOpacity="0.1"/>
      {/* Lat lines */}
      {[100,160,220,280,340].map(y => (
        <line key={y} x1="100" y1={y} x2="500" y2={y} stroke="#334155" strokeWidth="0.3" strokeOpacity="0.3"/>
      ))}
      {/* Nodes */}
      {[
        {x:420,y:160,color:'#48BFE4',label:'Shenzhen'},
        {x:440,y:180,color:'#71B941',label:'Hong Kong'},
        {x:400,y:230,color:'#D6DB30',label:'Singapore'},
        {x:250,y:120,color:'#C7924B',label:'Munich'},
        {x:180,y:200,color:'#48BFE4',label:'San Jose'},
        {x:480,y:170,color:'#71B941',label:'Taipei'},
        {x:500,y:160,color:'#D6DB30',label:'Seoul'},
        {x:510,y:200,color:'#C7924B',label:'Tokyo'},
      ].map((node,i) => (
        <g key={i}>
          <line x1="300" y1="220" x2={node.x} y2={node.y} stroke={node.color} strokeWidth="0.5" strokeOpacity="0.15" strokeDasharray="3 5"/>
          <circle cx={node.x} cy={node.y} r="3" fill={node.color} fillOpacity="0.3" stroke={node.color} strokeWidth="0.8"/>
          <circle cx={node.x} cy={node.y} r="6" fill="none" stroke={node.color} strokeWidth="0.3" strokeOpacity="0.2"/>
          <text x={node.x} y={node.y-7} textAnchor="middle" fill={node.color} fontSize="7" fontFamily="monospace" opacity="0.6">{node.label}</text>
        </g>
      ))}
      {/* Animated shipping routes */}
      {[
        {x1:300,y1:220,x2:420,y2:160},{x1:300,y1:220,x2:400,y2:230},{x1:300,y1:220,x2:250,y2:120}
      ].map((r,i) => (
        <line key={i} x1={r.x1} y1={r.y1} x2={r.x2} y2={r.y2} stroke="#48BFE4" strokeWidth="0.6" strokeOpacity="0.25">
          <animate attributeName="stroke-dashoffset" from="200" to="0" dur={`${3+i}s`} repeatCount="indefinite"/>
        </line>
      ))}
      <text x="300" y="370" textAnchor="middle" fill="#64748b" fontSize="10" fontFamily="monospace">500+ Supplier Network · 10 Global Hubs</text>
    </svg>
  )
}

export function ComponentWarehouse({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 600 400" className={className} xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="cbg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1a2a3a"/><stop offset="100%" stopColor="#0d1520"/>
        </linearGradient>
      </defs>
      <rect width="600" height="400" fill="url(#cbg)"/>
      {/* Warehouse shelves */}
      {[0,1,2,3].map(row => (
        <g key={row}>
          <rect x="30" y={80+row*80} width="540" height="68" rx="4" fill="#0f1a2a" stroke="#1e293b" strokeWidth="0.5"/>
          <line x1="30" y1={114+row*80} x2="570" y2={114+row*80} stroke="#1e293b" strokeWidth="0.5"/>
          {/* Component reels */}
          {Array.from({length:8}).map((_,c) => (
            <g key={c}>
              <circle cx={60+c*68} cy={100+row*80} r="10" fill={['#48BFE4','#71B941','#D6DB30','#1676B9','#C7924B'][(row+c)%5]} fillOpacity="0.12" stroke={['#48BFE4','#71B941','#D6DB30','#1676B9','#C7924B'][(row+c)%5]} strokeWidth="0.8" strokeOpacity="0.3"/>
              <rect x={55+c*68} y={116+row*80} width="10" height="8" rx="1" fill={['#48BFE4','#71B941','#D6DB30','#1676B9','#C7924B'][(row+c)%5]} fillOpacity="0.2"/>
            </g>
          ))}
        </g>
      ))}
      {/* ESD label */}
      <rect x="30" y="20" width="100" height="24" rx="4" fill="#D6DB30" fillOpacity="0.1" stroke="#D6DB30" strokeWidth="0.5" strokeOpacity="0.3"/>
      <text x="80" y="36" textAnchor="middle" fill="#D6DB30" fontSize="9" fontFamily="monospace" fontWeight="bold">ESD SAFE</text>
      {/* Forklift */}
      <rect x="460" y="350" width="90" height="30" rx="3" fill="#C7924B" fillOpacity="0.15" stroke="#C7924B" strokeWidth="0.5" strokeOpacity="0.2"/>
      <text x="505" y="369" textAnchor="middle" fill="#C7924B" fontSize="8" fontFamily="monospace" opacity="0.6">Staging</text>
      <text x="300" y="385" textAnchor="middle" fill="#64748b" fontSize="10" fontFamily="monospace">Climate-Controlled · 22°C / 35% RH</text>
    </svg>
  )
}

export function TeamPortrait({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 300 400" className={className} xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="tbg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1e293b"/><stop offset="100%" stopColor="#0d1520"/>
        </linearGradient>
      </defs>
      <rect width="300" height="400" rx="16" fill="url(#tbg)"/>
      {/* Head silhouette */}
      <circle cx="150" cy="160" r="55" fill="#334155" fillOpacity="0.3" stroke="#475569" strokeWidth="0.5"/>
      {/* Shoulders */}
      <ellipse cx="150" cy="270" rx="90" ry="70" fill="#334155" fillOpacity="0.2" stroke="#475569" strokeWidth="0.3"/>
      {/* Badge */}
      <rect x="90" y="320" width="120" height="22" rx="4" fill="#48BFE4" fillOpacity="0.1" stroke="#48BFE4" strokeWidth="0.5" strokeOpacity="0.2"/>
      <text x="150" y="335" textAnchor="middle" fill="#48BFE4" fontSize="9" fontFamily="monospace">SENIOR ENGINEER</text>
      <text x="150" y="360" textAnchor="middle" fill="#64748b" fontSize="8" fontFamily="monospace">15+ Years Experience</text>
    </svg>
  )
}

export function CertDocument({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 300" className={className} xmlns="http://www.w3.org/2000/svg">
      <rect width="400" height="300" rx="8" fill="#fafcff" stroke="#e2e8f0" strokeWidth="0.8"/>
      {/* Gold seal */}
      <circle cx="200" cy="100" r="45" fill="none" stroke="#C7924B" strokeWidth="2"/>
      <circle cx="200" cy="100" r="38" fill="none" stroke="#C7924B" strokeWidth="0.8" strokeOpacity="0.4" strokeDasharray="4 4"/>
      <text x="200" y="96" textAnchor="middle" fill="#C7924B" fontSize="11" fontFamily="monospace" fontWeight="bold">CERTIFIED</text>
      <text x="200" y="112" textAnchor="middle" fill="#C7924B" fontSize="8" fontFamily="monospace">ISO 9001:2015</text>
      {/* Lines */}
      {[170,190,210,230,250,270].map((y,i) => (
        <rect key={y} x={80} y={y} width={240} height={3} rx="1.5" fill="#e2e8f0" opacity={1-i*0.12}/>
      ))}
      <rect x="120" y="170" width="160" height="3" rx="1.5" fill="#cbd5e1"/>
      <rect x="80" y="270" width="240" height="1" fill="#e2e8f0"/>
      <text x="200" y="290" textAnchor="middle" fill="#94a3b8" fontSize="7" fontFamily="monospace">QMS-2025-REACH-001</text>
    </svg>
  )
}
