/**
 * ============================================================================
 * ANUBHUTI GROUP OF COMPANIES — CENTRAL SINGLE SOURCE OF TRUTH
 * ============================================================================
 * Every page, component, contact link, SEO JSON-LD schema, client logo,
 * project gallery, team card, and associate badge reads from this file.
 *
 * RULE: Do NOT hard-code contact details, metrics, or project data inside
 * individual components or pages.
 * ============================================================================
 */
import { publicManifest } from 'virtual:public-manifest';

const FOUNDING_YEAR = 2002;

/**
 * Dynamic calculation of years of experience (24 in 2026).
 */
export function getYearsOfExperience(referenceDate = new Date()) {
  return Math.max(0, referenceDate.getFullYear() - FOUNDING_YEAR);
}

/**
 * Helper to build a prefilled WhatsApp click-to-chat URL.
 */
export function buildWhatsAppUrl(message = '') {
  const digits = String(COMPANY_CONTACT.whatsappNumber || '').replace(/[^\d]/g, '');
  if (!digits) return '#';
  const base = `https://wa.me/${digits}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

/**
 * Resolve the best available image path in /public/images/... without firing
 * broken <img> 404 requests when files have not been uploaded yet.
 */
export function resolveManifestAsset(candidatePaths = [], manifestGroup = []) {
  for (const candidate of candidatePaths) {
    if (!candidate) continue;
    if (manifestGroup.includes(candidate)) return candidate;
  }
  return null;
}

export const COMPANY_PROFILE = {
  groupName: 'Anubhuti Group of Companies',
  constructionName: 'Anubhuti Construction',
  shortName: 'Anubhuti Group',
  establishedYear: FOUNDING_YEAR,
  tagline: 'We Assure Quality, Safety & Reliability',
  type: 'Civil & Electrical Contractor — professionally managed Civil, Mechanical, Electrical & Structural construction firm',
  websiteUrl: 'https://client-v7rz.vercel.app',
  intro:
    'Engaged since 2002 in civil engineering construction work from small to large scale across West Bengal and India. Backed by spirited, experienced, and qualified personnel, modern construction machinery and equipment, and comprehensive in-house engineering and site-work services.',
  turnkeyCapability:
    'Turnkey execution capability enabling rapid mobilization of skilled workers, modern equipment, and technical resources to meet demanding client schedules.',
  aboutStory:
    'Founded in 2002, Anubhuti Construction has grown steadily from small civil assignments to large-scale, multidisciplinary infrastructure across West Bengal and India. Today, Anubhuti Group of Companies operates as a professionally managed Civil, Mechanical, Electrical & Structural construction firm delivering institutional campuses, public-sector banking headquarters, residential complexes, defence housing, and industrial townships with consistent engineering discipline.',
  qualityPolicy:
    'Quality is the cornerstone of our reputation. By combining modern batching and earthwork equipment, experienced project leadership, skilled craftspeople, tested high-grade materials, and continuous on-site supervision, we maintain uniform excellence across every project. Sustained repeat engagements from PSU authorities, corporate institutions, consultants, and architects reflect our commitment to delivering dependable, long-lasting structures.',
  healthAndSafetyPolicy:
    'We are steadfastly committed to maintaining safe, healthy, and disciplined working conditions across all corporate offices and active project sites. Valuing human life above all else, every site enforces structured occupational safety norms, protective gear compliance, equipment inspection protocols, and dedicated safety supervision throughout execution.',
  complianceBadgeText: 'Est. 2002 • Civil, Mechanical, Electrical & Structural Contractor',
};

/**
 * Contact details — THE ONLY source of contact information across the entire site.
 */
export const COMPANY_CONTACT = {
  // Confirmed official WhatsApp messaging number
  whatsappNumber: '918927723599',
  whatsappDisplay: '+91 89277 23599',
  primaryPhone: {
    display: '+91 95648 48969',
    href: 'tel:+919564848969',
  },
  primaryEmail: {
    display: 'anubhuticonstruction24@gmail.com',
    href: 'mailto:anubhuticonstruction24@gmail.com',
  },
  // TODO: [PLACEHOLDER] Confirm official business hours with the client.
  businessHours: {
    isPlaceholder: true,
    summary: 'Office Consultations & Site Visits',
    detail: 'Contact our Durgapur or Kolkata offices by phone, email, or WhatsApp for scheduling and project consultations.',
  },
  // TODO: [PLACEHOLDER] Add verified social media URLs when provided. Entries with empty/null `url` are hidden automatically.
  socialLinks: [
    { id: 'linkedin', label: 'LinkedIn', url: null },
    { id: 'facebook', label: 'Facebook', url: null },
    { id: 'instagram', label: 'Instagram', url: null },
    { id: 'youtube', label: 'YouTube', url: null },
  ],
  offices: [
    {
      id: 'registered',
      label: 'Registered Office',
      shortCity: 'Durgapur (Regd.)',
      address: '18/23, SEPCO Township, B-Zone, Durgapur – 713205, West Bengal',
      contactPerson: null,
      phones: [
        { display: '+91 95648 48969', href: 'tel:+919564848969' },
        { display: '+91 89277 23599', href: 'tel:+918927723599' },
      ],
      emails: [
        { display: 'anubhuticonstruction24@gmail.com', href: 'mailto:anubhuticonstruction24@gmail.com' },
        { display: 'anubhutidurgapur@gmail.com', href: 'mailto:anubhutidurgapur@gmail.com' },
      ],
      mapQuery: '18/23 SEPCO Township B-Zone Durgapur 713205 West Bengal India',
      mapEmbedUrl:
        'https://maps.google.com/maps?q=SEPCO%20Township,%20B-Zone,%20Durgapur,%20West%20Bengal%20713205&t=&z=15&ie=UTF8&iwloc=&output=embed',
    },
    {
      id: 'correspondence',
      label: 'Correspondence Office',
      shortCity: 'Durgapur (Corr.)',
      address: '8/14, SEPCO Township, B-Zone, Durgapur – 713205, West Bengal',
      contactPerson: 'Mr. Umapada Ghatak',
      phones: [{ display: '+91 77976 17888', href: 'tel:+917797617888' }],
      emails: [
        { display: 'anubhuticonstruction24@gmail.com', href: 'mailto:anubhuticonstruction24@gmail.com' },
        { display: 'anubhutidurgapur@gmail.com', href: 'mailto:anubhutidurgapur@gmail.com' },
      ],
      mapQuery: '8/14 SEPCO Township B-Zone Durgapur 713205 West Bengal India',
      mapEmbedUrl:
        'https://maps.google.com/maps?q=SEPCO%20Township,%20B-Zone,%20Durgapur,%20West%20Bengal%20713205&t=&z=15&ie=UTF8&iwloc=&output=embed',
    },
    {
      id: 'kolkata',
      label: 'Kolkata Office',
      shortCity: 'Kolkata',
      address: '6-3D, P S Magnum, Koikhali Bus Terminus, Kolkata – 700052, West Bengal',
      contactPerson: 'Mr. Dipak Kr. Das',
      phones: [{ display: '+91 95317 93758', href: 'tel:+919531793758' }],
      emails: [
        { display: 'partho.anubhuti@gmail.com', href: 'mailto:partho.anubhuti@gmail.com' },
        { display: 'anubhuti.const@gmail.com', href: 'mailto:anubhuti.const@gmail.com' },
      ],
      mapQuery: 'P S Magnum, Kaikhali Bus Terminus, Kolkata 700052, West Bengal, India',
      mapEmbedUrl:
        'https://maps.google.com/maps?q=P%20S%20Magnum,%20Kaikhali,%20Kolkata,%20West%20Bengal%20700052&t=&z=15&ie=UTF8&iwloc=&output=embed',
    },
  ],
};

/**
 * 13 Construction Services (verified from profile)
 */
export const CONSTRUCTION_SERVICES = [
  { id: 'residential-commercial', title: 'Residential & Commercial Complex', iconName: 'Building2' },
  { id: 'industrial-infra', title: 'Industrial Infrastructure', iconName: 'Factory' },
  { id: 'heavy-foundation', title: 'Heavy Equipment & Machinery Foundation', iconName: 'Anvil' },
  { id: 'health-edu-campus', title: 'Infrastructure for Health & Educational Campus', iconName: 'GraduationCap' },
  { id: 'structural-fabrication', title: 'Structural Fabrication & Erection', iconName: 'Hammer' },
  { id: 'design-detail-eng', title: 'Design & Detail Engineering', iconName: 'DraftingCompass' },
  { id: 'electrification', title: 'Electrification (Internal & External)', iconName: 'Zap' },
  { id: 'fire-fighting', title: 'Fire Fighting', iconName: 'Flame' },
  { id: 'hvac', title: 'HVAC', iconName: 'Wind' },
  { id: 'waterproofing', title: 'Structural Waterproofing', iconName: 'Droplets' },
  { id: 'sanitary-plumbing', title: 'Sanitary & Plumbing', iconName: 'Wrench' },
  { id: 'phe-work', title: 'PHE Work', iconName: 'Gauge' },
  { id: 'landscaping', title: 'Landscaping', iconName: 'Trees' },
];

/**
 * Financial Turnover across the last 5 Financial Years (₹ Crore)
 */
export const TURNOVER_DATA = [
  { fy: 'FY 2021–22', amountCr: 20.59 },
  { fy: 'FY 2022–23', amountCr: 47.52 },
  { fy: 'FY 2023–24', amountCr: 37.37 },
  { fy: 'FY 2024–25', amountCr: 73.20 },
  { fy: 'FY 2025–26', amountCr: 67.22 },
];

export const CUMULATIVE_TURNOVER_CR = Number(
  TURNOVER_DATA.reduce((sum, row) => sum + row.amountCr, 0).toFixed(2)
);

/**
 * Verified Clients List
 * Primary Corporate / Institutional Clients (12) + Additional Project Clients (6)
 * Logos resolved automatically from /public/images/clients/<slug>.{svg,png,jpg,webp}
 */
function findClientLogoPath(slug) {
  const extensions = ['svg', 'png', 'webp', 'jpg', 'jpeg', 'avif'];
  const candidates = [];
  for (const ext of extensions) {
    candidates.push(`/images/clients/${slug}.${ext}`);
  }
  for (const ext of extensions) {
    candidates.push(`/assets/clients/${slug}.${ext}`);
  }
  return resolveManifestAsset(candidates, publicManifest.clientLogos || []);
}

export const CORE_CLIENTS = [
  { id: 'sail', name: 'Steel Authority of India Limited (SAIL)', group: 'Primary Client', logo: findClientLogoPath('sail') },
  { id: 'nbcc', name: 'NBCC', group: 'Primary Client', logo: findClientLogoPath('nbcc') },
  { id: 'hscl', name: 'HSCL (Hindustan Steelworks Construction Limited)', group: 'Primary Client', logo: findClientLogoPath('hscl') },
  { id: 'wb-housing', name: 'WB Housing Ltd', group: 'Primary Client', logo: findClientLogoPath('wb-housing') },
  { id: 'wbhidco', name: 'WBHIDCO', group: 'Primary Client', logo: findClientLogoPath('wbhidco') },
  { id: 'webel', name: 'WEBEL', group: 'Primary Client', logo: findClientLogoPath('webel') },
  { id: 'bank-of-india', name: 'Bank of India', group: 'Primary Client', logo: findClientLogoPath('bank-of-india') },
  { id: 'icsi', name: 'ICSI', group: 'Primary Client', logo: findClientLogoPath('icsi') },
  { id: 'subir-engineering', name: 'Subir Engineering', group: 'Primary Client', logo: findClientLogoPath('subir-engineering') },
  { id: 'union-bank', name: 'Union Bank of India', group: 'Primary Client', logo: findClientLogoPath('union-bank') },
  { id: 'csir-cmeri', name: 'CSIR-CMERI', group: 'Primary Client', logo: findClientLogoPath('csir-cmeri') },
  { id: 'rvnl', name: 'RVNL', group: 'Primary Client', logo: findClientLogoPath('rvnl') },
];

export const PROJECT_CLIENTS = [
  { id: 'sewpl', name: 'SEWPL', group: 'Project Client', logo: findClientLogoPath('sewpl') },
  { id: 'hscc', name: 'HSCC (India) Ltd', group: 'Project Client', logo: findClientLogoPath('hscc') },
  { id: 'kmv-projects', name: 'KMV Projects Ltd', group: 'Project Client', logo: findClientLogoPath('kmv-projects') },
  { id: 'sri-aurobindo', name: 'Sri Aurobindo Institute of Culture', group: 'Project Client', logo: findClientLogoPath('sri-aurobindo') },
  { id: 'future-foundation', name: 'The Future Foundation School Trust', group: 'Project Client', logo: findClientLogoPath('future-foundation') },
  { id: 'aambani-housing', name: 'Aambani Housing Development Project', group: 'Project Client', logo: findClientLogoPath('aambani-housing') },
];

export const ALL_CONSTRUCTION_CLIENTS = [...CORE_CLIENTS, ...PROJECT_CLIENTS];

/**
 * 33 Associate / Brand Partners (spellings corrected per master spec)
 */
export const ASSOCIATES = [
  'ArcelorMittal',
  'Prism Johnson',
  'ACC',
  'Tata',
  'UltraTech',
  'RDC',
  'Godrej',
  'Armstrong',
  'Hitachi',
  'Hafele',
  'Johnson Lifts',
  'Tata Pravesh',
  'Fosroc',
  'Berger',
  'Nyflex',
  'Saint-Gobain',
  'F.G. Glass (Pilkington)',
  'SAIL',
  'Finolex',
  'Jaguar',
  'Roca',
  'L&T',
  'Kajaria',
  'Green Ply',
  'Century',
  'Schindler',
  'Kone',
  'Sintex',
  'Duroplast',
  'Fenesta',
  'Supreme',
  'Jakson',
  'RAK',
];

/**
 * 7 Specialist Partners
 * NOTE: Interior Decoration lists Gleam Creation at the Group/Construction level.
 * Confirm before displaying Gleam Creation on the standalone /interiors division page.
 */
export const SPECIALIST_PARTNERS = [
  { role: 'Electrical', partner: 'In-house facility and capability' },
  { role: 'Architect', partner: 'Aakrit' },
  { role: 'Fire', partner: 'National Fire' },
  { role: 'HVAC & Chillers', partner: 'Universal Sales' },
  { role: 'Interior Decoration', partner: 'Gleam Creation' },
  { role: 'Banker', partner: 'Punjab National Bank' },
  { role: 'Chartered Accountant', partner: 'S. Moulik and Company' },
];

/**
 * 19 Own Machinery & Equipment Categories
 */
export const OWN_MACHINERY = [
  { name: 'Concrete Batching Plant (MAXMECH)', qty: '2' },
  { name: 'Concrete Batching Mixer R.M-800 (Ashoke JB-10M3)', qty: '4' },
  { name: 'Concrete Pump (Aquarius)', qty: '3' },
  { name: '7/10 Mixer with Batch Machines (Ashoke JB/7/15)', qty: '6' },
  { name: 'Hoist', qty: '4' },
  { name: 'Various Pumps (I.S. standard)', qty: '7' },
  { name: 'Earth Compactor', qty: '3' },
  { name: 'Bar Cutting Machine', qty: '4' },
  { name: 'Bar Bending Machine', qty: '4' },
  { name: 'Laboratory Equipment (BIE)', qty: '6 sets' },
  { name: 'Survey Equipment (BIE/IS standard)', qty: '4 sets' },
  { name: 'DG Set Mahindra 15 kVA', qty: '1' },
  { name: 'DG Set Jakson 125 kVA', qty: '4' },
  { name: 'Office Container', qty: '3' },
  { name: 'Goods Container', qty: '4' },
  { name: 'Submersible Pump', qty: '4' },
  { name: 'Self-loading Concrete Mixer RMC (Atax)', qty: '2' },
  { name: 'PC-200 Excavator', qty: '10' },
  { name: 'JCB Earth Excavator-cum-Loader', qty: '5' },
];

/**
 * Team Roster: Leadership first, then Site Engineers, then Electrical & Safety.
 * Photos read from /public/images/team/<slug>.jpg (or .jpeg/.png/.webp) if present;
 * missing photos cleanly render an initials avatar without 404 console errors.
 */
function findTeamPhoto(slug) {
  const candidates = [
    `/images/team/${slug}.jpg`,
    `/images/team/${slug}.jpeg`,
    `/images/team/${slug}.png`,
    `/images/team/${slug}.webp`,
  ];
  return resolveManifestAsset(candidates, publicManifest.teamPhotos || []);
}

export const LEADERSHIP_PARTNER = {
  id: 'soumen-mazumder',
  slug: 'soumen-mazumder',
  name: 'Mr. Soumen Mazumder',
  qualification: null, // TODO: Add qualification only if supplied by client
  designation: 'Partner',
  category: 'Leadership',
  photo: findTeamPhoto('soumen-mazumder'),
};

export const TECHNICAL_TEAM = [
  { id: 'srijib-goswami', slug: 'srijib-goswami', name: 'Srijib Goswami', qualification: 'B.Tech Civil', designation: 'Project Co-ordinator', category: 'Management' },
  { id: 'biman-ray', slug: 'biman-ray', name: 'Biman Ray', qualification: 'Diploma Civil', designation: 'Project Manager', category: 'Management' },
  { id: 'snehasis-roy', slug: 'snehasis-roy', name: 'Snehasis Roy', qualification: 'Diploma Civil', designation: 'Project Manager', category: 'Management' },
  { id: 'kishor-kumar-ghosh', slug: 'kishor-kumar-ghosh', name: 'Kishor Kumar Ghosh', qualification: 'Diploma Civil', designation: 'Project Manager', category: 'Management' },
  { id: 'sunil-kumar-bhattacharya', slug: 'sunil-kumar-bhattacharya', name: 'Sunil Kumar Bhattacharya', qualification: 'Diploma Civil', designation: 'Project Manager', category: 'Management' },
  { id: 'bijoy-ghosh', slug: 'bijoy-ghosh', name: 'Bijoy Ghosh', qualification: 'B.Tech Civil', designation: 'Site Engineer', category: 'Site Engineering' },
  { id: 'arup-kotal', slug: 'arup-kotal', name: 'Arup Kotal', qualification: 'B.Tech Civil', designation: 'Site Engineer', category: 'Site Engineering' },
  { id: 'partha-pratim-mahapatra', slug: 'partha-pratim-mahapatra', name: 'Partha Pratim Mahapatra', qualification: 'B.Tech Civil', designation: 'Site Engineer', category: 'Site Engineering' },
  { id: 'manajit-roy', slug: 'manajit-roy', name: 'Manajit Roy', qualification: 'B.Tech Civil', designation: 'Site Engineer', category: 'Site Engineering' },
  { id: 'dulal-karmakar', slug: 'dulal-karmakar', name: 'Dulal Karmakar', qualification: 'B.Tech Civil', designation: 'Site Engineer', category: 'Site Engineering' },
  { id: 'mukul-mondal', slug: 'mukul-mondal', name: 'Mukul Mondal', qualification: 'Diploma Civil', designation: 'Site Engineer', category: 'Site Engineering' },
  { id: 'ganesh-das', slug: 'ganesh-das', name: 'Ganesh Das', qualification: 'Diploma Civil', designation: 'Site Engineer', category: 'Site Engineering' },
  { id: 'amarendu-pal', slug: 'amarendu-pal', name: 'Amarendu Pal', qualification: 'Diploma Civil', designation: 'Site Engineer', category: 'Site Engineering' },
  { id: 'ashim-adak', slug: 'ashim-adak', name: 'Ashim Adak', qualification: 'Diploma Civil', designation: 'Site Engineer', category: 'Site Engineering' },
  { id: 'chandan-khan', slug: 'chandan-khan', name: 'Chandan Khan', qualification: 'Diploma Civil', designation: 'Site Engineer', category: 'Site Engineering' },
  { id: 'partha-pradip-santra', slug: 'partha-pradip-santra', name: 'Partha Pradip Santra', qualification: 'Diploma Electrical', designation: 'Electrical Engineer', category: 'Electrical & Safety' },
  { id: 'samanway-banerjee', slug: 'samanway-banerjee', name: 'Samanway Banerjee', qualification: 'Diploma Electrical', designation: 'Electrical Engineer', category: 'Electrical & Safety' },
  { id: 'rohit-kumar', slug: 'rohit-kumar', name: 'Rohit Kumar', qualification: 'Diploma in Health, Safety & Environment', designation: 'Safety Engineer', category: 'Electrical & Safety' },
].map((member) => ({
  ...member,
  photo: findTeamPhoto(member.slug),
}));

export const FULL_TEAM = [LEADERSHIP_PARTNER, ...TECHNICAL_TEAM];

/**
 * 18 Verified Construction Projects (4 Ongoing / Final-billing + 14 Completed)
 * Images served from /public/images/construction/ongoing/ and /completed/.
 */
const UNION_BANK_AND_BOI_SCOPE =
  'Piling, civil, wood & PVC, aluminium, waterproofing, road, sanitary & plumbing, bore well, fresh water supply, fire fighting, electrification, telephone/data, CCTV, light fixtures, earthing, lightning conductor, DG, furniture';

export const CONSTRUCTION_PROJECTS = [
  // ── ONGOING / FINAL BILLING (4) ───────────────────────────────────────────
  {
    id: 'con-01',
    division: 'Construction',
    title: 'Provision of OR Married Accommodation, 240 Dwelling Units (G+8)',
    location: 'Panagarh Military Station, West Bengal',
    client: 'RVNL/SEWPL',
    status: 'ongoing',
    statusLabel: 'Ongoing',
    filterGroup: 'ongoing',
    isFeatured: true,
    area: '37,436 sqm',
    startDate: '16.06.2025',
    completionDate: 'Ongoing',
    year: '2025 – Present',
    valueShort: '₹49.95 Cr',
    valueFull: '₹49,95,21,911',
    valueNumCr: 49.95,
    scope:
      'Civil, sub & super structure, sanitary & plumbing, rainwater harvesting via eco pond/recharge pit, drainage, water supply & sanitation, roads/paths/culverts, electrical internal & external, DG, waterproofing, anti-termite, mosquito proofing, lift, HVAC, fire fighting, furniture',
    description:
      'Large-scale G+8 defence residential accommodation encompassing 240 dwelling units with integrated civil, utility infrastructure, rainwater harvesting, roads, electromechanical systems, HVAC, lift, fire safety, and internal furnishings.',
    coverImage: '/images/construction/ongoing/panagarh-married-accommodation-1.webp',
    images: [
      '/images/construction/ongoing/panagarh-married-accommodation-1.webp',
      '/images/construction/ongoing/panagarh-married-accommodation-2.webp',
      '/images/construction/ongoing/panagarh-married-accommodation-3.webp',
      '/images/construction/ongoing/panagarh-married-accommodation-4.webp',
    ],
  },
  {
    id: 'con-02',
    division: 'Construction',
    title: 'B+G+7 Administrative Building for Union Bank of India',
    location: 'Plot CBD-85, Action Area CBD, New Town, Kolkata',
    client: 'Union Bank of India/SEWPL',
    status: 'ongoing',
    statusLabel: 'Ongoing',
    filterGroup: 'ongoing',
    isFeatured: true,
    area: '9,454.183 sqm',
    startDate: '20.01.2024',
    completionDate: 'Ongoing',
    year: '2024 – Present',
    valueShort: '₹39.52 Cr',
    valueFull: '₹39,51,55,055.63',
    valueNumCr: 39.52,
    scope: UNION_BANK_AND_BOI_SCOPE,
    description:
      'Multi-storey regional administrative banking headquarters featuring deep piling foundations, turnkey MEP engineering, surveillance & networking systems, fire protection, DG backup, and custom interior furniture.',
    coverImage: '/images/construction/ongoing/union-bank-newtown-front.jpg',
    coverFit: 'contain',
    images: [
      '/images/construction/ongoing/union-bank-newtown-front.jpg',
      '/images/construction/ongoing/union-bank-newtown-1.webp',
      '/images/construction/ongoing/union-bank-newtown-2.webp',
      '/images/construction/ongoing/union-bank-newtown-3.webp',
    ],
  },
  {
    id: 'con-03',
    division: 'Construction',
    title: 'EWS Housing Complex',
    location: 'New Town, Kolkata',
    client: 'WBHIDCO/SEWPL',
    status: 'final-billing',
    statusLabel: 'Nearing completion / Final billing',
    filterGroup: 'ongoing',
    isFeatured: false,
    area: '7,250 sqm',
    startDate: '02.01.2023',
    completionDate: 'Final bill under process',
    year: '2023 – Final Billing',
    valueShort: '₹18.87 Cr',
    valueFull: '₹18,86,91,495',
    valueNumCr: 18.87,
    scope:
      'Piling, civil, wood & PVC, MS work, waterproofing, road, sanitary & plumbing, fresh water supply, fire fighting, electrification',
    description:
      'Planned urban housing development executing piling, structural superstructure, internal roads, water supply, fire safety, and complete electrical infrastructure (currently undergoing final billing).',
    coverImage: '/images/construction/ongoing/ews-housing-newtown-1.webp',
    images: [
      '/images/construction/ongoing/ews-housing-newtown-1.webp',
      '/images/construction/ongoing/ews-housing-newtown-2.webp',
    ],
  },
  {
    id: 'con-04',
    division: 'Construction',
    title: 'Multistoried Building for Bank of India',
    location: 'Plot CBD-87, Financial Hub, New Town, Rajarhat, Kolkata',
    client: 'Bank of India/SEWPL',
    status: 'final-billing',
    statusLabel: 'Nearing completion / Final billing',
    filterGroup: 'ongoing',
    isFeatured: true,
    area: '12,903.340 sqm',
    startDate: '30.03.2022',
    completionDate: 'Final bill under process',
    year: '2022 – Final Billing',
    valueShort: '₹60.63 Cr',
    valueFull: '₹60,62,60,397',
    valueNumCr: 60.63,
    scope: UNION_BANK_AND_BOI_SCOPE,
    description:
      'Flagship multistoried corporate tower in New Town Financial Hub comprising deep piling, civil construction, architectural finishes, full electromechanical suite, CCTV/data systems, fire fighting, and furnishings (currently under final billing).',
    coverImage: '/images/construction/ongoing/bank-of-india-newtown-front.jpg',
    coverFit: 'contain',
    images: [
      '/images/construction/ongoing/bank-of-india-newtown-front.jpg',
      '/images/construction/ongoing/bank-of-india-newtown-1.webp',
      '/images/construction/ongoing/bank-of-india-newtown-2.webp',
      '/images/construction/ongoing/bank-of-india-newtown-3.webp',
    ],
  },

  // ── COMPLETED (14) ────────────────────────────────────────────────────────
  {
    id: 'con-05',
    division: 'Construction',
    title: 'Eklabya Model Residential School Phase-II, Baripada',
    location: 'Baripada, Mayurbhanj, Odisha',
    client: 'HSCL',
    status: 'completed',
    statusLabel: 'Completed',
    filterGroup: 'completed',
    isFeatured: true,
    area: '5,061 sqm',
    startDate: '15.02.2024',
    completionDate: '06.04.2026',
    year: '2026',
    valueShort: '₹16.22 Cr',
    valueFull: '₹16,21,94,720.87',
    valueNumCr: 16.22,
    scope: 'School building with hostel blocks and allied campus works',
    description:
      'Complete academic and residential educational campus delivered for HSCL, including multi-storey school classrooms, dedicated hostel blocks, and campus civil amenities.',
    coverImage: '/images/construction/completed/emrs-baripada-phase2-5.webp',
    coverPosition: 'center top',
    images: [
      '/images/construction/completed/emrs-baripada-phase2-5.webp',
      '/images/construction/completed/emrs-baripada-phase2-6.webp',
      '/images/construction/completed/emrs-baripada-phase2-1.webp',
      '/images/construction/completed/emrs-baripada-phase2-2.webp',
      '/images/construction/completed/emrs-baripada-phase2-3.webp',
      '/images/construction/completed/emrs-baripada-phase2-4.webp',
    ],
  },
  {
    id: 'con-06',
    division: 'Construction',
    title: 'Eklabya Model Residential School Phase-II, Rasgobindpur',
    location: 'Rasgobindpur, Mayurbhanj, Odisha',
    client: 'HSCL',
    status: 'completed',
    statusLabel: 'Completed',
    filterGroup: 'completed',
    isFeatured: false,
    area: '5,061 sqm',
    startDate: '12.02.2024',
    completionDate: '17.06.2026',
    year: '2026',
    valueShort: '₹14.85 Cr',
    valueFull: '₹14,85,35,883.08',
    valueNumCr: 14.85,
    scope: 'School campus buildings, residential accommodation & campus infrastructure',
    description:
      'Second phase expansion of the Eklabya Model Residential School campus in Mayurbhanj, expanding institutional teaching and hostel facilities.',
    coverImage: '/images/construction/completed/emrs-rasgobindpur-phase2-4.webp',
    coverPosition: 'center top',
    images: [
      '/images/construction/completed/emrs-rasgobindpur-phase2-4.webp',
      '/images/construction/completed/emrs-rasgobindpur-phase2-5.webp',
      '/images/construction/completed/emrs-rasgobindpur-phase2-1.webp',
      '/images/construction/completed/emrs-rasgobindpur-phase2-2.webp',
      '/images/construction/completed/emrs-rasgobindpur-phase2-3.webp',
    ],
  },
  {
    id: 'con-07',
    division: 'Construction',
    title: 'Eklabya Model Residential School (Phase-I), Rasgovindpur',
    location: 'Rasgovindpur, Odisha (Ministry of Tribal Affairs, Govt. of India)',
    client: 'HSCL',
    status: 'completed',
    statusLabel: 'Completed',
    filterGroup: 'completed',
    isFeatured: false,
    area: '6,022 sqm',
    startDate: '20.03.2022',
    completionDate: '30.03.2024',
    year: '2024',
    valueShort: '₹19.27 Cr',
    valueFull: '₹19,27,17,758',
    valueNumCr: 19.27,
    scope: 'Institutional school complex, residential blocks & site infrastructure',
    description:
      'Ministry of Tribal Affairs (Govt. of India) residential school complex executed through HSCL across 6,022 sqm built-up area.',
    coverImage: '/images/construction/completed/emrs-rasgovindpur-phase1-1.webp',
    images: [
      '/images/construction/completed/emrs-rasgovindpur-phase1-1.webp',
      '/images/construction/completed/emrs-rasgovindpur-phase1-2.webp',
    ],
  },
  {
    id: 'con-08',
    division: 'Construction',
    title: 'Senior Living Centre (AUMORTO 2), Five-Storied RCC',
    location: 'Ramnagar, Baruipur, South 24 Parganas',
    client: 'Sri Aurobindo Institute of Culture',
    status: 'completed',
    statusLabel: 'Completed',
    filterGroup: 'completed',
    isFeatured: false,
    area: '4,300 sqm',
    startDate: '26.03.2023',
    completionDate: '25.07.2024',
    year: '2024',
    valueShort: '₹13.01 Cr',
    valueFull: '₹13.01 Cr',
    valueNumCr: 13.01,
    scope:
      'Civil, piling, sanitary & plumbing, structural glazing, fire fighting, electrical, telephone, CCTV, HVAC',
    description:
      'Five-storied RCC senior living facility incorporating deep piling, structural glazing, full fire safety, HVAC climate control, and integrated low-voltage systems.',
    coverImage: '/images/construction/completed/aumorto-senior-living-1.webp',
    images: [
      '/images/construction/completed/aumorto-senior-living-1.webp',
      '/images/construction/completed/aumorto-senior-living-2.webp',
    ],
  },
  {
    id: 'con-09',
    division: 'Construction',
    title: 'Sports Shed, Ramnagar II GP',
    location: 'Baruipur, South 24 Parganas',
    client: 'The Future Foundation School Trust',
    status: 'completed',
    statusLabel: 'Completed',
    filterGroup: 'completed',
    isFeatured: false,
    area: '2,658 sqm',
    startDate: '24.03.2023',
    completionDate: '23.09.2023',
    year: '2023',
    // Normalized from source PDF typo "5,01,00,00.00" -> ₹5,01,00,000 (₹5.01 Cr)
    valueShort: '₹5.01 Cr',
    valueFull: '₹5,01,00,000',
    valueNumCr: 5.01,
    scope:
      'Civil, piling, superstructure, structural steel, sheeting, plinth protection, roof drainage',
    description:
      'Large-span institutional sports arena executed in 6 months featuring engineered structural steel trusses, high-durability roof sheeting, and perimeter drainage.',
    coverImage: '/images/construction/completed/sports-shed-ramnagar-1.webp',
    images: ['/images/construction/completed/sports-shed-ramnagar-1.webp'],
  },
  {
    id: 'con-10',
    division: 'Construction',
    title: 'Centre of Excellence of ICSI',
    location: 'Plot IIA/35, Action Area IIA, New Town, Kolkata',
    client: 'ICSI/SEWPL',
    status: 'completed',
    statusLabel: 'Completed',
    filterGroup: 'completed',
    isFeatured: true,
    area: '5,800 sqm',
    startDate: '21.01.2021',
    completionDate: '06.12.2023',
    year: '2023',
    valueShort: '₹18.79 Cr',
    valueFull: '₹18,78,87,495',
    valueNumCr: 18.79,
    scope:
      'Civil, piling, architectural, structural glazing, wood, flush & PVC doors, aluminium, sanitary & plumbing, electrical, fire fighting, CCTV & networking, roads & paver blocks, horticulture, landscaping, waterproofing, wooden dado',
    description:
      'National institutional Centre of Excellence for ICSI built to exacting architectural glazing, acoustic dado finishing, electromechanical, networking, and landscape standards.',
    coverImage: '/images/construction/completed/icsi-centre-newtown-1.webp',
    images: [
      '/images/construction/completed/icsi-centre-newtown-1.webp',
      '/images/construction/completed/icsi-centre-newtown-2.webp',
    ],
  },
  {
    id: 'con-11',
    division: 'Construction',
    title: 'Boundary Wall of Jagannath Dham Sanskriti Kendra',
    location: 'Digha, Purba Medinipur',
    client: 'WBHIDCO',
    status: 'completed',
    statusLabel: 'Completed',
    filterGroup: 'completed',
    isFeatured: false,
    area: '768 m',
    startDate: '15.12.2020',
    completionDate: '17.01.2024',
    year: '2024',
    valueShort: '₹5.13 Cr',
    valueFull: '₹5,12,81,958.23',
    valueNumCr: 5.13,
    scope: 'Civil, piling, stone work, ornamental grill',
    description:
      'Coastal perimeter civil work and ceremonial stone-cladded boundary wall with custom ornamental grills for the Jagannath Dham Sanskriti Kendra complex.',
    coverImage: '/images/construction/completed/digha-boundary-wall-1.webp',
    images: [
      '/images/construction/completed/digha-boundary-wall-1.webp',
      '/images/construction/completed/digha-boundary-wall-2.webp',
    ],
  },
  {
    id: 'con-12',
    division: 'Construction',
    title: 'G+10 Storied Building "Meadowland"',
    location: 'Vill. Pardoi, near IQ City, Durgapur',
    client: 'Aambani Housing Development Project',
    status: 'completed',
    statusLabel: 'Completed',
    filterGroup: 'completed',
    isFeatured: false,
    area: '2,323.42 sqm',
    startDate: '13.06.2019',
    completionDate: '14.07.2022',
    year: '2022',
    valueShort: '₹13.00 Cr',
    valueFull: '₹13,00,00,000',
    valueNumCr: 13.0,
    scope:
      'Civil, structural glazing, aluminium, road, multi-car parking, overhead swimming pool, ornamental grill',
    description:
      'High-rise G+10 residential tower featuring structural glazing, integrated multi-car parking, internal paved roadways, and a rooftop overhead swimming pool.',
    coverImage: '/images/construction/completed/medowland-durgapur-1.webp',
    images: [
      '/images/construction/completed/medowland-durgapur-1.webp',
      '/images/construction/completed/medowland-durgapur-2.webp',
      '/images/construction/completed/medowland-durgapur-3.webp',
    ],
  },
  {
    id: 'con-13',
    division: 'Construction',
    title: 'G+IV Storied Service Building at Haldiram Junction',
    location: 'New Town, Kolkata',
    client: 'WBHIDCO',
    status: 'completed',
    statusLabel: 'Completed',
    filterGroup: 'completed',
    isFeatured: false,
    area: '1,685 sqm',
    startDate: '17.09.2019',
    completionDate: '13.03.2022',
    year: '2022',
    valueShort: '₹6.17 Cr',
    valueFull: '₹6,16,95,652.24',
    valueNumCr: 6.17,
    scope:
      'Civil, piling, wood, flush door, aluminium, PVC door, UGR, road, sanitary & plumbing, electrical, telephone, TV, fire fighting, HVAC, lift',
    description:
      'Commercial service building on a dense urban node incorporating piling, underground reservoir (UGR), internal roadways, HVAC, elevator installation, and fire safety.',
    coverImage: '/images/construction/completed/haldiram-junction-service-building-1.webp',
    images: [
      '/images/construction/completed/haldiram-junction-service-building-1.webp',
      '/images/construction/completed/haldiram-junction-service-building-2.webp',
      '/images/construction/completed/haldiram-junction-service-building-3.webp',
    ],
  },
  {
    id: 'con-14',
    division: 'Construction',
    title: 'State-of-the-Art IT Park, Plot BN-4',
    location: 'Sector-V, Salt Lake, Kolkata',
    client: 'Webel/SEWPL',
    status: 'completed',
    statusLabel: 'Completed',
    filterGroup: 'completed',
    isFeatured: true,
    area: '10,570.67 sqm',
    startDate: '22.01.2019',
    completionDate: '17.07.2022',
    year: '2022',
    valueShort: '₹40.47 Cr',
    valueFull: '₹40,47,35,693',
    valueNumCr: 40.47,
    scope:
      'Pile, civil, structural glazing, aluminium, steel, sanitary & plumbing, UGR, storm water drainage, wood & flush door, furniture, fire fighting, anti-termite, waterproofing, lift, PVC door, electrical, blinds, signage, fountain, aesthetic sculpture',
    description:
      'Grade-A IT campus building at Salt Lake Sector-V delivered end-to-end across structural glazing, steel & RCC work, lifts, UGR, fire fighting, signage, landscape fountain, and interior fitouts.',
    coverImage: '/images/construction/completed/webel-it-park-saltlake-1.webp',
    images: [
      '/images/construction/completed/webel-it-park-saltlake-1.webp',
      '/images/construction/completed/webel-it-park-saltlake-2.webp',
      '/images/construction/completed/webel-it-park-saltlake-3.webp',
      '/images/construction/completed/webel-it-park-saltlake-4.webp',
    ],
  },
  {
    id: 'con-15',
    division: 'Construction',
    title: 'Electrical Substation, Main Gate Complex & Connecting Corridor Trellis',
    location: 'Plaza Area, Gitabitan Township, Bolpur, Birbhum',
    client: 'WBHIDCO/SEWPL',
    status: 'completed',
    statusLabel: 'Completed',
    filterGroup: 'completed',
    isFeatured: false,
    area: 'Township Gateway & Substation',
    startDate: '27.12.2018',
    completionDate: '08.11.2019',
    year: '2019',
    valueShort: '₹2.99 Cr',
    valueFull: '₹2,99,10,054',
    valueNumCr: 2.99,
    scope:
      'Civil, anti-termite, aluminium, wood, flush door, electrical, transformer, DG & DG shed, earthing & lightning protection, sculpture installation, terracotta, trellis',
    description:
      'Township electrical substation, transformer & DG installations alongside signature terracotta-detailed gateways, connecting corridor trellises, and sculptural art.',
    coverImage: '/images/construction/completed/gitabitan-substation-1.webp',
    images: [
      '/images/construction/completed/gitabitan-substation-1.webp',
      '/images/construction/completed/gitabitan-substation-2.webp',
    ],
  },
  {
    id: 'con-16',
    division: 'Construction',
    title: 'Plaza Area & Commercial Buildings, Gitabitan Township',
    location: 'Bolpur, Birbhum',
    client: 'WBHIDCO/SEWPL',
    status: 'completed',
    statusLabel: 'Completed',
    filterGroup: 'completed',
    isFeatured: false,
    area: '9,789 sqm',
    startDate: '13.02.2018',
    completionDate: '08.11.2019',
    year: '2019',
    valueShort: '₹30.56 Cr',
    valueFull: '₹30,55,77,094',
    valueNumCr: 30.56,
    scope: 'Township plaza area and commercial complex civil & architectural construction',
    description:
      'Expansive civic plaza and commercial building cluster anchoring the cultural and commercial core of Gitabitan Township in Santiniketan-Bolpur.',
    coverImage: '/images/construction/completed/gitabitan-plaza-1.webp',
    images: [
      '/images/construction/completed/gitabitan-plaza-1.webp',
      '/images/construction/completed/gitabitan-plaza-2.webp',
    ],
  },
  {
    id: 'con-17',
    division: 'Construction',
    title: 'AIIMS Kalyani Infrastructure (Boundary & Gate Work)',
    location: 'Kalyani, Nadia, West Bengal',
    client: 'HSCC (India) Ltd / KMV Projects Ltd / SEWPL',
    status: 'completed',
    statusLabel: 'Completed',
    filterGroup: 'completed',
    isFeatured: false,
    area: '9.7 km',
    startDate: '19.07.2016',
    completionDate: '20.01.2018',
    year: '2018',
    valueShort: '₹14.56 Cr',
    valueFull: '₹14,55,94,898',
    valueNumCr: 14.56,
    scope: 'Civil, piling, ornamental grill across 9.7 km campus perimeter',
    description:
      'Heavy-duty perimeter security boundary wall and main gateway civil and piling engineering spanning 9.7 km around the AIIMS Kalyani medical campus.',
    coverImage: '/images/construction/completed/aiims-kalyani-infra-1.webp',
    images: [
      '/images/construction/completed/aiims-kalyani-infra-1.webp',
      '/images/construction/completed/aiims-kalyani-infra-2.webp',
    ],
  },
  {
    id: 'con-18',
    division: 'Construction',
    title: 'IT Incubation Centre (Kalyani / Ankurhati / Taratala)',
    location: 'Kalyani / Ankurhati / Taratala, West Bengal',
    client: 'WEBEL/SEWPL',
    status: 'completed',
    statusLabel: 'Completed',
    filterGroup: 'completed',
    isFeatured: false,
    area: '19,396 sqm',
    startDate: '11.04.2015',
    completionDate: '20.11.2017',
    year: '2017',
    valueShort: '₹62.63 Cr',
    valueFull: '₹62,63,00,000',
    valueNumCr: 62.63,
    scope:
      'Piling, civil, structural glazing, aluminium, wood, flush & PVC doors, sanitary & plumbing, electrical, DG, fire fighting, HVAC, modular furniture, landscaping',
    description:
      'Multi-location turnkey IT Incubation Centre portfolio delivered for WEBEL/SEWPL across Kalyani, Ankurhati, and Taratala with complete structural, glazing, MEP, modular furniture, and landscaping works.',
    coverImage: '/images/construction/completed/webel-it-incubation-centre-1.webp',
    images: [
      '/images/construction/completed/webel-it-incubation-centre-1.webp',
      '/images/construction/completed/webel-it-incubation-centre-2.webp',
      '/images/construction/completed/webel-it-incubation-centre-3.webp',
    ],
  },
];

/**
 * Programmatic statistics derived directly from the arrays above.
 */
export const PROJECT_STATS = {
  total: CONSTRUCTION_PROJECTS.length,
  completedCount: CONSTRUCTION_PROJECTS.filter((p) => p.status === 'completed').length,
  ongoingCount: CONSTRUCTION_PROJECTS.filter((p) => p.filterGroup === 'ongoing').length,
  strictOngoingCount: CONSTRUCTION_PROJECTS.filter((p) => p.status === 'ongoing').length,
  finalBillingCount: CONSTRUCTION_PROJECTS.filter((p) => p.status === 'final-billing').length,
  machineryCategoriesCount: OWN_MACHINERY.length,
  associatesCount: ASSOCIATES.length,
  technicalTeamCount: TECHNICAL_TEAM.length,
  totalClientsCount: CORE_CLIENTS.length,
};

/**
 * Milestones Timeline for About Us Page (facts only)
 */
export const MILESTONES = [
  {
    year: '2002',
    title: 'Established Anubhuti Construction',
    detail: 'Commenced civil engineering contracting operations across West Bengal and India.',
  },
  {
    year: '2015–2017',
    title: 'IT Incubation Centre (WEBEL) — ₹62.63 Cr',
    detail: 'Delivered 19,396 sqm multi-location IT incubation complexes across Kalyani, Ankurhati, and Taratala.',
  },
  {
    year: '2016–2018',
    title: 'AIIMS Kalyani Infrastructure — ₹14.56 Cr',
    detail: 'Completed 9.7 km campus perimeter boundary and gate infrastructure for HSCC (India) Ltd / KMV Projects Ltd / SEWPL.',
  },
  {
    year: '2018–2019',
    title: 'Gitabitan Township, Bolpur — ₹33.55 Cr Combined',
    detail: 'Delivered the Plaza Area & Commercial Buildings (9,789 sqm) plus Electrical Substation, Gateways & Trellis for WBHIDCO/SEWPL.',
  },
  {
    year: '2019–2022',
    title: 'Webel IT Park, Salt Lake Sector-V — ₹40.47 Cr',
    detail: 'Completed State-of-the-Art 10,570.67 sqm IT Park at Plot BN-4, Sector-V, Kolkata.',
  },
  {
    year: '2021–2023',
    title: 'ICSI Centre of Excellence — ₹18.79 Cr',
    detail: 'Delivered 5,800 sqm Centre of Excellence at Action Area IIA, New Town, Kolkata.',
  },
  {
    year: '2022 onwards',
    title: 'Bank of India Financial Hub — ₹60.63 Cr',
    detail: 'Constructed 12,903.340 sqm Multistoried Building at Plot CBD-87, New Town, Rajarhat (nearing completion / final billing).',
  },
  {
    year: '2024',
    title: 'Union Bank of India Administrative Building — ₹39.52 Cr',
    detail: 'Executing B+G+7 Administrative Building (9,454.183 sqm) at Plot CBD-85, New Town, Kolkata.',
  },
  {
    year: '2025',
    title: 'Panagarh Military Station (240 Units) — ₹49.95 Cr',
    detail: 'Awarded 37,436 sqm OR Married Accommodation (G+8) project for RVNL/SEWPL.',
  },
  {
    year: '2026',
    title: 'Eklabya Model Residential Schools (Phase-II) Completed',
    detail: 'Completed Baripada (₹16.22 Cr) and Rasgobindpur (₹14.85 Cr) campuses in Mayurbhanj, Odisha for HSCL.',
  },
];

/**
 * ============================================================================
 * [PLACEHOLDER] REALTOR DIVISION DATA — Client to Confirm / Supply Real Assets
 * ============================================================================
 */
export const REALTOR_SERVICES = [
  // TODO: [PLACEHOLDER] Client to confirm final service titles & descriptions for Anubhuti Realtor.
  {
    id: 'buying',
    title: 'Property Buying & Acquisition',
    isPlaceholder: true,
    description: 'Advisory and transaction support for residential apartments, villas, and commercial property purchases.',
    iconName: 'Home',
  },
  {
    id: 'selling',
    title: 'Property Selling & Disposition',
    isPlaceholder: true,
    description: 'End-to-end property positioning, buyer outreach, and closing support for residential and institutional owners.',
    iconName: 'Building',
  },
  {
    id: 'leasing',
    title: 'Commercial & Residential Leasing',
    isPlaceholder: true,
    description: 'Leasing facilitation for corporate office spaces, retail units, and residential apartments.',
    iconName: 'Briefcase',
  },
  {
    id: 'land-plot',
    title: 'Land & Plot Advisory',
    isPlaceholder: true,
    description: 'Identification, site evaluation, and transaction assistance for residential and development plots.',
    iconName: 'LandPlot',
  },
  {
    id: 'project-marketing',
    title: 'Project Marketing',
    isPlaceholder: true,
    description: 'Launch positioning, buyer outreach, and channel coordination for upcoming residential and commercial developments.',
    iconName: 'Megaphone',
  },
  {
    id: 'property-management',
    title: 'Property Management',
    isPlaceholder: true,
    description: 'Ongoing asset coordination, tenancy upkeep, and documentation support for property owners.',
    iconName: 'KeyRound',
  },
  {
    id: 'consultation',
    title: 'Real Estate Consultation',
    isPlaceholder: true,
    description: 'Market orientation, site selection, and documentation guidance tailored to buyer and investor goals.',
    iconName: 'MessageSquare',
  },
];

// Verified uploaded assets in /public/images/realtor/ (location, pricing & availability marked for enquiry until client supplies final specs)
export const REALTOR_PROJECTS = [
  {
    id: 'real-01',
    division: 'Realtor',
    title: 'Regal Sanctuary',
    location: 'Enquire for Location & Floor Plans',
    type: 'Residential Towers (A–D, B+G+14)',
    status: 'Residential Showcase',
    statusLabel: 'Residential Showcase',
    image: '/images/realtor/regal-sanctuary.jpg',
    coverImage: '/images/realtor/regal-sanctuary.jpg',
    images: ['/images/realtor/regal-sanctuary.jpg'],
    description:
      'Multi-tower residential development (Towers A, B, C & D — B+G+14) featuring landscaped entry plaza. Contact our Realtor desk for unit configurations, pricing, and availability.',
  },
  {
    id: 'real-02',
    division: 'Realtor',
    title: 'Regal Heights',
    location: 'Enquire for Location & Floor Plans',
    type: 'Multi-Storey Residential Apartments',
    status: 'Residential Showcase',
    statusLabel: 'Residential Showcase',
    image: '/images/realtor/regal-heights.jpg',
    coverImage: '/images/realtor/regal-heights.jpg',
    images: ['/images/realtor/regal-heights.jpg'],
    description:
      'Contemporary mid-rise apartment residence featuring private balconies and covered ground-level parking. Reach out to our team for specifications and site visit scheduling.',
  },
  {
    id: 'real-03',
    division: 'Realtor',
    title: 'Regal Residency',
    location: 'Enquire for Location & Floor Plans',
    type: 'Premium 2 & 3 BHK Apartments',
    status: 'Residential Showcase',
    statusLabel: 'Residential Showcase',
    image: '/images/realtor/regal-residency.jpg',
    coverImage: '/images/realtor/regal-residency.jpg',
    images: ['/images/realtor/regal-residency.jpg'],
    description:
      'Twin low-rise residential blocks offering modern 2 & 3 BHK apartment residences set amid landscaped grounds. Contact our Realtor desk for area and booking details.',
  },
];

// TODO: [PLACEHOLDER] Replace with Realtor-specific client logos if different from Group clients.
export const REALTOR_CLIENTS = [];

export const REALTOR_CLIENT_SHOW_GROUP_FALLBACK = true;

/**
 * ============================================================================
 * [PLACEHOLDER] INTERIORS DIVISION DATA — Services Copy Confirmed by Client Pending Final Edit
 * ============================================================================
 */
export const INTERIOR_SERVICES = [
  // TODO: [PLACEHOLDER] Client to confirm final service descriptions for Anubhuti Interiors.
  {
    id: 'res-comm-interiors',
    title: 'Residential & Commercial Interiors',
    isPlaceholder: true,
    description: 'End-to-end interior spatial design for corporate headquarters, institutional campuses, offices, and residences.',
    iconName: 'Sofa',
  },
  {
    id: 'modular-kitchen',
    title: 'Modular Kitchen & Wardrobes',
    isPlaceholder: true,
    description: 'Custom-fitted modular kitchens, wardrobes, pantry counters, and space-saving storage joinery.',
    iconName: 'UtensilsCrossed',
  },
  {
    id: 'ceiling-lighting',
    title: 'False Ceiling & Lighting',
    isPlaceholder: true,
    description: 'Architectural baffle & gypsum false ceilings, warm cove lighting, linear slots, and chandelier installations.',
    iconName: 'Lightbulb',
  },
  {
    id: 'furniture',
    title: 'Custom Furniture & Millwork',
    isPlaceholder: true,
    description: 'Reception counters, executive boardroom tables, workstations, acoustic dado panelling, and bespoke millwork.',
    iconName: 'Armchair',
  },
  {
    id: 'turnkey-fitout',
    title: 'Turnkey Interior Fit-Out',
    isPlaceholder: true,
    description: 'Single-point design coordination, civil modification, electrical & HVAC integration, and turnkey finishing.',
    iconName: 'KeyRound',
  },
  {
    id: 'renovation',
    title: 'Interior Renovation & Refurbishment',
    isPlaceholder: true,
    description: 'Upgrading and modernizing existing institutional halls, banking floors, offices, and residential premises.',
    iconName: 'PaintRoller',
  },
];

// Group's specialist partner for Interior Decoration (per verified company profile)
export const INTERIOR_PARTNER_CONFIRMED = true;
export const INTERIOR_PARTNER_NOTE = {
  partnerName: 'Gleam Creation',
  role: 'Interior Decoration Specialist Partner (Anubhuti Group)',
  confirmedForInteriorsDivision: true,
};

// Categorized from uploaded Interiors image set into /public/images/interiors/completed/ and /ongoing/
export const INTERIOR_PROJECTS = [
  {
    id: 'int-01',
    division: 'Interiors',
    title: 'Institutional Reception & Lounge Atrium',
    location: 'New Town, Kolkata',
    type: 'Reception & Executive Lobby',
    year: 'Completed',
    status: 'Completed',
    coverImage: '/images/interiors/completed/institutional-reception-1.webp',
    images: [
      '/images/interiors/completed/institutional-reception-1.webp',
      '/images/interiors/completed/institutional-reception-2.webp',
    ],
    description:
      'Institutional reception desk, slatted timber ceiling panelling with recessed linear & downlight illumination, polished natural stone flooring, and biophilic waiting lounge.',
  },
  {
    id: 'int-02',
    division: 'Interiors',
    title: 'Stepped Auditorium & Multipurpose Stage Hall',
    location: 'New Town, Kolkata',
    type: 'Auditorium & Acoustic Hall',
    year: 'Completed',
    status: 'Completed',
    coverImage: '/images/interiors/completed/auditorium-seminar-1.webp',
    images: [
      '/images/interiors/completed/auditorium-seminar-1.webp',
      '/images/interiors/completed/auditorium-seminar-2.webp',
    ],
    description:
      'Tiered auditorium seating and acoustic-panelled seminar stage incorporating architectural baffle ceilings, concealed cove lighting, projection infrastructure, and integrated stage joinery.',
  },
  {
    id: 'int-03',
    division: 'Interiors',
    title: 'Executive Suite & Corporate Boardroom',
    location: 'Kolkata, West Bengal',
    type: 'Executive Cabin & Boardroom',
    year: 'Completed',
    status: 'Completed',
    coverImage: '/images/interiors/completed/executive-suite-boardroom-1.webp',
    images: [
      '/images/interiors/completed/executive-suite-boardroom-1.webp',
      '/images/interiors/completed/executive-suite-boardroom-2.webp',
    ],
    description:
      'Director suite and conference boardroom outfitted with bespoke veneer executive desking, acoustic wall panelling, grid acoustic ceilings, AV presentation setup, and modular credenza storage.',
  },
  {
    id: 'int-04',
    division: 'Interiors',
    title: 'Training Classrooms, Moot Hall & Dining Lounge',
    location: 'Kolkata, West Bengal',
    type: 'Institutional Classrooms & Cafeteria',
    year: 'Completed',
    status: 'Completed',
    coverImage: '/images/interiors/completed/smart-training-cafeteria-1.webp',
    images: [
      '/images/interiors/completed/smart-training-cafeteria-1.webp',
      '/images/interiors/completed/smart-training-cafeteria-2.webp',
      '/images/interiors/completed/smart-training-cafeteria-3.webp',
    ],
    description:
      'Multi-format institutional training classrooms, stepped lecture rostrum, and bright modern pantry/cafeteria space with glazed perimeter daylighting and modular seating.',
  },
  {
    id: 'int-05',
    division: 'Interiors',
    title: 'Double-Height Grand Atrium & Sculpture Hall',
    location: 'Plot CBD-85, New Town, Kolkata',
    type: 'Commercial Banking Atrium',
    year: 'Ongoing',
    status: 'Ongoing',
    coverFit: 'contain',
    coverImage: '/images/interiors/ongoing/atrium-grand-hall-1.webp',
    images: [
      '/images/interiors/ongoing/atrium-grand-hall-1.webp',
      '/images/interiors/ongoing/atrium-grand-hall-2.webp',
      '/images/interiors/ongoing/atrium-grand-hall-3.webp',
      '/images/interiors/ongoing/atrium-grand-hall-4.webp',
    ],
    description:
      'Soaring double-height corporate atrium featuring sculptural wave wall reliefs, vertical warm cove illumination, geometric stone floor medallion inlays, and tiered crystal chandelier lighting.',
  },
  {
    id: 'int-06',
    division: 'Interiors',
    title: 'Executive Marble Lounge & Elevator Lobby',
    location: 'Plot CBD-85, New Town, Kolkata',
    type: 'Luxury Corporate Lobby & Lounge',
    year: 'Ongoing',
    status: 'Ongoing',
    coverFit: 'contain',
    coverImage: '/images/interiors/ongoing/executive-marble-lounge-1.webp',
    images: [
      '/images/interiors/ongoing/executive-marble-lounge-1.webp',
      '/images/interiors/ongoing/executive-marble-lounge-2.webp',
      '/images/interiors/ongoing/executive-marble-lounge-3.webp',
      '/images/interiors/ongoing/executive-marble-lounge-4.webp',
      '/images/interiors/ongoing/executive-marble-lounge-5.webp',
    ],
    description:
      'Bookmatched Italian-tone marble pillars, recessed linear LED wall slots, acoustic ceiling baffles, glass lift portals, and bespoke lounge seating ensembles.',
  },
];

// Verified institutional & PSU banking patrons associated with Anubhuti interior & furniture scopes
export const INTERIOR_CLIENTS = CORE_CLIENTS.filter((c) =>
  ['icsi', 'union-bank', 'bank-of-india', 'webel'].includes(c.id)
);

/**
 * Divisions Metadata used across Home, Navbar dropdown, HeroSlider, and Division views.
 */
export const HOSPITALITY_PREVIEW = [
  {
    id: 'hosp-01',
    division: 'World Class Hospitality',
    title: 'Boutique Heritage Resort — Courtyard & Night Facade',
    location: 'Upcoming Hospitality Destination',
    type: 'Heritage Suites & Illuminated Lawn',
    status: 'Coming Soon',
    statusLabel: 'Coming Soon',
    year: 'Upcoming',
    coverImage: '/images/hospitality/heritage-resort-courtyard-night.jpg',
    images: [
      '/images/hospitality/heritage-resort-courtyard-night.jpg',
      '/images/hospitality/resort-estate-aerial-pool.jpg',
    ],
    description:
      'Evening architectural elevation showcasing heritage arched colonnades, warm landscaped walkways, terrace lounges, and boutique guest suites.',
  },
  {
    id: 'hosp-02',
    division: 'World Class Hospitality',
    title: 'Resort Estate Masterplan — Aerial View & Poolside Precinct',
    location: 'Upcoming Hospitality Destination',
    type: 'Master-Planned Estate & Pool Club',
    status: 'Coming Soon',
    statusLabel: 'Coming Soon',
    year: 'Upcoming',
    coverImage: '/images/hospitality/resort-estate-aerial-pool.jpg',
    images: [
      '/images/hospitality/resort-estate-aerial-pool.jpg',
      '/images/hospitality/heritage-resort-courtyard-night.jpg',
    ],
    description:
      'Complete aerial masterplan depicting main hospitality wing, landscaped gardens, perimeter guest parking, pavilion clubhouse, and illuminated swimming pool.',
  },
];

export const DIVISIONS_META = [
  {
    key: 'construction',
    name: 'Anubhuti Construction',
    shortName: 'Construction',
    path: '/construction',
    badge: 'Est. 2002 • Civil & Electrical Contractor',
    badgeClass: 'badge-construction',
    tagline:
      'Delivering large-scale institutional, banking, residential & industrial civil infrastructure across West Bengal & India.',
    heroImage: '/images/hero/construction.webp',
    isPlaceholder: false,
    comingSoon: false,
  },
  {
    key: 'realtor',
    name: 'Anubhuti Realtor',
    shortName: 'Realtor',
    path: '/realtor',
    badge: 'Real Estate Services',
    badgeClass: 'badge-realtor',
    tagline:
      'Property buying, selling, leasing, land & plot advisory, and real estate consultation.',
    heroImage: '/images/realtor/regal-sanctuary.jpg',
    isPlaceholder: true,
    comingSoon: false,
  },
  {
    key: 'interiors',
    name: 'Anubhuti Interiors',
    shortName: 'Interiors',
    path: '/interiors',
    badge: 'Turnkey Interior Solutions',
    badgeClass: 'badge-interiors',
    tagline:
      'Residential & commercial interiors, modular kitchens, lighting, custom furniture & turnkey fit-outs.',
    heroImage: '/images/interiors/completed/institutional-reception-1.webp',
    isPlaceholder: true,
    comingSoon: false,
  },
  {
    key: 'hospitality',
    name: 'Anubhuti World Class Hospitality',
    shortName: 'World Class Hospitality',
    path: '/hospitality',
    badge: 'Upcoming Division',
    badgeClass: 'badge-gold',
    tagline:
      'An upcoming hospitality venture carrying forward the Anubhuti commitment to quality, safety, and reliability.',
    heroImage: '/images/hospitality/heritage-resort-courtyard-night.jpg',
    isPlaceholder: false,
    comingSoon: true,
  },
];

/**
 * Programmatic helper to inspect what unverified image files exist in placeholder folders
 * (useful if user drops files directly before adding structured objects to company.js).
 */
export const MANIFEST_FOLDERS = publicManifest;
