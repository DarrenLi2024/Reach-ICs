// ============================================================
// REACH IC Website — Mock Data
// 所有数据集中管理，便于后续替换为 CMS/API
// ============================================================

// ---- 导航 ----
export const navigation = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Products', href: '/products' },
  { label: 'Quality', href: '/quality' },
  { label: 'Contact', href: '/contact' },
] as const

// ---- 核心数据 ----
export const companyFoundedYear = 2025

export const trustStats = [
  { label: 'Founded', value: companyFoundedYear },
  { label: 'Clients Served', value: 300, suffix: '+' },
  { label: 'Manufacturer Partners', value: 500, suffix: '+' },
  { label: 'Countries Served', value: 30, suffix: '+' },
]

// ---- 核心能力 ----
export const capabilities = [
  {
    title: 'Global Sourcing Network',
    desc: 'Access to 500+ authorized manufacturers across Asia, Europe, and Americas. We locate parts others cannot find.',
    icon: 'Globe',
    color: 'cyan' as const,
  },
  {
    title: 'Shortage & Obsolete Parts',
    desc: 'Specialized in end-of-life (EOL) and hard-to-find components. We maintain relationships with legacy suppliers worldwide.',
    icon: 'AlertTriangle',
    color: 'yellow' as const,
  },
  {
    title: 'BOM Cost Optimization',
    desc: 'Our AI-powered BOM analysis identifies cost-saving alternatives without compromising quality or lead times.',
    icon: 'BarChart3',
    color: 'green' as const,
  },
  {
    title: 'Quality Assurance',
    desc: 'ISO 9001 certified inspection lab with X-Ray, decapsulation, and functional testing capabilities.',
    icon: 'ShieldCheck',
    color: 'cyan' as const,
  },
  {
    title: 'Supply Chain Financing',
    desc: 'Flexible payment terms and inventory management programs to optimize your working capital.',
    icon: 'Landmark',
    color: 'gold' as const,
  },
  {
    title: 'Technical Consultation',
    desc: 'Senior engineers provide cross-reference analysis, alternative sourcing, and design-in support.',
    icon: 'Lightbulb',
    color: 'green' as const,
  },
]

// ---- 产品线 ----
export const productCategories = [
  {
    name: 'Power Supply ICs',
    icon: 'Zap',
    brands: ['TI', 'MPS', 'Infineon', 'ON Semi'],
    stock: 14580,
    slug: 'power-supply',
  },
  {
    name: 'Industrial Instruments',
    icon: 'Gauge',
    brands: ['ADI', 'Maxim', 'ST', 'TI'],
    stock: 8920,
    slug: 'industrial-instruments',
  },
  {
    name: 'Motion Control',
    icon: 'Cog',
    brands: ['Trinamic', 'Allegro', 'ST', 'TI'],
    stock: 6340,
    slug: 'motion-control',
  },
  {
    name: 'Industrial Automation',
    icon: 'Factory',
    brands: ['NXP', 'Renesas', 'Microchip', 'Infineon'],
    stock: 11200,
    slug: 'industrial-automation',
  },
  {
    name: 'Smart Home',
    icon: 'Home',
    brands: ['Espressif', 'Nordic', 'Silicon Labs', 'TI'],
    stock: 7890,
    slug: 'smart-home',
  },
  {
    name: 'Auto Infotainment',
    icon: 'Car',
    brands: ['NXP', 'Qualcomm', 'TI', 'ST'],
    stock: 5230,
    slug: 'auto-infotainment',
  },
  {
    name: 'Medical Systems',
    icon: 'HeartPulse',
    brands: ['Analog Devices', 'TI', 'ST', 'TE Connectivity'],
    stock: 4670,
    slug: 'medical-systems',
  },
  {
    name: 'Smart City & IoT',
    icon: 'Building2',
    brands: ['ST', 'Microchip', 'NXP', 'Murata'],
    stock: 9540,
    slug: 'smart-city',
  },
]

// ---- 合作品牌 ----
export const partnerBrands = [
  { name: 'Texas Instruments', asset: 'texas-instruments' },
  { name: 'Analog Devices', asset: 'analog-devices' },
  { name: 'STMicroelectronics', asset: 'stmicroelectronics' },
  { name: 'Infineon', asset: 'infineon' },
  { name: 'NXP Semiconductors', asset: 'nxp-semiconductors' },
  { name: 'ON Semiconductor', asset: 'on-semiconductor' },
  { name: 'Microchip', asset: 'microchip' },
  { name: 'Renesas', asset: 'renesas' },
  { name: 'Murata', asset: 'murata' },
  { name: 'TDK', asset: 'tdk' },
  { name: 'TE Connectivity', asset: 'te-connectivity' },
  { name: 'Molex', asset: 'molex' },
  { name: 'Vishay', asset: 'vishay' },
  { name: 'Broadcom', asset: 'broadcom' },
  { name: 'Intel', asset: 'intel' },
  { name: 'Samsung', asset: 'samsung' },
  { name: 'Qualcomm', asset: 'qualcomm' },
  { name: 'Nordic Semiconductor', asset: 'nordic-semiconductor' },
  { name: 'Espressif', asset: 'espressif' },
  { name: 'Silicon Labs', asset: 'silicon-labs' },
]

// ---- 品质管控流程 ----
export const qualitySteps = [
  {
    step: 1,
    title: 'Supplier Vetting',
    desc: 'Rigorous audit of supplier credentials, financial stability, and trading history before onboarding.',
    icon: 'SearchCheck',
  },
  {
    step: 2,
    title: 'Visual Inspection',
    desc: 'High-magnification microscope inspection for package integrity, marking consistency, and lead condition.',
    icon: 'ScanEye',
  },
  {
    step: 3,
    title: 'X-Ray Analysis',
    desc: 'Internal bond wire and die inspection to detect counterfeit or refurbished components.',
    icon: 'Radio',
  },
  {
    step: 4,
    title: 'Decapsulation Testing',
    desc: 'Chemical decap and die verification against manufacturer reference for authenticity confirmation.',
    icon: 'FlaskConical',
  },
  {
    step: 5,
    title: 'Functional Testing',
    desc: 'Full temperature range parametric testing matched to manufacturer datasheet specifications.',
    icon: 'TestTubeDiagonal',
  },
  {
    step: 6,
    title: 'ESD-Safe Packaging',
    desc: 'Moisture-barrier bags with desiccant and humidity indicator, ESD-safe handling throughout.',
    icon: 'PackageCheck',
  },
]

// ---- 行业解决方案 ----
export const industrySolutions = [
  {
    title: 'Automotive Electronics',
    desc: 'AEC-Q100 qualified components with full traceability. IATF 16949-aligned supply chain for EV, ADAS, and infotainment.',
    icon: 'Car',
    compliance: 'IATF 16949 ready',
  },
  {
    title: 'Industrial Control',
    desc: 'Long-lifecycle components with 10+ year availability guarantees. Ruggedized parts for harsh environments.',
    icon: 'Factory',
    compliance: 'ISO 9001',
  },
  {
    title: 'Medical Devices',
    desc: 'ISO 13485-compliant sourcing with change notification and form-fit-function replacement guarantees.',
    icon: 'Stethoscope',
    compliance: 'ISO 13485',
  },
  {
    title: 'Consumer Electronics',
    desc: 'Cost-optimized BOM with aggressive lead times. Design-win support from prototyping through mass production.',
    icon: 'Smartphone',
    compliance: 'RoHS / REACH',
  },
  {
    title: 'Energy & Power',
    desc: 'High-reliability SiC and GaN components for renewable energy, EV charging, and grid infrastructure.',
    icon: 'BatteryCharging',
    compliance: 'UL / IEC',
  },
  {
    title: 'Telecom & 5G',
    desc: 'RF and high-speed components for base stations, networking equipment, and fiber-optic infrastructure.',
    icon: 'RadioTower',
    compliance: 'ITU / 3GPP',
  },
]

// ---- 热销物料 (Top 10) ----
export const hotParts = [
  { partNumber: 'STM32F407VGT6', brand: 'STMicroelectronics', stock: 28500, leadTime: 'In Stock', category: 'MCU' },
  { partNumber: 'TMS320F28335PGFA', brand: 'Texas Instruments', stock: 12300, leadTime: '1-2 Weeks', category: 'DSP' },
  { partNumber: 'EP4CE22F17C8N', brand: 'Intel/Altera', stock: 8900, leadTime: 'In Stock', category: 'FPGA' },
  { partNumber: 'AD7606BSTZ', brand: 'Analog Devices', stock: 15600, leadTime: 'In Stock', category: 'ADC' },
  { partNumber: 'ISO7240CDWR', brand: 'Texas Instruments', stock: 22300, leadTime: '1-2 Weeks', category: 'Isolator' },
  { partNumber: 'S25FL256SAGMFI001', brand: 'Cypress/Infineon', stock: 7200, leadTime: '2-4 Weeks', category: 'Flash' },
  { partNumber: 'MT41K256M16TW-107:P', brand: 'Micron', stock: 34000, leadTime: 'In Stock', category: 'DRAM' },
  { partNumber: 'LTC6811HG-2#3ZZPBF', brand: 'Analog Devices', stock: 4800, leadTime: '4-8 Weeks', category: 'BMS' },
  { partNumber: 'IRS2092STRPBF', brand: 'Infineon', stock: 19800, leadTime: 'In Stock', category: 'Audio Amp' },
  { partNumber: 'MAX3485EESA+', brand: 'Maxim/Analog', stock: 52000, leadTime: 'In Stock', category: 'Interface' },
]

// ---- 客户评价 ----
export const testimonials = [
  {
    name: 'Michael Chen',
    role: 'VP of Procurement',
    company: 'NovaTech Industries, USA',
    quote: 'REACH IC saved our production line when a critical MCU went EOL. They sourced 50,000 units within 3 weeks when no one else could.',
    rating: 5,
  },
  {
    name: 'Dr. Anna Schmidt',
    role: 'Supply Chain Director',
    company: 'MediTronic GmbH, Germany',
    quote: 'Their ISO 9001 quality process gives us complete confidence. Every batch comes with full traceability documentation — essential for our medical devices.',
    rating: 5,
  },
  {
    name: 'Park Min-jun',
    role: 'R&D Manager',
    company: 'Hanwha Solutions, South Korea',
    quote: 'The BOM cost optimization service reduced our component costs by 18% while maintaining the same specifications. Exceptional technical support.',
    rating: 5,
  },
  {
    name: 'Rajesh Patel',
    role: 'CEO',
    company: 'InnoSys Electronics, India',
    quote: 'As a fast-growing startup, we needed a distributor who understood our pace. REACH IC gave us credit terms and prioritized our urgent orders every time.',
    rating: 5,
  },
  {
    name: 'Carlos Oliveira',
    role: 'Operations Director',
    company: 'TecnoComp Ltda, Brazil',
    quote: 'Navigating Brazil\'s import regulations is complex. REACH IC\'s logistics team handled everything — from customs clearance to last-mile delivery.',
    rating: 5,
  },
]

// ---- 新闻 ----
export const newsArticles = [
  {
    id: '1',
    title: '2026 Semiconductor Supply Chain Outlook: What Buyers Need to Know',
    excerpt: 'Geopolitical shifts, fab capacity expansion, and AI-driven demand are reshaping component availability. Here is what procurement teams should prepare for.',
    date: '2026-05-28',
    category: 'Industry',
    image: null,
  },
  {
    id: '2',
    title: 'REACH IC Achieves ISO 9001:2015 Recertification',
    excerpt: 'Following a rigorous audit, REACH IC has been recertified for ISO 9001:2015, reaffirming our commitment to quality management and customer satisfaction.',
    date: '2026-04-15',
    category: 'Company',
    image: null,
  },
  {
    id: '3',
    title: 'How AI-Driven Demand is Reshaping the IC Distribution Landscape',
    excerpt: 'From GPU shortages to custom ASIC lead time spikes, the AI boom is creating unprecedented dynamics in the electronic components market.',
    date: '2026-03-22',
    category: 'Industry',
    image: null,
  },
  {
    id: '4',
    title: 'Understanding Lead Time Trends for Automotive-Grade MCUs',
    excerpt: 'Automotive MCU lead times have stabilized but remain elevated at 26-38 weeks. Our analysis of the key factors driving this trend.',
    date: '2026-03-10',
    category: 'Technical',
    image: null,
  },
]

// ---- 时间轴 (About) ----
export const timeline = [
  { year: '2025', event: 'REACH IC was founded in Shenzhen, China by Ruby Lee and David Xu — two veterans with deep roots in semiconductor distribution. From day one, the mission was clear: build a nimble, trustworthy alternative to the slow-moving legacy distributors.' },
  { year: '2025', event: 'Within months of launch, the company secured its first major partnerships with leading Asian manufacturers, giving clients direct access to competitive pricing and verified inventory across MCU, FPGA, Memory, and PMIC lines.' },
  { year: '2025', event: 'Achieved ISO 9001:2015 certification and established an in-house quality lab equipped with X-Ray inspection, decapsulation analysis, and functional testing — ensuring every component shipped meets the highest standards.' },
  { year: '2026', event: 'Launched the real-time BOM quoting platform, delivering 24-hour response on complex bills of materials. The proprietary AI matching engine now cross-references millions of parts to find optimal price-availability pairs.' },
  { year: '2026', event: 'Surpassed 300+ active clients across automotive, industrial, medical, and consumer electronics. Expanded warehousing to Hong Kong and built a 500+ manufacturer partner network spanning Asia, Europe, and the Americas.' },
  { year: '2026', event: 'Introduced supply chain financing programs and flexible payment terms, helping clients optimize working capital in an unpredictable market. Added deep expertise in EOL and shortage-component sourcing.' },
]

// ---- 团队成员 ----
export const teamMembers = [
  {
    name: 'Ruby Lee',
    role: 'Founder & CEO',
    bio: '8 years in semiconductor distribution. Former Regional Director at Arrow Electronics Asia.',
  },
  {
    name: 'David Xu',
    role: 'VP of Global Sourcing',
    bio: '15 years of supply chain management. Previously at Avnet and Future Electronics.',
  },
  {
    name: 'Dr. James Liu',
    role: 'Director of Quality',
    bio: 'PhD in Materials Science. 10 years in component reliability testing and failure analysis.',
  },
  {
    name: 'Mia Chen',
    role: 'Head of Operations',
    bio: '8 years in international logistics. Expert in cross-border trade compliance and customs.',
  },
]

// ---- 全球办公室 ----
export const shenzhenOfficeAddress = '#626 HuaYun Building, Futian District, Shenzhen, China'

export const globalOffices = [
  {
    city: 'Shenzhen',
    role: 'Headquarters',
    address: shenzhenOfficeAddress,
    phone: '+86 139 7219 2481',
  },
  {
    city: 'Hong Kong',
    role: 'Asia-Pacific Hub',
    address: '九龍新浦崗太子道東704號新時代工貿商業中心31字樓A24室',
    phone: '+852 2159 3847',
  },

]

// ---- 公司价值观 ----
export const companyValues = [
  {
    title: 'Integrity',
    desc: 'Every component is verified. Every claim is backed by data. Trust is earned through transparency.',
  },
  {
    title: 'Agility',
    desc: 'We move at the speed our clients need. 24-hour quoting, rapid sourcing, and flexible solutions.',
  },
  {
    title: 'Excellence',
    desc: 'ISO 9001 is our baseline, not our ceiling. Continuous improvement drives everything we do.',
  },
  {
    title: 'Partnership',
    desc: 'We succeed when our clients succeed. Long-term relationships matter more than short-term transactions.',
  },
]

// ---- 认证 ----
export const certifications = [
  { name: 'ISO 9001:2015', desc: 'Quality Management Systems' },
  { name: 'ESD S20.20', desc: 'Electrostatic Discharge Control' },
  { name: 'ANSI/ESD S20.20', desc: 'ESD Protection Program' },
  { name: 'RoHS Compliant', desc: 'Restriction of Hazardous Substances' },
  { name: 'REACH Compliant', desc: 'EU Chemical Regulation' },
]

// ---- 新增: 实时库存 Ticker ----
export const inventoryTicker = [
  { part: 'STM32F407VGT6', brand: 'ST', qty: 28500, price: 8.42, change: 2.3, leadTime: 'In Stock' },
  { part: 'TMS320F28335PGFA', brand: 'TI', qty: 12300, price: 18.75, change: -0.8, leadTime: '1-2W' },
  { part: 'EP4CE22F17C8N', brand: 'Intel', qty: 8900, price: 32.10, change: 5.1, leadTime: 'In Stock' },
  { part: 'AD7606BSTZ', brand: 'ADI', qty: 15600, price: 14.90, change: 0.0, leadTime: 'In Stock' },
  { part: 'ISO7240CDWR', brand: 'TI', qty: 22300, price: 3.25, change: -1.5, leadTime: '1-2W' },
  { part: 'S25FL256SAGMFI001', brand: 'Infineon', qty: 7200, price: 4.80, change: 3.7, leadTime: '2-4W' },
  { part: 'MT41K256M16TW-107:P', brand: 'Micron', qty: 34000, price: 5.55, change: 1.2, leadTime: 'In Stock' },
  { part: 'LTC6811HG-2#3ZZPBF', brand: 'ADI', qty: 4800, price: 28.30, change: 6.8, leadTime: '4-8W' },
  { part: 'IRS2092STRPBF', brand: 'Infineon', qty: 19800, price: 2.95, change: -2.1, leadTime: 'In Stock' },
  { part: 'MAX3485EESA+', brand: 'Maxim', qty: 52000, price: 1.45, change: 0.3, leadTime: 'In Stock' },
  { part: 'SN65HVD230DR', brand: 'TI', qty: 41000, price: 1.89, change: 1.1, leadTime: 'In Stock' },
  { part: 'ATmega328P-AU', brand: 'Microchip', qty: 18500, price: 2.30, change: -0.5, leadTime: '1-2W' },
]

// ---- 新增: 供应商全球分布 ----
export interface SupplierNode {
  id: string
  city: string
  country: string
  lat: number
  lng: number
  type: 'hq' | 'warehouse' | 'partner' | 'office'
  suppliers: number
}
export const supplierNodes: SupplierNode[] = [
  { id: 'sz', city: 'Shenzhen', country: 'China', lat: 22.543, lng: 114.058, type: 'hq', suppliers: 280 },
  { id: 'hk', city: 'Hong Kong', country: 'China', lat: 22.319, lng: 114.169, type: 'warehouse', suppliers: 150 },
  { id: 'tw', city: 'Taipei', country: 'Taiwan', lat: 25.033, lng: 121.565, type: 'partner', suppliers: 120 },
  { id: 'kr', city: 'Seoul', country: 'South Korea', lat: 37.566, lng: 126.978, type: 'partner', suppliers: 80 },
  { id: 'jp', city: 'Tokyo', country: 'Japan', lat: 35.676, lng: 139.650, type: 'partner', suppliers: 110 },
  { id: 'us', city: 'San Jose', country: 'USA', lat: 37.338, lng: -121.886, type: 'partner', suppliers: 65 },
  { id: 'my', city: 'Penang', country: 'Malaysia', lat: 5.414, lng: 100.329, type: 'warehouse', suppliers: 55 },
  { id: 'th', city: 'Bangkok', country: 'Thailand', lat: 13.756, lng: 100.502, type: 'partner', suppliers: 40 },
]

// ---- 新增: 市场行情数据 ----
export const marketData = {
  leadTimes: [
    { category: 'MCU', weeks: 18, trend: 'down' as const },
    { category: 'MOSFET', weeks: 12, trend: 'stable' as const },
    { category: 'FPGA', weeks: 28, trend: 'up' as const },
    { category: 'ADC/DAC', weeks: 14, trend: 'down' as const },
    { category: 'Memory', weeks: 10, trend: 'down' as const },
    { category: 'PMIC', weeks: 22, trend: 'up' as const },
    { category: 'Connectors', weeks: 6, trend: 'stable' as const },
    { category: 'Isolators', weeks: 16, trend: 'stable' as const },
  ],
  priceIndex: [
    { month: 'Jan', value: 102.5 },
    { month: 'Feb', value: 103.1 },
    { month: 'Mar', value: 105.8 },
    { month: 'Apr', value: 104.2 },
    { month: 'May', value: 106.9 },
    { month: 'Jun', value: 108.3 },
  ],
  hotCategories: [
    { name: 'Automotive MCU', demand: 92, change: 12 },
    { name: 'GaN FET', demand: 88, change: 25 },
    { name: 'SiC Diode', demand: 85, change: 18 },
    { name: 'Isolated Gate Driver', demand: 78, change: 8 },
    { name: 'BMS AFE', demand: 75, change: 15 },
    { name: 'Automotive Ethernet PHY', demand: 72, change: 22 },
  ],
}

// ---- 新增: 芯片封装类型 ----
export const chipPackages = [
  { type: 'QFN', pins: 48, pitch: '0.5mm', size: '7x7mm', color: '#48BFE4' },
  { type: 'BGA', pins: 256, pitch: '1.0mm', size: '17x17mm', color: '#71B941' },
  { type: 'SOIC', pins: 8, pitch: '1.27mm', size: '4.9x3.9mm', color: '#D6DB30' },
  { type: 'TQFP', pins: 100, pitch: '0.5mm', size: '14x14mm', color: '#C7924B' },
  { type: 'WLCSP', pins: 25, pitch: '0.4mm', size: '2.5x2.5mm', color: '#1676B9' },
  { type: 'LGA', pins: 14, pitch: '0.65mm', size: '3x3mm', color: '#6366F1' },
]
