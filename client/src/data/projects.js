/**
 * ============================================================================
 * ANUBHUTI GROUP — CENTRALIZED DIVISION PROJECTS DATA
 * ============================================================================
 *
 * HOW TO ADD A NEW PROJECT:
 * 1. Find the division array below (`construction`, `interiors`, or `realtor`).
 * 2. Copy an existing project object and paste it inside that array.
 * 3. Update:
 *    - `id`: Unique string ID (e.g. 'const-008')
 *    - `division`: 'Construction' | 'Interiors' | 'Realtor'
 *    - `title`: Project name
 *    - `location`: City / region
 *    - `year`: Completion or target year (e.g. '2025')
 *    - `status`: 'Completed' | 'Ongoing'
 *    - `area`: Project size / built-up area (e.g. '1,25,000 sq.ft')
 *    - `coverImage`: Path in `client/public/images/...` (or full URL)
 *    - `images`: Array of gallery image paths for the detail modal slider
 *    - `description`: Full project overview shown in the detail modal
 *    - For `realtor` projects, also include:
 *      - `propertyType`: 'Residential' | 'Commercial'
 *      - `price`: Display price or pre-launch tag (e.g. '₹3.20 Cr' or 'Pre-Launch')
 * 4. Save the file — the division gallery page and filters update automatically!
 */

export const PROJECTS_BY_DIVISION = {
  construction: [
    {
      id: 'const-001',
      division: 'Construction',
      category: 'Institutional',
      title: 'Eklavya Model Residential School, Rasgovindpur',
      location: 'Rasgovindpur, Mayurbhanj, Odisha',
      year: '2025',
      status: 'Completed',
      area: '1,45,000 sq.ft',
      coverImage: '/images/construction/eklavya-school-portico.jpg',
      images: [
        '/images/construction/eklavya-school-portico.jpg',
        '/images/construction/eklavya-school-exterior.jpg',
        '/images/construction/eklavya-school-courtyard.jpg',
        '/images/construction/eklavya-school-hall.jpg',
      ],
      specs: [
        'Turnkey School Campus',
        'Paved Assembly Courtyard',
        'Accessible Ramp & Portico',
        'Dining & Academic Hall',
      ],
      description:
        'Turnkey institutional residential school campus featuring a grand pillared entrance portico with accessibility ramps, custom heritage archer mural facade, interlocking paved assembly courtyard, landscaped lawns, and a spacious dining and academic hall.',
    },
    {
      id: 'const-002',
      division: 'Construction',
      category: 'Commercial',
      title: 'Bank of India Regional Corporate Tower',
      location: 'Commercial Business District, West Bengal',
      year: '2025',
      status: 'Completed',
      area: '1,30,000 sq.ft',
      coverImage: '/images/construction/bank-of-india-tower.jpg',
      images: ['/images/construction/bank-of-india-tower.jpg'],
      specs: [
        'Terracotta Facade Cladding',
        'Reflective Curtain Glazing',
        'BOI Seva Digital Atrium',
        'Grade-A Corporate Infrastructure',
      ],
      description:
        'Premier commercial banking headquarters constructed with terracotta stone cladding, vertical structural glazing, a spacious BOI Seva customer atrium, and landscaped perimeter avenues.',
    },
    {
      id: 'const-003',
      division: 'Construction',
      category: 'Commercial',
      title: 'Webel Tower - I Commercial Corporate High-Rise',
      location: 'Salt Lake Sector 5, Kolkata',
      year: '2024',
      status: 'Completed',
      area: '2,40,000 sq.ft',
      coverImage: '/images/construction/commercial-webel-tower.jpg',
      images: ['/images/construction/commercial-webel-tower.jpg'],
      specs: [
        'Golden Structural Glazing',
        'Seismic Zone V RCC Frame',
        '100% DG Power Redundancy',
        'Grade-A Energy Efficiency',
      ],
      description:
        'Premier Grade-A commercial IT and corporate office tower engineered with golden structural curtain glazing, reinforced RCC core framework, high-speed elevator banks, and architectural evening facade illumination.',
    },
    {
      id: 'const-004',
      division: 'Construction',
      category: 'Commercial',
      title: 'Skyline Commercial Tech Park (Curtain Glazing)',
      location: 'Salt Lake IT Corridor, Kolkata',
      year: '2025',
      status: 'Ongoing',
      area: '1,85,000 sq.ft',
      coverImage: '/images/construction/commercial-glass-facade-tower.jpg',
      images: ['/images/construction/commercial-glass-facade-tower.jpg'],
      specs: [
        'Double-Glazed Reflective Glass',
        'Heavy-Duty Steel Scaffolding',
        'VRV Central Air Conditioning',
        'Integrated Fire Deluge Grid',
      ],
      description:
        'Multi-storey commercial tower featuring deep blue solar-reflective structural glass facade, heavy-duty composite paneling, and advanced external scaffolding engineering.',
    },
    {
      id: 'const-005',
      division: 'Construction',
      category: 'Residential',
      title: 'Anubhuti Residency Modern Residential Complex',
      location: 'Sepco Residential Zone, Durgapur',
      year: '2024',
      status: 'Completed',
      area: '1,15,000 sq.ft',
      coverImage: '/images/construction/residential-modern-apartment-complex.jpg',
      images: ['/images/construction/residential-modern-apartment-complex.jpg'],
      specs: [
        'Cantilevered Balcony Cubes',
        'Terracotta Brick Facade',
        'Heavy-Duty Interlocking Paving',
        '24/7 Gated Security',
      ],
      description:
        'Contemporary 5-storey residential housing complex constructed with earthquake-resistant RCC frame, exposed terracotta brickwork accents, cantilevered cubic balconies, and dedicated ground-level paved parking.',
    },
    {
      id: 'const-006',
      division: 'Construction',
      category: 'Residential',
      title: 'Anubhuti Green Enclave Gated Society',
      location: 'Green Boulevard Corridor, Durgapur',
      year: '2025',
      status: 'Ongoing',
      area: '2,60,000 sq.ft',
      coverImage: '/images/construction/residential-green-enclave-render.jpg',
      images: ['/images/construction/residential-green-enclave-render.jpg'],
      specs: [
        'Modular Cubic Architecture',
        'Rainwater Harvesting Grid',
        'Landscaped Central Park',
        'Multi-Tier Gated Security',
      ],
      description:
        'Masterplanned luxury residential enclave featuring modern modular cubic architectural elevations, expansive landscaped green lawns, wide internal vehicular avenues, and multi-car parking bays.',
    },
    {
      id: 'const-007',
      division: 'Construction',
      category: 'Institutional',
      title: 'Grand Multi-Storey Institutional & Administrative Campus',
      location: 'Institutional Hub, West Bengal',
      year: '2024',
      status: 'Completed',
      area: '3,20,000 sq.ft',
      coverImage: '/images/construction/institutional-multi-storey-campus.jpg',
      images: ['/images/construction/institutional-multi-storey-campus.jpg'],
      specs: [
        'Monolithic Seismic Structure',
        'High-Capacity Academic Wings',
        'Natural Daylighting Fenestration',
        'Assembly Entrance Portico',
      ],
      description:
        'Large-scale institutional multi-storey academic and administrative building featuring symmetrical fenestration architecture, grand portico entrance, high-capacity circulation corridors, and landscaped frontage.',
    },
  ],

  interiors: [
    {
      id: 'int-001',
      division: 'Interiors',
      category: 'Corporate Atriums',
      title: 'Grand Atrium Reception & Executive Welcome Galleria',
      location: 'Salt Lake Sector 5, Kolkata',
      year: '2025',
      status: 'Completed',
      area: '8,500 sq.ft',
      coverImage: '/images/interiors/grand-atrium-lobby.jpg',
      images: [
        '/images/interiors/grand-atrium-lobby.jpg',
        '/images/interiors/atrium-marble-inlay.jpg',
        '/images/interiors/luxury-executive-lounge.jpg',
      ],
      specs: [
        'Geometric Italian Marble Inlay',
        'Double-Height Bookmatched Marble',
        'Architectural Crystal Chandelier',
      ],
      description:
        'Multi-volume grand corporate atrium featuring custom geometric marble floor inlays, floor-to-ceiling bookmatched marble wall panels, architectural warm cove lighting, and a modern cascading crystal chandelier.',
    },
    {
      id: 'int-002',
      division: 'Interiors',
      category: 'Corporate Atriums',
      title: 'Ultra-Luxury Double-Height Executive Lounge',
      location: 'Park Street Diplomatic Enclave, Kolkata',
      year: '2025',
      status: 'Completed',
      area: '4,200 sq.ft',
      coverImage: '/images/interiors/luxury-executive-lounge.jpg',
      images: [
        '/images/interiors/luxury-executive-lounge.jpg',
        '/images/interiors/grand-atrium-lobby.jpg',
      ],
      specs: [
        'Vertical Strip Backlighting',
        'Nero Marquina Marble Tables',
        'Acoustic Wall Paneling',
      ],
      description:
        'Premium double-height lounge designed with fluted stone pillars, warm vertical cove lights, custom circular nero-marquina marble coffee tables, and tailored contemporary leather seating.',
    },
    {
      id: 'int-003',
      division: 'Interiors',
      category: 'Commercial Spaces',
      title: 'Commercial Banking Galleria & Premium Corridor',
      location: 'Central Business District, New Delhi',
      year: '2025',
      status: 'Completed',
      area: '4,500 sq.ft',
      coverImage: '/images/interiors/commercial-banking-corridor.jpg',
      images: ['/images/interiors/commercial-banking-corridor.jpg'],
      specs: [
        'High-Durability Marble Slabs',
        'Frameless Glass Storefronts',
        'Commercial Signage Integration',
      ],
      description:
        'High-traffic commercial banking corridor designed for Union Bank of India, featuring seamless marble walkways, double-height acoustic ceilings, and structural glass storefronts.',
    },
    {
      id: 'int-004',
      division: 'Interiors',
      category: 'Executive Suites',
      title: 'High-Tech Executive Boardroom Suite',
      location: 'Aerocity Corporate Tower, New Delhi',
      year: '2025',
      status: 'Completed',
      area: '1,800 sq.ft',
      coverImage: '/images/interiors/executive-boardroom.jpg',
      images: [
        '/images/interiors/executive-boardroom.jpg',
        '/images/interiors/directors-executive-cabin.jpg',
      ],
      specs: [
        '16-Seater Oak Conference Table',
        'Crestron AV & Screen Share',
        'Acoustic Wallpaper Paneling',
      ],
      description:
        'State-of-the-art corporate boardroom equipped with a 16-seater custom oak conference table, integrated cable management channels, ergonomic mesh chairs, and smart dual-display AV conferencing.',
    },
    {
      id: 'int-005',
      division: 'Interiors',
      category: 'Auditoriums',
      title: 'Grand Acoustic Convention Auditorium & Stage',
      location: 'Institutional Campus, NCR',
      year: '2024',
      status: 'Completed',
      area: '12,000 sq.ft',
      coverImage: '/images/interiors/grand-auditorium-hall.jpg',
      images: [
        '/images/interiors/grand-auditorium-hall.jpg',
        '/images/interiors/auditorium-theater-view.jpg',
        '/images/interiors/seminar-moot-court.jpg',
      ],
      specs: [
        '500-Capacity Tiered Seating',
        'Acoustic Timber Wall Cladding',
        'DMX Stage Lighting Grid',
      ],
      description:
        '500-capacity corporate and institutional auditorium with precision-engineered acoustic fluted wall cladding, motorized proscenium stage curtains, theatrical stage lighting, and sound-absorbing flooring.',
    },
    {
      id: 'int-006',
      division: 'Interiors',
      category: 'Corporate Atriums',
      title: 'Institutional Corporate Reception & ICSI Lobby',
      location: 'Institutional Area, New Delhi',
      year: '2024',
      status: 'Completed',
      area: '3,200 sq.ft',
      coverImage: '/images/interiors/corporate-reception-icsi.jpg',
      images: [
        '/images/interiors/corporate-reception-icsi.jpg',
        '/images/interiors/corporate-welcome-lounge.jpg',
      ],
      specs: [
        'Corian Backlit Reception Desk',
        'Chevron Accent Wall Treatment',
        'Modular Olive Green Sofas',
      ],
      description:
        'Sophisticated institutional lobby featuring branded reception desk in natural teak and corian, chevron wall graphics, and modular lounge seating with manicured indoor bonsai planters.',
    },
    {
      id: 'int-007',
      division: 'Interiors',
      category: 'Commercial Spaces',
      title: 'Contemporary Corporate Cafeteria & Food Court',
      location: 'Salt Lake Tech Park, Kolkata',
      year: '2025',
      status: 'Ongoing',
      area: '6,400 sq.ft',
      coverImage: '/images/interiors/corporate-cafeteria-dining.jpg',
      images: ['/images/interiors/corporate-cafeteria-dining.jpg'],
      specs: [
        '200+ Seating Capacity',
        'Compact Laminate Dining Tables',
        'Acoustic Baffle Ceiling Grid',
      ],
      description:
        'Vibrant dining and breakout lounge for 200+ professionals featuring Scandinavian geometric dining tables, ergonomic crimson bucket chairs, marble serving counters, and floor-to-ceiling glass walls.',
    },
    {
      id: 'int-008',
      division: 'Interiors',
      category: 'Executive Suites',
      title: "Managing Director's Executive Private Suite",
      location: 'Connaught Place, New Delhi',
      year: '2025',
      status: 'Ongoing',
      area: '1,200 sq.ft',
      coverImage: '/images/interiors/directors-executive-cabin.jpg',
      images: ['/images/interiors/directors-executive-cabin.jpg'],
      specs: [
        'Custom Teak Executive Desk',
        'Fluted Storage Credenza',
        'Executive Guest Lounge',
      ],
      description:
        'Premium private executive cabin featuring dual-tone executive desk with leather blotter, bespoke credenza storage, textured designer accent wall, plush guest sofa, and park view glazing.',
    },
    {
      id: 'int-009',
      division: 'Interiors',
      category: 'Corporate Atriums',
      title: 'Double-Height Glass Galleria & Atrium Walkway',
      location: 'Cyber City, Gurugram',
      year: '2024',
      status: 'Completed',
      area: '6,800 sq.ft',
      coverImage: '/images/interiors/corporate-glass-atrium.jpg',
      images: ['/images/interiors/corporate-glass-atrium.jpg'],
      specs: [
        'Spider-Fitting Glass Facade',
        'Italian Statuario Floor Finish',
        'Indoor Landscaping',
      ],
      description:
        'Monumental glass facade atrium with white architectural columns, reflective mirror-finish marble floor, frameless structural glazing, and sculpted indoor planters.',
    },
    {
      id: 'int-010',
      division: 'Interiors',
      category: 'Auditoriums',
      title: 'Smart Training Hall & Interactive Classroom',
      location: 'Sepco Academic Wing, Durgapur',
      year: '2025',
      status: 'Ongoing',
      area: '2,600 sq.ft',
      coverImage: '/images/interiors/smart-classroom-training.jpg',
      images: [
        '/images/interiors/smart-classroom-training.jpg',
        '/images/interiors/seminar-moot-court.jpg',
      ],
      specs: [
        'Interactive Projection System',
        'Ergonomic Swivel Desks',
        'Anti-Glare Modular Ceiling',
      ],
      description:
        'Multi-seat smart corporate training hall with ceiling-recessed modular LED panels, motorized projection system, digital blackboard, and ergonomic dual-tone swivel study stations.',
    },
  ],

  realtor: [
    {
      id: 'real-001',
      division: 'Realtor',
      title: 'The Anubhuti Heritage Oasis & Luxury Resort Villas',
      location: 'Salt Lake Sector 5, Kolkata',
      year: '2025',
      status: 'Ongoing',
      propertyType: 'Residential',
      price: 'Coming Soon / Pre-Launch',
      area: '4,800 – 6,500 sq.ft',
      coverImage: '/images/realtor/heritage-resort-villa-night.jpg',
      images: [
        '/images/realtor/heritage-resort-villa-night.jpg',
        '/images/realtor/resort-estate-aerial-pool.jpg',
      ],
      specs: [
        '4 & 5 BHK Resort Villas',
        'Heritage Arch Architecture',
        'Private Landscaped Garden',
      ],
      description:
        'Bespoke heritage-inspired luxury resort villas featuring grand traditional arched architecture, ambient warm night illumination, private courtyards, landscaped gardens, and high-end club amenities.',
    },
    {
      id: 'real-002',
      division: 'Realtor',
      title: 'The Grand Palm Resort Estate & Gated Enclave',
      location: 'Sepco, Durgapur',
      year: '2025',
      status: 'Ongoing',
      propertyType: 'Residential',
      price: 'Coming Soon / Pre-Launch',
      area: '3,200 – 7,500 sq.ft',
      coverImage: '/images/realtor/resort-estate-aerial-pool.jpg',
      images: [
        '/images/realtor/resort-estate-aerial-pool.jpg',
        '/images/realtor/heritage-resort-villa-night.jpg',
      ],
      specs: [
        'Freehold Plots & Villas',
        'Olympic-Size Azure Pool',
        'Gated Perimeter Security',
      ],
      description:
        'Masterplanned gated luxury enclave with illuminated tree-lined walkways, Olympic-size azure swimming pool, poolside pavilion cabanas, and premium freehold residential plots and villas.',
    },
    {
      id: 'real-003',
      division: 'Realtor',
      title: 'The Sovereign Corporate Suites & IT Floorplates',
      location: 'Salt Lake Sector 5, Kolkata',
      year: '2024',
      status: 'Completed',
      propertyType: 'Commercial',
      price: '₹1.85 Lac/mo',
      area: '3,200 – 12,000 sq.ft',
      coverImage: '/images/construction/commercial-webel-tower.jpg',
      images: ['/images/construction/commercial-webel-tower.jpg'],
      specs: [
        'Grade-A IT Hub Location',
        '100% DG Power Backup',
        'Fibre-Optic Ready',
      ],
      description:
        'Grade-A commercial office floorplates with flexible open layouts, executive meeting pods, high-speed fiber backbone, and basement multi-car parking in Kolkata’s premier tech corridor.',
    },
    {
      id: 'real-004',
      division: 'Realtor',
      title: 'Anubhuti Green Enclave High-Rise Residences',
      location: 'Sepco Gated Corridor, Durgapur',
      year: '2024',
      status: 'Completed',
      propertyType: 'Residential',
      price: '₹1.45 Cr Onwards',
      area: '1,850 – 2,400 sq.ft',
      coverImage: '/images/construction/residential-green-enclave-render.jpg',
      images: ['/images/construction/residential-green-enclave-render.jpg'],
      specs: [
        '3 & 4 BHK Condominiums',
        'Clubhouse & Gymnasium',
        'Covered Car Parking',
      ],
      description:
        'Contemporary 3 & 4 BHK premium high-rise apartments with landscaped central greens, private cantilevered balconies, modern clubhouse, and children’s play avenues.',
    },
    {
      id: 'real-005',
      division: 'Realtor',
      title: 'Bank of India Square Commercial Flagship Floors',
      location: 'Salt Lake Sector 5, Kolkata',
      year: '2025',
      status: 'Completed',
      propertyType: 'Commercial',
      price: '₹4.90 Cr',
      area: '4,600 sq.ft',
      coverImage: '/images/construction/bank-of-india-tower.jpg',
      images: ['/images/construction/bank-of-india-tower.jpg'],
      specs: [
        'Main Arterial Highway',
        'Glass Atrium Lobby',
        'Full Title Clearance',
      ],
      description:
        'Institutional-grade commercial showroom and corporate headquarters floorplates featuring terracotta facade, dedicated visitor parking bays, and 30-year verified freehold title.',
    },
    {
      id: 'real-006',
      division: 'Realtor',
      title: 'Sepco Parkview Contemporary Apartments',
      location: 'Sepco Township, Durgapur',
      year: '2024',
      status: 'Completed',
      propertyType: 'Residential',
      price: '₹88 Lac Onwards',
      area: '1,550 sq.ft',
      coverImage: '/images/construction/residential-modern-apartment-complex.jpg',
      images: ['/images/construction/residential-modern-apartment-complex.jpg'],
      specs: [
        'Ready for Registry',
        '24/7 Gated Security',
        'Landscaped Frontage',
      ],
      description:
        'Move-in ready 3 BHK family apartments crafted with exposed terracotta elevations, sunlit balconies, interlocking paved driveways, and RERA-verified documentation.',
    },
  ],
};

/**
 * Division Metadata Configuration
 * Used by the reusable DivisionPage template, Homepage "Our Divisions" cards, and Navbar dropdown.
 */
export const DIVISIONS_META = [
  {
    key: 'construction',
    name: 'Anubhuti Construction',
    shortName: 'Construction',
    badge: 'Civil & Structural Division',
    badgeClass: 'badge-construction',
    path: '/construction',
    modalDivision: 'Construction',
    tagline: 'Landmark civil engineering & turnkey high-rise infrastructure.',
    bannerDescription:
      'From Grade-A corporate towers and institutional residential campuses to modern housing enclaves, Anubhuti Construction delivers structural precision and punctual handover.',
    heroImage: '/images/hero/construction.webp',
    comingSoon: false,
  },
  {
    key: 'interiors',
    name: 'Anubhuti Interiors',
    shortName: 'Interiors',
    badge: 'Interior Architecture Division',
    badgeClass: 'badge-interiors',
    path: '/interiors',
    modalDivision: 'Interiors',
    tagline: 'Bespoke turnkey living, corporate atriums & luxury fit-outs.',
    bannerDescription:
      'Turnkey residential and commercial interior architecture crafted with imported marble inlays, executive boardrooms, acoustic auditoriums, and custom lighting.',
    heroImage: '/images/hero/interiors.webp',
    comingSoon: false,
  },
  {
    key: 'realtor',
    name: 'Anubhuti Realtor',
    shortName: 'Realtor',
    badge: 'Real Estate & Advisory Division',
    badgeClass: 'badge-realtor',
    path: '/realtor',
    modalDivision: 'Realtor',
    tagline: 'Verified luxury residences, gated enclaves & commercial advisory.',
    bannerDescription:
      'Discover title-verified luxury villas, gated freehold estates, and Grade-A commercial floorplates across Kolkata (Salt Lake Sector 5) and Durgapur (Sepco).',
    heroImage: '/images/hero/realtor.webp',
    comingSoon: false,
  },
  {
    key: 'hospitality',
    name: 'Anubhuti World Class Hospitality',
    shortName: 'Hospitality',
    badge: 'World Class Hospitality',
    badgeClass: 'badge-gold',
    path: '/hospitality',
    modalDivision: 'General',
    tagline: 'Boutique suites, heritage stays & curated hospitality experiences.',
    bannerDescription:
      'Something exceptional is on its way. Anubhuti World Class Hospitality will bring refined architectural comfort, warm dining, and signature guest service.',
    heroImage: '/images/hero/hospitality.webp',
    comingSoon: true,
  },
];

export default PROJECTS_BY_DIVISION;
