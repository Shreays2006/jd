export interface Subsidiary {
  id: 'lotus' | 'hitech' | 'ferrocast';
  name: string;
  formerName?: string;
  tagline: string;
  established: string;
  role: string;
  address: string;
  plantHead: string;
  image: string;
  accent: string;
  heroStat: { value: string; label: string };
  highlights: string[];
  sectors: string[];
  oems: string[];
  description: string;
}

export interface MachineCategory {
  code: string;
  name: string;
  fullName: string;
  count: number;
  capability: string;
  specs: string;
}

export interface ProductItem {
  id: string;
  name: string;
  division: string;
  sector: 'Elevators & Escalators' | 'Earthmoving & Mining' | 'Agriculture & Tractors' | 'Foundry Castings' | 'Motors & Transmissions';
  material: string;
  weightOrSize: string;
  summary: string;
  features: string[];
  image: string;
}

export interface QualityInstrument {
  id: string;
  category: 'Metallurgy & Metrology' | 'Digital Sand Testing Lab';
  name: string;
  purpose: string;
  metric: string;
}

export interface LeadershipMember {
  name: string;
  role: string;
  division: string;
  bio: string;
  initials: string;
}

export interface AwardItem {
  title: string;
  authority: string;
  year: string;
  category: string;
}

export interface TimelineMilestone {
  year: string;
  title: string;
  description: string;
}

export const COMPANY_INFO = {
  name: 'JD Group India',
  founded: 1989,
  founder: 'Mr. J. D. Desai',
  location: 'Belagavi (Belgaum), Karnataka, India',
  phone: '+91 9611808001',
  email: 'marketing@jdgroupindia.com',
  website: 'www.jdgroupindia.com',
  hqAddress: '# 592, KIADB Machhe Industrial Area, Machhe, Belagavi - 590014, Karnataka, INDIA',
  mission:
    'Our mission is to provide a wide range of quality products, creative solutions, and superfast on-time delivery of our offerings that helps every business grow.',
  vision:
    'To stand as India’s benchmark integrated engineering conglomerate—uniting automated ferrous metallurgy, multi-axis CNC precision, and indigenous elevator traction technology for global OEMs.',
  keyMetrics: [
    { value: '30+ Years', label: 'Legacy Since 1989', sub: 'Founded by Mr. JD Desai' },
    { value: '10,000 MT/yr', label: 'Foundry Capacity', sub: 'Ductile & Grey Iron' },
    { value: '40+', label: 'CNC Machines', sub: 'VMC, VTL, HMC & SPM' },
    { value: '1M+', label: 'Parts Supplied', sub: '40 kg – 1 Ton Castings' },
  ],
};

export const SUBSIDIARIES: Subsidiary[] = [
  {
    id: 'ferrocast',
    name: 'JD Ferrocast',
    tagline: 'Automated Ductile & Grey Iron Foundry',
    established: '2002 (Modernized)',
    role: 'High-Integrity Ferrous Casting Unit',
    address: '# 592, KIADB Machhe Industrial Area, Machhe, Belagavi - 590014, Karnataka, INDIA',
    plantHead: 'Tarun Tyagi',
    image: '/images/hero-foundry.jpg',
    accent: 'from-amber-500 to-orange-600',
    heroStat: { value: '10,000 MT/yr', label: 'Automated Melting & Moulding Capacity' },
    description:
      'The metallurgical backbone of JD Group. Equipped with a 500 kW Medium Frequency Induction Furnace, a fully automated No-Bake / CO₂ sand plant, and digital sand testing laboratories producing critical castings from 40 kg up to 1,000 kg.',
    highlights: [
      'Ductile Iron (SG Iron) & Grey Iron batch production',
      'Single casting weight capability from 40 kg up to 1 Ton (batch sweet spot 40–700 kg)',
      '500 kW Medium Frequency Induction Furnace & Y-Hanger Shot Blast (500 kg)',
      'Three automated moulding box lines up to 1500 × 1000 × 350 mm',
    ],
    sectors: ['Earthmoving', 'Agriculture & Tractors', 'Elevators', 'Electric Motors', 'Mining'],
    oems: ['Internal Machining Units', 'Global Tier-1 OEMs'],
  },
  {
    id: 'lotus',
    name: 'Lotus Engineering',
    tagline: 'Heavy-Duty Precision CNC Machining',
    established: '1989',
    role: 'Foundational Machining & OEM Component Unit',
    address: '# B95/96, Industrial Estate, Udyambagh, Belgaum – 590008, Karnataka, INDIA',
    plantHead: 'Gajanan Reddekar',
    image: '/images/machining-vmc.jpg',
    accent: 'from-sky-400 to-blue-600',
    heroStat: { value: '40+ Machines', label: 'VMC (4-Axis), VTL, HMC & SPM Fleet' },
    description:
      'Started in 1989 as the founding pillar of JD Group, Lotus Engineering delivers mission-critical precision-machined assemblies for global earthmoving, tractor, construction, automotive, and mining leaders.',
    highlights: [
      '9 × Vertical Machining Centers (VMC) equipped with 4th-Axis indexing',
      '7 × Vertical Turning Lathes (VTL) & 7 × Special Purpose Machines (SPM)',
      '6 × CNC Turning Centers, 2 × HMCs & 2 × Universal Milling Machines',
      'End-to-end raw casting to ready-to-assemble OEM component delivery',
    ],
    sectors: ['Earthmoving & Construction', 'Tractors & Agriculture', 'Mining', 'Automotive'],
    oems: ['Tata Hitachi', 'Kobelco', 'TAFE'],
  },
  {
    id: 'hitech',
    name: 'Hitech Engineering',
    formerName: 'Formerly Universal Transmissions',
    tagline: 'Elevator Traction & Gearless Drive Systems',
    established: '2002',
    role: 'Vertical Transportation Engineering Division',
    address: '# C2 & C3, Sail Stock Yard, Industrial Area, Khanapur Road, Udyambag, Belagavi - 590008, Karnataka, INDIA',
    plantHead: 'Purva Desai',
    image: '/images/gearless-elevator.jpg',
    accent: 'from-emerald-400 to-teal-600',
    heroStat: { value: '30+ Years', label: 'Vertical Mobility Engineering Pedigree' },
    description:
      'Exclusively engineered for the elevator & escalator sector, Hitech Engineering combines dedicated machine shops and clean assembly lines to manufacture indigenous gearless traction motors, geared machines, OSG kits, and grooved sheaves.',
    highlights: [
      'Indigenous Gearless Elevator Traction Motors with Heidenhain encoder sync',
      'Maintenance-free certified electromagnetic brakes & manual brake release',
      'Precision Casting Pulleys (200 mm to 1200 mm) & Belt-Drive Pulleys',
      'Overspeed Governor (OSG) Kits & Traction Geared Machines',
    ],
    sectors: ['Elevators & Escalators', 'Vertical Transportation'],
    oems: ['OTIS', 'Schindler', 'TKE (ThyssenKrupp Elevator)'],
  },
];

export const FOUNDRY_SPECS = [
  { label: 'Annual Melting Capacity', value: '10,000 Tons / Year', detail: 'Continuous batch-controlled ductile & grey iron output' },
  { label: 'Metallurgy Grades', value: 'Ductile Iron & Grey Iron', detail: 'High-nodularity SG iron & structural grey iron alloys' },
  { label: 'Single Casting Weight', value: '40 kg up to 1,000 kg (1 Ton)', detail: 'Heavy structural housings to precision sheaves' },
  { label: 'Induction Furnace', value: '500 kW Medium Frequency', detail: 'Rapid, uniform melt chemistry with spectrometer verification' },
  { label: 'Sand Moulding System', value: 'Automated No-Bake / CO₂', detail: 'High-dimensional repeatability & superior surface finish' },
  { label: 'Shot Blasting Unit', value: 'Y-Hanger Type (500 kg)', detail: 'Uniform surface descaling & stress-relieved finish' },
];

export const MOULDING_BOXES = [
  { code: 'BOX-S1', dimensions: '600 × 600 × 200 mm', application: 'Precision pulleys, brackets, flanges & OSG housings' },
  { code: 'BOX-M2', dimensions: '1000 × 900 × 350 mm', application: 'Tractor axle housings, transmission cases & motor frames' },
  { code: 'BOX-L3', dimensions: '1500 × 1000 × 350 mm', application: 'Heavy earthmoving counterweights, slew rings & 1-Ton castings' },
];

export const MACHINE_PARK: MachineCategory[] = [
  {
    code: 'VMC',
    name: 'Vertical Machining Centers',
    fullName: 'VMC with 4th-Axis Rotary Indexing',
    count: 9,
    capability: 'Multi-face contour milling, precision boring & rigid tapping',
    specs: 'Equipped with 4th-Axis indexing for complex multi-angle OEM housings',
  },
  {
    code: 'VTL',
    name: 'Vertical Turning Lathes',
    fullName: 'Heavy-Duty CNC Vertical Turning Lathes',
    count: 7,
    capability: 'Large-diameter sheave grooving & heavy flanged castings',
    specs: 'Ideal for 200 mm – 1200 mm elevator pulleys & earthmoving hubs',
  },
  {
    code: 'SPM',
    name: 'Special Purpose Machines',
    fullName: 'Dedicated High-Throughput SPM Cells',
    count: 7,
    capability: 'Custom multi-spindle drilling, facing & repetitive OEM batch cycles',
    specs: 'Engineered in-house for cycle-time optimization and zero-defect consistency',
  },
  {
    code: 'TC',
    name: 'CNC Turning Centers',
    fullName: 'High-Speed Precision Turning Centers',
    count: 6,
    capability: 'Concentric shafts, brake drums, bearing housings & precision sleeves',
    specs: 'Tight micron tolerances for Otis, Schindler, TKE & TAFE components',
  },
  {
    code: 'HMC',
    name: 'Horizontal Machining Centres',
    fullName: 'Twin-Pallet Horizontal Machining Centres',
    count: 2,
    capability: 'Deep-bore transmission cases & multi-face heavy housings',
    specs: 'High-rigidity palletized setups for continuous 24/7 OEM production',
  },
  {
    code: 'UMM',
    name: 'Universal Milling Machines',
    fullName: 'Precision Tool-Room & Universal Milling',
    count: 2,
    capability: 'Fixture development, keyway slotting & prototype engineering',
    specs: 'Supports rapid tooling turnaround for Design & Development division',
  },
];

export const PRODUCTS_CATALOG: ProductItem[] = [
  {
    id: 'gearless-traction-motor',
    name: 'Indigenous Gearless Elevator Traction Machines',
    division: 'Hitech Engineering',
    sector: 'Elevators & Escalators',
    material: 'SG Iron Housing + Permanent Magnet Rotor',
    weightOrSize: 'Custom Rated Loads / Low-Noise PM Synchronous',
    summary:
      'Cutting-edge indigenous gearless elevator traction motors engineered for whisper-quiet, energy-efficient vertical mobility.',
    features: [
      'Heidenhain encoder synchronization for ultra-smooth cabin leveling',
      'Maintenance-free certified electromagnetic dual brakes',
      'Integrated manual brake release mechanism for emergency rescue',
      'Compact machine-room-less (MRL) compatible footprint',
    ],
    image: '/images/gearless-elevator.jpg',
  },
  {
    id: 'traction-geared-machines',
    name: 'Traction Geared Machines & OSG Kits',
    division: 'Hitech Engineering',
    sector: 'Elevators & Escalators',
    material: 'High-Grade Grey & Ductile Iron',
    weightOrSize: 'Complete Sub-Assemblies & Safety Governors',
    summary:
      'Precision-assembled geared traction drives and Overspeed Governor (OSG) safety kits trusted by global elevator OEMs.',
    features: [
      '100% tested worm & wheel alignment for vibration-free torque',
      'Precision-calibrated Overspeed Governor (OSG) safety kits',
      'Supplied to OTIS, Schindler, and TKE standards',
    ],
    image: '/images/gearless-elevator.jpg',
  },
  {
    id: 'elevator-pulleys',
    name: 'Casting & Belt-Drive Elevator Pulleys',
    division: 'Hitech Engineering + JD Ferrocast',
    sector: 'Elevators & Escalators',
    material: 'Chilled Grey Iron / Ductile Iron (GG25 / GGG50)',
    weightOrSize: 'Ø 200 mm to Ø 1200 mm',
    summary:
      'Dynamically balanced rope sheaves and belt-drive pulleys machined on dedicated VTLs for zero rope slip and extended cable life.',
    features: [
      'Diameter range spanning 200 mm up to 1200 mm',
      'Custom U-groove, V-groove, and undercut profile machining',
      'Precision dynamic balancing & CMM groove geometry audit',
    ],
    image: '/images/castings-quality.jpg',
  },
  {
    id: 'earthmoving-housings',
    name: 'Earthmoving, Construction & Mining Components',
    division: 'Lotus Engineering + JD Ferrocast',
    sector: 'Earthmoving & Mining',
    material: 'Ductile Iron (SG 400/500/600) & Heavy Grey Iron',
    weightOrSize: '40 kg – 1,000 kg',
    summary:
      'High-impact structural castings, swing frames, hydraulic manifold blocks, and axle housings engineered for extreme mining and excavator duty cycles.',
    features: [
      'Machined on 4-Axis VMCs and twin-pallet HMCs',
      'Pressure tested & ultrasonically/CMM verified',
      'Trusted OEM partner for Tata Hitachi and Kobelco',
    ],
    image: '/images/machining-vmc.jpg',
  },
  {
    id: 'tractor-transmission',
    name: 'Tractor & Agricultural Powertrain Castings',
    division: 'Lotus Engineering + JD Ferrocast',
    sector: 'Agriculture & Tractors',
    material: 'Grey Iron FG 220/260 & SG Iron',
    weightOrSize: '40 kg – 700 kg',
    summary:
      'Heavy-duty transmission cases, differential housings, rear axle trumpets, and hydraulic lift housings for high-horsepower tractors.',
    features: [
      'Automated No-Bake moulding for leak-proof thin-wall sections',
      'Dedicated SPM drilling & boring cells for high volume',
      'Precision-supplied to leading tractor OEMs including TAFE',
    ],
    image: '/images/castings-quality.jpg',
  },
  {
    id: 'motor-industrial-castings',
    name: 'Electric Motor Frames & Custom Industrial Castings',
    division: 'JD Ferrocast',
    sector: 'Motors & Transmissions',
    material: 'Grey Iron & Ductile Iron',
    weightOrSize: 'Box sizes up to 1500 × 1000 × 350 mm',
    summary:
      'Finned motor frames, end-shields, industrial gearbox casings, and heavy automotive brackets cast and finish-machined under one roof.',
    features: [
      'Single-source responsibility from pattern simulation to CNC finish',
      'Spectrometer-certified alloy chemistry on every melt',
      'Y-Hanger shot-blasted & anti-corrosion primed',
    ],
    image: '/images/hero-foundry.jpg',
  },
];

export const QUALITY_LAB_EQUIPMENT: QualityInstrument[] = [
  {
    id: 'spectrometer',
    category: 'Metallurgy & Metrology',
    name: 'Optical Emission Spectrometer (Spectro Meter)',
    purpose: 'Real-time elemental chemical composition analysis of every molten iron heat before pouring.',
    metric: '20+ Elements Verified / Heat',
  },
  {
    id: 'cmm',
    category: 'Metallurgy & Metrology',
    name: 'Coordinate Measuring Machine (CMM)',
    purpose: 'High-precision 3D dimensional, GD&T concentricity, and bore alignment verification.',
    metric: 'Micron-Level 3D Inspection',
  },
  {
    id: 'utm',
    category: 'Metallurgy & Metrology',
    name: 'Universal Testing Machine (UTM)',
    purpose: 'Evaluates tensile strength, yield stress, and percentage elongation on test bars.',
    metric: 'Mechanical Load Certification',
  },
  {
    id: 'image-analyzer',
    category: 'Metallurgy & Metrology',
    name: 'Metallurgical Image Analyzer',
    purpose: 'Microstructure inspection for graphite nodularity percentage, ferrite/pearlite matrix, and flake distribution.',
    metric: 'Nodularity & Matrix Audit',
  },
  {
    id: 'impact-pressure',
    category: 'Metallurgy & Metrology',
    name: 'Impact, Pressure & Hardness Testing',
    purpose: 'Charpy impact toughness, hydraulic pressure leak-testing for housings, and Brinell hardness verification.',
    metric: '100% Critical Batch Check',
  },
  {
    id: 'sand-strength',
    category: 'Digital Sand Testing Lab',
    name: 'Universal Sand Strength & Tensile Attachments',
    purpose: 'Measures green/no-bake compression, shear, and tensile strength of resin-bonded moulds.',
    metric: 'Mould Integrity Control',
  },
  {
    id: 'permeability',
    category: 'Digital Sand Testing Lab',
    name: 'Digital Permeability Meter',
    purpose: 'Ensures optimal gas venting in no-bake moulds to prevent blowholes and gas porosity.',
    metric: 'Zero-Porosity Assurance',
  },
  {
    id: 'sieve-afs',
    category: 'Digital Sand Testing Lab',
    name: 'Sieve Shaker & AFS Grain Size Calculator',
    purpose: 'Tracks silica sand grain fineness number (AFS) and reclaimed sand consistency.',
    metric: 'Precision Surface Finish',
  },
  {
    id: 'core-hardness',
    category: 'Digital Sand Testing Lab',
    name: 'Digital Core Hardness Tester',
    purpose: 'Verifies cured core surface rigidity before mould closing and molten metal pour.',
    metric: 'Dimensional Stability',
  },
];

export const LEADERSHIP_TEAM: LeadershipMember[] = [
  {
    name: 'Mr. J. D. Desai',
    role: 'Founder & Managing Director',
    division: 'JD Group India',
    bio: 'Started from humble beginnings as a foundry supervisor before establishing Lotus Engineering in 1989. Under his visionary leadership, JD Group evolved into a premier multi-plant engineering conglomerate.',
    initials: 'JD',
  },
  {
    name: 'Purva Desai',
    role: 'Plant Head',
    division: 'Hitech Engineering',
    bio: 'Spearheads vertical transportation manufacturing, indigenous gearless elevator motor assembly, and global OEM delivery for OTIS, Schindler, and TKE.',
    initials: 'PD',
  },
  {
    name: 'Tarun Tyagi',
    role: 'Plant Head',
    division: 'JD Ferrocast',
    bio: 'Leads automated No-Bake foundry operations, 10,000 MT annual production planning, and metallurgical process optimization.',
    initials: 'TT',
  },
  {
    name: 'Gajanan Reddekar',
    role: 'Plant Head',
    division: 'Lotus Engineering',
    bio: 'Oversees the 40+ machine CNC park across VMC, VTL, HMC, and SPM lines serving Tata Hitachi, Kobelco, and TAFE.',
    initials: 'GR',
  },
  {
    name: 'Abhay Hattarki',
    role: 'Design & Development Head',
    division: 'Group R&D & Tooling',
    bio: 'Drives rapid pattern simulation, SPM fixture design, new product development (NPD), and indigenous traction motor engineering.',
    initials: 'AH',
  },
  {
    name: 'Chandrakant Angadi',
    role: 'Quality Systems Head',
    division: 'Group Quality & Metrology',
    bio: 'Commands CMM metrology, spectrometer certification, digital sand labs, and zero-defect global OEM quality compliance.',
    initials: 'CA',
  },
  {
    name: 'Guddappa R Daler',
    role: 'Chief General Manager',
    division: 'JD Group Operations',
    bio: 'Directs cross-functional operations, strategic planning, and plant performance across JD Ferrocast, Lotus Engineering, and Hitech Engineering, driving manufacturing excellence and timely global OEM deliveries.',
    initials: 'GD',
  },
];

export const AWARDS: AwardItem[] = [
  {
    title: 'Best Entrepreneur Award',
    authority: 'Government of Karnataka',
    year: 'State Honour',
    category: 'Industrial Leadership',
  },
  {
    title: 'Udyog Shree Award',
    authority: 'Government of Maharashtra',
    year: 'Regional Excellence',
    category: 'Manufacturing Distinction',
  },
  {
    title: 'Quality Excellence Award',
    authority: 'OEM Industry Recognition',
    year: '2022',
    category: 'Zero-Defect Delivery',
  },
  {
    title: 'Best Entrepreneur Award',
    authority: 'Belgaum Small Scale Industries Association',
    year: 'Regional Honour',
    category: 'Enterprise Growth',
  },
  {
    title: 'Active Support for New Development',
    authority: 'OEM Partner Recognition',
    year: 'NPD Excellence',
    category: 'Rapid Prototyping & R&D',
  },
];

export const TIMELINE: TimelineMilestone[] = [
  {
    year: '1989',
    title: 'Foundation of Lotus Engineering',
    description:
      'Mr. J. D. Desai establishes Lotus Engineering in Udyambagh, Belagavi, laying the foundation for precision machining.',
  },
  {
    year: '2002',
    title: 'Expansion into Elevators & Automated Foundry',
    description:
      'Launched Hitech Engineering (formerly Universal Transmissions) for vertical mobility and established JD Ferrocast foundry.',
  },
  {
    year: '2010s',
    title: 'Global OEM Partnerships & 40+ CNC Fleet',
    description:
      'Onboarded global leaders including OTIS, Schindler, TKE, Tata Hitachi, Kobelco, and TAFE with 4-Axis VMCs, VTLs, and CMM inspection.',
  },
  {
    year: '2022–Present',
    title: 'Indigenous Gearless Motors & 10,000 MT Scale',
    description:
      'Modernized automated No-Bake foundry at KIADB Machhe, launched indigenous gearless elevator traction machines, and won the 2022 Quality Excellence Award.',
  },
];

export const OEM_PARTNERS = [
  { name: 'OTIS', sector: 'Global Elevators' },
  { name: 'Schindler', sector: 'Vertical Mobility' },
  { name: 'TKE (ThyssenKrupp)', sector: 'Elevator Systems' },
  { name: 'Tata Hitachi', sector: 'Earthmoving & Mining' },
  { name: 'Kobelco', sector: 'Construction Machinery' },
  { name: 'TAFE', sector: 'Tractors & Agriculture' },
];
