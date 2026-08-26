import { Product } from '../types';

export const PRODUCTS: Product[] = [
  // {
  //   id: 'nature-breeze',
  //   name: 'Nature Breeze',
  //   shortName: 'Nature Breeze',
  //   tagline: 'Ultra-Low Power Evaporative & Natural Climate Cooling System',
  //   category: 'Climate & Cooling',
  //   summary: 'A revolutionary zero-compressor ambient air cooling and ventilation system that delivers crisp, fresh, and cooled air using up to 90% less electricity than standard AC units.',
  //   fullDescription: 'Nature Breeze leverages biomimetic evaporative cooling dynamics and cross-flow airflow channels to deliver powerful, fresh-air climate comfort across residential and commercial spaces. Operating without power-hungry chemical compressors or hazardous refrigerants, Nature Breeze operates effortlessly on low-capacity solar systems, inverters, and battery banks.',
  //   keyHighlights: [
  //     '90% Less Electricity Than Traditional Air Conditioners',
  //     '100% Fresh Air Exchange (Zero Stale Air Recirculation)',
  //     'Runs Easily on Low-Wattage Solar & Inverter Systems',
  //     'Integrated Dust, Pollen & Allergen Filtration Matrix'
  //   ],
  //   schematicData: {
  //     title: 'Nature Breeze Evaporative Air Cooling & Filtration Loop',
  //     subtitle: 'Click any node on the blueprint to inspect component telemetry',
  //     nodes: [
  //       { id: '1', x: 18, y: 35, title: 'Ambient Air Intake & Pre-Filter', description: 'Dual-stage HEPA and mesh pre-filter capturing dust, pollen, and airborne particles.', metric: 'Air Quality: PM2.5 Filtered' },
  //       { id: '2', x: 45, y: 25, title: 'Biomimetic Evaporative Matrix', description: 'High-efficiency cellulose honeycomb pad providing maximum sensible heat reduction.', metric: 'Temp Drop: -8°C to -12°C' },
  //       { id: '3', x: 75, y: 40, title: 'Whisper-Quiet Brushless EC Blower', description: 'Ultra-efficient DC variable speed motor delivering high cubic airflow at low watts.', metric: 'Power Draw: 85W' },
  //       { id: '4', x: 50, y: 70, title: 'Directional Fresh Air Diffuser', description: 'Motorized oscillating louver matrix delivering fresh cooled air into living zones.', metric: 'Flow Rate: 3,200 m³/h' }
  //     ],
  //     energyFlowText: 'Warm Ambient Intake → Particulate Pre-Filter → Biomimetic Moisture Exchange → Quiet EC Blower → Fresh Cooled Output'
  //   },
  //   specs: [
  //     { label: 'Power Consumption', value: '65W – 220W Peak' },
  //     { label: 'Cooling Capacity', value: 'Equivalent to 12,000 – 36,000 BTU' },
  //     { label: 'Air Delivery Rate', value: '1,500 – 6,500 m³/hr' },
  //     { label: 'Water Consumption', value: '1.5 – 3.5 L/hr' },
  //     { label: 'Noise Rating', value: '< 38 dB Whisper-Quiet' }
  //   ],
  //   variations: [
  //     {
  //       name: 'Nature Breeze Home 12K',
  //       capacity: '12,000 BTU Equivalent / Single Room',
  //       idealFor: 'Bedrooms, apartments & single room cooling',
  //       efficiency: '65W Peak Power Draw',
  //       keyFeatures: ['Compact footprint', 'Integrated dust filter', 'Quiet night mode']
  //     },
  //     {
  //       name: 'Nature Breeze Executive 24K',
  //       capacity: '24,000 BTU Equivalent / Living Areas',
  //       idealFor: 'Open-plan living rooms, offices & restaurant dining areas',
  //       efficiency: '140W Peak Power Draw',
  //       keyFeatures: ['Dual evaporative pads', 'Remote app control', 'Auto-water refill sensor']
  //     },
  //     {
  //       name: 'Nature Breeze Commercial 36K+',
  //       capacity: '36,000+ BTU Modular Industrial Unit',
  //       idealFor: 'Hospitals, schools, event halls, churches & warehouses',
  //       efficiency: '220W Peak Power Draw',
  //       keyFeatures: ['High-volume ducted airflow', 'Heavy-duty weather casing', 'Building management system interface']
  //     }
  //   ],
  //   targetAudience: {
  //     who: [
  //       'Homeowners and apartments seeking dramatic cooling power cuts',
  //       'Safari lodges, eco-resorts & hotels in hot tropical climates',
  //       'Schools, churches, halls & medical clinics needing fresh air',
  //       'Off-grid solar homes with limited inverter or battery storage'
  //     ],
  //     why: [
  //       'Consumes up to 90% less electricity than standard compressor air conditioning',
  //       'Operates continuously on small solar setups without tripping inverters',
  //       'Delivers 100% fresh, filtered outdoor air rather than recycling dry stale indoor air'
  //     ],
  //     painPointsSolved: [
  //       'High electricity bills caused by heavy air conditioning compressors',
  //       'Inverters tripping and batteries running flat during hot summer afternoons',
  //       'Stale indoor air, dry skin, and throat irritation from conventional AC units'
  //     ]
  //   },
  //   heroImage: 'https://images.unsplash.com/photo-1585338107529-13afc5f02586?auto=format&fit=crop&w=1200&q=80',
  //   illustrationImage: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80'
  // },

  {
  id: 'nature-breeze',
  name: 'Nature Breeze',
  shortName: 'Nature Breeze',
  tagline: 'Low-Power Fresh-Air Cooling & Filtration System',
  category: 'Climate & Cooling',

  summary:
    'A low-power fresh-air cooling and filtration system that draws in cool outdoor air, filters it, and circulates it throughout indoor spaces while reducing cooling costs by up to 94%.',

  fullDescription:
    'Nature Breeze is designed to provide a simple, energy-efficient alternative to conventional air conditioning by drawing in outdoor air, filtering it, and circulating the cleaner, cooler air throughout a room. Instead of relying on a power-hungry compressor system, Nature Breeze takes advantage of naturally cooler outdoor conditions, making it particularly suitable for nighttime use and rainy or cooler days. Its integrated air filtration helps reduce dust and airborne particles, addressing the need for cleaner indoor air in environments where outdoor air quality can be poor. With its very low power consumption, Nature Breeze can also operate comfortably with solar systems, inverters, and battery storage.',

  keyHighlights: [
    'Up to 94% Lower Cooling Costs',
    'Draws in Fresh Outdoor Air Instead of Recirculating Stale Indoor Air',
    'Integrated Air Filtration for Cleaner Indoor Air',
    'Very Low Power Consumption',
    'Ideal for Nighttime and Rainy-Day Cooling',
    'Compatible with Solar, Inverter & Battery Systems'
  ],

  schematicData: {
    title: 'Nature Breeze Fresh-Air Cooling & Filtration Flow',
    energyFlowText:
      'Cool Outdoor Air → Air Filtration → Cooling & Air Movement → Fresh Cooled Air → Indoor Space'
  },

  specs: [
    {
      label: 'Cooling Cost Reduction',
      value: 'Up to 94%'
    },
    {
      label: 'Power Consumption',
      value: 'Low-Power Operation'
    },
    {
      label: 'Air Source',
      value: 'Fresh Outdoor Air'
    },
    {
      label: 'Air Treatment',
      value: 'Integrated Air Filtration'
    },
    {
      label: 'Recommended Use',
      value: 'Nighttime & Rainy/Cooler Days'
    }
  ],

  variations: [
    {
      name: 'Nature Breeze Home',
      capacity: 'Single-Room Cooling',
      idealFor:
        'Bedrooms, apartments, small offices and individual rooms',
      efficiency:
        'Designed for extremely low-power operation',
      keyFeatures: [
        'Compact design',
        'Fresh outdoor air intake',
        'Integrated air filtration',
        'Low-power operation'
      ]
    },

    {
      name: 'Nature Breeze Executive',
      capacity: 'Large-Room Cooling',
      idealFor:
        'Living rooms, offices, restaurants and larger indoor spaces',
      efficiency:
        'High-efficiency cooling with significantly reduced energy consumption',
      keyFeatures: [
        'Higher-volume air circulation',
        'Fresh-air intake',
        'Enhanced air filtration',
        'Low operating cost'
      ]
    },

    {
      name: 'Nature Breeze Commercial',
      capacity: 'Large-Scale Indoor Air Cooling',
      idealFor:
        'Schools, hospitals, event halls, offices, hotels and warehouses',
      efficiency:
        'Designed to reduce cooling energy costs in larger spaces',
      keyFeatures: [
        'High-volume fresh-air circulation',
        'Air filtration',
        'Low-power operation',
        'Suitable for solar and backup-power systems'
      ]
    }
  ],

  targetAudience: {
    who: [
      'Homeowners looking to significantly reduce cooling costs',
      'Hotels, eco-resorts and lodges in hot tropical climates',
      'Schools, offices, hospitals and other buildings requiring fresh filtered air',
      'Homes and businesses powered by solar systems, inverters or battery banks',
      'Spaces where cleaner indoor air and continuous fresh-air circulation are important'
    ],

    why: [
      'Can reduce cooling costs by up to 94%',
      'Uses fresh outdoor air rather than simply recirculating indoor air',
      'Helps filter dust and airborne particles before air enters the room',
      'Requires significantly less electricity than conventional compressor-based air conditioning',
      'Works particularly well at night and during rainy or naturally cooler periods',
      'Can operate effectively with low-capacity solar and backup-power systems'
    ],

    painPointsSolved: [
      'High electricity costs associated with conventional air conditioning',
      'Heavy compressor loads that drain batteries and overload inverters',
      'Poor indoor air quality caused by dust and polluted outdoor environments',
      'Stale indoor air caused by continuous recirculation',
      'The need for affordable cooling in homes and businesses with limited power supply'
    ]
  },

  heroImage:
    'https://images.unsplash.com/photo-1585338107529-13afc5f02586?auto=format&fit=crop&w=1200&q=80',

  illustrationImage:
    'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80'
},
  {
    id: 'water-heater',
    name: 'Water Heater',
    shortName: 'Water Heater',
    tagline: 'Zero-Carbon High Efficiency Solar Thermal Water Heating',
    category: 'Thermal Innovations',
    summary: 'An advanced eco-friendly solar thermal water heating system engineered for extreme climate resilience and instant high-temperature water supply without heavy grid reliance.',
    fullDescription: 'The Envac Water Heater utilizes Envac’s proprietary thermal absorption coils and dual-chamber heat exchangers to capture ambient solar heat and store thermal energy efficiently. Even in cold winter conditions, it uses micro-vacuum insulation technology to retain water temperatures above 65°C, reducing electric heating bills by up to 82%.',
    keyHighlights: [
      'Dual-Chamber Micro-Vacuum Heat Retention',
      'Anti-Freezing Thermal Glycol Secondary Loop',
      'Instantaneous High Flow Rate Heat Exchanger',
      '82% Average Grid Energy Cost Reduction'
    ],
    schematicData: {
      title: 'Water Heater Thermal Absorption & Circulation Loop',
      subtitle: 'Click any node on the blueprint to inspect component telemetry',
      nodes: [
        { id: '1', x: 18, y: 35, title: 'Solar Thermal Collector Array', description: 'High-transmittance toughened glass vacuum tubes capturing solar radiation.', metric: 'Absorptivity: 96%' },
        { id: '2', x: 45, y: 25, title: 'Primary Glycol Heat Exchanger', description: 'Closed-loop non-toxic fluid transfer core preventing winter freezing.', metric: 'Fluid Temp: 85°C' },
        { id: '3', x: 75, y: 40, title: 'Dual-Chamber Thermal Storage Vessel', description: 'Double-walled polyurethane insulated tank preserving heat up to 72 hours.', metric: 'Heat Loss: <1.2°C/24h' },
        { id: '4', x: 50, y: 70, title: 'Smart Mixing Valve & Pump Control', description: 'Automated digital valve regulating outlet water temperature safely.', metric: 'Target Temp: 55°C' }
      ],
      energyFlowText: 'Solar Heat Absorption → Closed-Loop Glycol Exchange → Insulated Storage → Thermostatic Delivery'
    },
    specs: [
      { label: 'Thermal Capacity', value: '150L - 1000L' },
      { label: 'Operating Temp Range', value: '-25°C to 55°C' },
      { label: 'Heating Efficiency', value: '94% COP Equivalent' },
      { label: 'Tank Material', value: 'SUS316L Food-Grade Stainless Steel' },
      { label: 'Backup System', value: 'Integrated Dual AC/DC Hybrid Booster' }
    ],
    variations: [
      {
        name: 'Water Heater Home 150L',
        capacity: '150 Liters / 3-4 Person Household',
        idealFor: 'Single-family residences and eco-villas',
        efficiency: '80% Power Offset',
        keyFeatures: ['Compact rooftop mount', 'Integrated smart app display', 'Anti-scald automated mixing']
      },
      {
        name: 'Water Heater Executive 300L',
        capacity: '300 Liters / 6-8 Person Household',
        idealFor: 'Large homes, duplexes & bed & breakfast facilities',
        efficiency: '86% Power Offset',
        keyFeatures: ['Dual collector panels', 'Booster heat pump ready', 'Storm-resistant frame']
      },
      {
        name: 'Water Heater Commercial 1000L+',
        capacity: '1000L - 5000L Modular Array',
        idealFor: 'Hotels, hospitals, hostels & food processors',
        efficiency: '92% Power Offset',
        keyFeatures: ['Multi-manifold coupling', 'PLC building management system integration', 'Redundant circulation pumps']
      }
    ],
    targetAudience: {
      who: [
        'Residential homeowners seeking dramatic power bill cuts',
        'Hotels, resorts, and guesthouses with high daily hot water demand',
        'Healthcare facilities & hospitals requiring reliable warm water',
        'Commercial laundries and sports complexes'
      ],
      why: [
        'Massive savings on electric grid or diesel boiler water heating costs',
        'Works seamlessly during power outages via solar thermal gravity feed',
        'Extremely durable build designed to withstand severe winter freezes and harsh UV'
      ],
      painPointsSolved: [
        'High monthly electricity bills from standard electric geysers',
        'No hot water during winter load shedding or power cuts',
        'Frequent boiler corrosion and element burnout in hard water areas'
      ]
    },
    heroImage: 'https://images.unsplash.com/photo-1508873696983-2df515122519?auto=format&fit=crop&w=1200&q=80',
    illustrationImage: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'water-distiller',
    name: 'Envac Water Distiller',
    shortName: 'Water Distiller',
    tagline: 'Solar Thermal Desalination & High-Purity Water Distillation',
    category: 'Water & Thermal',
    summary: 'Zero-chemical, thermal solar-powered distillation unit that purifies borehole, brackish, or contaminated water into 99.9% pure distilled drinking and medical grade water.',
    fullDescription: 'The Envac Water Distiller uses concentrated solar thermal evaporation combined with multi-stage condensation coils. It effectively removes heavy metals, pathogens, dissolved solids, microplastics, and salinity without requiring expensive consumable filter cartridges or high grid electricity.',
    keyHighlights: [
      '99.9% Purity Distillation (Zero TDS Output Option)',
      '100% Solar Driven Evaporation Cycle',
      'Self-Cleaning Mineral Crystallization Chamber',
      'Zero Filter Replacement Maintenance'
    ],
    schematicData: {
      title: 'Multi-Stage Thermal Distillation Process',
      subtitle: 'Hover or click nodes to explore the solar evaporation & condensation cycle',
      nodes: [
        { id: '1', x: 15, y: 55, title: 'Raw Water Inflow & Pre-Heater', description: 'Incoming supply heat exchanger reclaims latent heat from outgoing distillate.', metric: 'Preheat: 45°C' },
        { id: '2', x: 40, y: 30, title: 'Solar Thermal Boiler Chamber', description: 'Parabolic concentrator vaporizes raw water at controlled boiling points.', metric: 'Vapor Rate: 28L/hr' },
        { id: '3', x: 70, y: 25, title: 'Condenser Coil Array', description: 'Medical-grade stainless coil converts vapor back into ultra-pure liquid.', metric: 'Purity: 0-2 PPM TDS' },
        { id: '4', x: 82, y: 65, title: 'Purified Water Storage Vessel', description: 'Aseptic UV-sanitized stainless reservoir for safe long-term storage.', metric: 'Capacity: 500L' }
      ],
      energyFlowText: 'Contaminated Inflow → Solar Pre-Heat → Vacuum Boiling → Pure Vapor Condensation → Aseptic Storage'
    },
    specs: [
      { label: 'Distillation Yield', value: '50L - 2,000L / day' },
      { label: 'Water Quality', value: 'Pure Distilled (< 2 PPM TDS)' },
      { label: 'Power Source', value: 'Solar Thermal Concentrator + PV Boost' },
      { label: 'Core Material', value: '316 Titanium-Stabilized Stainless Steel' },
      { label: 'Maintenance Cycle', value: 'Automated Mineral Flush Every 30 Days' }
    ],
    variations: [
      {
        name: 'EcoDistill 50 (Lab & Home)',
        capacity: '50 Liters / day',
        idealFor: 'Medical clinics, laboratories & off-grid households',
        efficiency: 'Zero Grid Requirement',
        keyFeatures: ['Countertop / small pad footprint', 'Automatic purity monitoring', 'Direct mineral dosing option']
      },
      {
        name: 'AgriDistill 500 (Farm & Estate)',
        capacity: '500 Liters / day',
        idealFor: 'High-value agriculture, hydroponics & rural communities',
        efficiency: '95% Thermal Efficiency',
        keyFeatures: ['Solar tracker integration', 'Heavy brackish water capability', 'Rugged outdoor frame']
      },
      {
        name: 'Industrial Distill System',
        capacity: '2,000L - 10,000L / day',
        idealFor: 'Pharmaceutical, beverage manufacturing & mining camps',
        efficiency: 'Multi-Effect Heat Recovery',
        keyFeatures: ['PLC control panel', 'Continuous 24/7 output with Storex heat battery', 'CIP automated washing']
      }
    ],
    targetAudience: {
      who: [
        'Off-grid farms and rural settlements with salty or polluted borehole water',
        'Hospitals, medical labs, and dental clinics needing distilled water',
        'Beverage, cosmetic, and chemical manufacturers',
        'Eco-resorts operating in island or coastal saline environments'
      ],
      why: [
        'Eliminates ongoing cost of buying bottled or distilled water',
        'No replacement membrane filters required (unlike Reverse Osmosis)',
        'Produces purest water quality regardless of incoming water contamination'
      ],
      painPointsSolved: [
        'High cost and supply delay of purchasing bottled distilled water',
        'High maintenance and frequent membrane fouling in traditional RO systems',
        'Health hazards from heavy metals and fluoride in rural well water'
      ]
    },
    heroImage: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4e?auto=format&fit=crop&w=1200&q=80',
    illustrationImage: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'cloths-dryer',
    name: 'Envac Eco Cloths Dryer',
    shortName: 'Cloths Dryer',
    tagline: 'Ultra-Low Energy Thermal Recirculating Clothes Drying System',
    category: 'Thermal Innovations',
    summary: 'A revolutionary closed-loop thermal heat exchange dryer that dries large laundry loads in cold or humid weather using a fraction of conventional electric power.',
    fullDescription: 'Traditional tumble dryers consume up to 3,000W-5,000W of electricity per cycle. The Envac Cloths Dryer employs a proprietary closed-loop thermal condensation dehumidification technique coupled with Envac thermal collectors. It dries fabrics safely at low temperatures without shrinking clothes, using under 400W.',
    keyHighlights: [
      '88% Energy Savings Compared to Standard Dryers',
      'Fabric Protection Gentle Low-Temp Drying (45°C - 55°C)',
      'Zero Exhaust Venting Required (Self-Condensing)',
      'Rapid High Volume Commercial Throughput'
    ],
    schematicData: {
      title: 'Closed-Loop Dehumidifying Heat Transfer Diagram',
      subtitle: 'Click components to inspect moisture removal cycle telemetry',
      nodes: [
        { id: '1', x: 20, y: 40, title: 'Thermal Drying Chamber', description: 'Insulated convection cabinet where warm air absorbs moisture from garments.', metric: 'Chamber Air: 50°C' },
        { id: '2', x: 50, y: 30, title: 'Heat Pump Condensation Core', description: 'Reclaims latent heat while extracting moisture into condensed liquid.', metric: 'Dehumid Rate: 4.2L/hr' },
        { id: '3', x: 75, y: 60, title: 'Recirculating Blower & Dust Catch', description: 'HEPA lint filter and low-wattage brushless fan driving air loop.', metric: 'Power Draw: 380W' },
        { id: '4', x: 40, y: 75, title: 'Condensate Water Collector', description: 'Stores distilled laundry runoff for secondary non-potable re-use.', metric: 'Yield: 3-5L / cycle' }
      ],
      energyFlowText: 'Warm Dry Air Intake → Moisture Absorption → Cold Vapor Condensation → Heat Recovery → Recirculation'
    },
    specs: [
      { label: 'Energy Consumption', value: '350W - 650W max' },
      { label: 'Cycle Duration', value: '35 - 50 mins' },
      { label: 'Drying Tech', value: 'Closed-Loop Heat Pump Dehumidifier' },
      { label: 'Noise Rating', value: '< 48 dB Quiet Operation' },
      { label: 'Control Screen', value: 'Digital Touch Controller + Auto-Moisture Sensor' }
    ],
    variations: [
      {
        name: 'Envac SmartDry Residential 9kg',
        capacity: '9kg Dry Weight',
        idealFor: 'Apartments, homes & cold climate residences',
        efficiency: '380W Peak Draw',
        keyFeatures: ['Compact cabinet design', 'Woolmark gentle cycle', 'App notification on dry']
      },
      {
        name: 'Envac Commercial Chamber 25kg',
        capacity: '25kg Dry Weight',
        idealFor: 'Commercial laundromats, hotels & uniform rooms',
        efficiency: '600W Peak Draw',
        keyFeatures: ['Multi-rack slide hanging', 'Disinfection UV-C lamp option', 'Rapid moisture exhaust']
      }
    ],
    targetAudience: {
      who: [
        'Homeowners wanting fast drying in winter or damp rainy seasons',
        'Off-grid solar homes where traditional dryers trip the inverter',
        'Hotels, sports clubs, hostels, and commercial laundries'
      ],
      why: [
        'Allows drying clothes on solar/battery power without draining stored energy',
        'Extends clothes lifespan by avoiding high-heat tumble damage',
        'No wall hole or exhaust ducting required'
      ],
      painPointsSolved: [
        'High electricity bills from conventional clothes dryers',
        'Inability to run dryers during load shedding or on battery power',
        'Damp, smelly clothes in cold humid winters or rainy weather'
      ]
    },
    heroImage: 'https://images.unsplash.com/photo-1517677208171-0bc6725a3e60?auto=format&fit=crop&w=1200&q=80',
    illustrationImage: 'https://images.unsplash.com/photo-1582735689369-4fe89db7114c?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'envac-storex',
    name: 'Envac Storex',
    shortName: 'Envac Storex',
    tagline: 'High-Density Modular Battery Energy Storage System (BESS)',
    category: 'Energy Storage',
    summary: 'Industrial-grade, ultra-safe LiFePO4 battery storage enclosure engineered for high power discharge, 15+ year operational life, and seamless solar/grid integration.',
    fullDescription: 'Envac Storex is our modular scalable energy storage platform designed to withstand harsh environmental conditions. Featuring smart active thermal management, grade-A prismatic LiFePO4 cells, and multi-tier fire suppression, Storex powers homes, industrial plants, and agricultural facilities through blackouts with zero interruption.',
    keyHighlights: [
      '6,000+ Deep Cycles at 90% Depth of Discharge (DoD)',
      'Integrated Liquid / HVAC Active Thermal Control',
      'Modular Expansion from 10 kWh up to 2.5 MWh',
      'Ultra-Fast < 5ms Microgrid Backup Transfer'
    ],
    schematicData: {
      title: 'Storex BESS Internal Architecture & BMS Safety Net',
      subtitle: 'Click nodes to inspect voltage, temperature & battery balance telemetry',
      nodes: [
        { id: '1', x: 22, y: 30, title: 'Prismatic LiFePO4 Module Stack', description: 'Tier-1 high capacity cells arranged in isolated fire-safe trays.', metric: 'Nominal Volts: 51.2V / tray' },
        { id: '2', x: 48, y: 25, title: 'Master Smart BMS & Active Balancer', description: 'Monitors millivolt cell balance, state of charge (SoC), and state of health (SoH).', metric: 'Balancing: 5A Active' },
        { id: '3', x: 78, y: 45, title: 'Bi-Directional Power Inverter Interface', description: 'High efficiency DC-AC conversion stage supporting high surge loads.', metric: 'Efficiency: 98.2%' },
        { id: '4', x: 45, y: 70, title: 'Automated Aerosol Fire & Climate Protection', description: 'Self-activating fire suppression and HVAC temperature control.', metric: 'Target Temp: 22°C ± 2°C' }
      ],
      energyFlowText: 'Solar DC / Grid Inflow → BMS Cell Balancing → High-Density Stored Energy → Ultra-Fast AC Discharge'
    },
    specs: [
      { label: 'Energy Storage Capacity', value: '10.2 kWh - 2.5 MWh' },
      { label: 'Chemistry', value: 'Lithium Iron Phosphate (LiFePO4)' },
      { label: 'Cycle Life', value: '> 6,000 Cycles @ 90% DoD' },
      { label: 'Operating Temperature', value: '-20°C to 60°C with HVAC' },
      { label: 'Communication Interface', value: 'CANbus, RS485, Modbus TCP, Wi-Fi / 4G' }
    ],
    variations: [
      {
        name: 'Storex Wall-Mount 10.2 kWh',
        capacity: '10.2 kWh / 100Ah @ 51.2V',
        idealFor: 'Residential homes & small offices',
        efficiency: '98% Round-Trip',
        keyFeatures: ['Slim wall design', 'Plug-and-play CANbus connection', '10 Year Warranty']
      },
      {
        name: 'Storex Tower 30.7 kWh',
        capacity: '30.7 kWh Modular Rack',
        idealFor: 'Large estates, commercial shops & solar microgrids',
        efficiency: '98% Round-Trip',
        keyFeatures: ['Hot-swappable trays', 'Integrated DC circuit breakers', 'Real-time cloud monitoring']
      },
      {
        name: 'Storex Containerized 500 kWh - 2.5 MWh',
        capacity: '500 kWh - 2.5 MWh ISO Container',
        idealFor: 'Factories, utility sub-stations, mining & solar farms',
        efficiency: '97.5% System Level',
        keyFeatures: ['Built-in HVAC & aerosol fire system', 'ALMS & MBBS integrated controller', 'Grid frequency stabilization']
      }
    ],
    targetAudience: {
      who: [
        'Commercial businesses suffering financial loss from frequent grid outages',
        'Off-grid estates and mini-grids seeking long-life storage',
        'Industrial factories wanting peak-shaving to reduce electricity demand charges'
      ],
      why: [
        'Eliminates noisy, expensive diesel generator operating costs',
        'Safe LiFePO4 chemistry with zero thermal runaway hazard',
        '15+ year lifespan backed by factory warranty and local support'
      ],
      painPointsSolved: [
        'Daily grid load shedding interrupting business operations',
        'High cost of running diesel generators ($0.45+/kWh vs $0.08/kWh solar+storage)',
        'Premature battery death in cheap lead-acid or low-grade lithium batteries'
      ]
    },
    heroImage: 'https://images.unsplash.com/photo-1558441719-678280814963?auto=format&fit=crop&w=1200&q=80',
    illustrationImage: 'https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'alms',
    name: 'Automated Load Management System',
    shortName: 'Automated Load Management System',
    tagline: 'Controlled Smart Load Shedding Based on Real-Time Battery Percentage',
    category: 'Smart Control Systems',
    summary: 'Intelligent micro-controller that dynamically prioritizes, throttles, or shuts down heavy electrical loads based on live battery State-of-Charge (SoC) to guarantee 24/7 power for critical devices.',
    fullDescription: 'The Envac ALMS (Automated Load Management System) prevents unexpected battery depletion and inverter trips. By continuously reading battery voltage and SoC from Envac Storex or third-party batteries, ALMS automatically manages heavy appliances (HVAC, water heaters, pumps, EV chargers, dryers) in real time according to user-defined priority levels.',
    keyHighlights: [
      'Multi-Stage Smart Load Priority (Critical, Essential, Non-Essential)',
      'Prevents Total Battery Drain & Extends Battery Lifespan by 3x',
      'Dynamic Frequency Shift & Inverter Overload Prevention',
      'Mobile App & OLED Physical Panel Configuration'
    ],
    schematicData: {
      title: 'ALMS Logic Control & Load Prioritization Circuit',
      subtitle: 'Click components to simulate load shedding triggers at varying battery % levels',
      nodes: [
        { id: '1', x: 20, y: 50, title: 'SoC Battery Monitor Input', description: 'Reads real-time battery % and discharge current from BMS.', metric: 'Battery SoC: 42%' },
        { id: '2', x: 48, y: 30, title: 'ALMS Core Micro-PLC Processor', description: 'Executes prioritized load shedding logic algorithms within 10ms.', metric: 'Logic Cycle: 10ms' },
        { id: '3', x: 78, y: 20, title: 'Critical Loads Relay (100% - 10% SoC)', description: 'Sustains lights, security, internet, refrigeration, medical devices.', metric: 'State: ACTIVE' },
        { id: '4', x: 78, y: 50, title: 'Essential Loads Relay (100% - 40% SoC)', description: 'Powers ceiling fans, computers, television, water pumping.', metric: 'State: ACTIVE' },
        { id: '5', x: 78, y: 80, title: 'Heavy Non-Essential Relay (>65% SoC Only)', description: 'Throttles or disconnects AC units, water heaters, EV chargers, pool pumps.', metric: 'State: SHEDDED (Off)' }
      ],
      energyFlowText: 'Battery SoC Monitor → ALMS PLC Engine → Dynamic Relay Switching → Optimized Load Curve'
    },
    specs: [
      { label: 'Relay Channels', value: '4 - 32 Independent Channels' },
      { label: 'Switching Speed', value: '< 8 milliseconds' },
      { label: 'Current Capacity', value: '30A - 200A per channel relay' },
      { label: 'Supported Protocols', value: 'CANbus, Modbus RTU, MQTT, Wi-Fi' },
      { label: 'Battery Compatibility', value: 'Envac Storex, Victron, Pylontech, Growatt, Deye, SMA' }
    ],
    variations: [
      {
        name: 'ALMS Home Lite (4 Channel)',
        capacity: '4 x 32A Smart Relays',
        idealFor: 'Residential solar setups & apartments',
        efficiency: '100% Inverter Protection',
        keyFeatures: ['DIN-rail breaker box panel', 'OLED status display', 'Mobile phone app control']
      },
      {
        name: 'ALMS Pro Commercial (12 Channel)',
        capacity: '12 x 63A Relays with CT Clamps',
        idealFor: 'Offices, supermarkets, hotels & agricultural farms',
        efficiency: 'Smart Peak Demand Shaving',
        keyFeatures: ['Real-time power meter per circuit', 'Custom SoC trigger curves', 'Automated email alerts']
      },
      {
        name: 'ALMS Industrial Matrix (32+ Channel)',
        capacity: '32 Channel Modular PLC Cabinet',
        idealFor: 'Factories, heavy machinery plants & microgrids',
        efficiency: 'Zero Unscheduled Outages',
        keyFeatures: ['Redundant PLC processors', 'SCADA system integration', 'Generator auto start/stop sync']
      }
    ],
    targetAudience: {
      who: [
        'Solar users who experience unexpected inverter trips when heavy appliances start up',
        'Off-grid homeowners wanting to make battery energy last through long rainy nights',
        'Facility managers needing to protect critical servers, cold rooms, and security systems'
      ],
      why: [
        'Ensures critical appliances NEVER run out of power unexpectedly',
        'Saves money by allowing smaller battery banks to perform like much larger systems',
        'Completely automatic — no human intervention needed to turn off appliances'
      ],
      painPointsSolved: [
        'Inverter tripping when someone turns on a water heater or kettle during a blackout',
        'Batteries dying at 3 AM because heavy AC units ran unattended overnight',
        'Shorter battery lifespan caused by deep repetitive high-current discharges'
      ]
    },
    heroImage: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80',
    illustrationImage: 'https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'mbbs',
    name: 'Multi-Bank Battery Systems',
    shortName: 'Multi-Bank Battery Systems',
    tagline: 'Multi-Bank Intelligent Battery Switching, Isolation & Redundancy',
    category: 'Energy Storage & Safety',
    summary: 'Advanced hardware-software matrix system that manages multiple separate battery banks, allowing seamless hot-swapping, mixed-age battery integration, and instant isolated bank failure protection.',
    fullDescription: 'In traditional solar systems, mixing old and new battery banks leads to cross-charging and damaged cells. The Envac MBBS (Multi-Bank Battery System) solves this by isolating individual battery banks electronically. It intelligently switches, balances, or combines banks on demand, preventing circulating currents and ensuring 100% uptime even if one bank fails completely.',
    keyHighlights: [
      'Eliminates Cross-Current Damage Between Mixed Battery Banks',
      'Supports Combining Different Chemistries & Mixed Battery Ages',
      'Instant Fault Isolation — Faulty Bank Disconnects in < 2ms',
      'Continuous Uninterrupted Power During Maintenance'
    ],
    schematicData: {
      title: 'MBBS Multi-Bank Isolation & Switching Architecture',
      subtitle: 'Click bank nodes to simulate bank isolation and fault protection',
      nodes: [
        { id: '1', x: 20, y: 25, title: 'Battery Bank A (Primary LiFePO4)', description: 'High-power main battery bank active during peak daytime loads.', metric: 'Status: ONLINE (52.1V)' },
        { id: '2', x: 20, y: 70, title: 'Battery Bank B (Secondary / Legacy)', description: 'Secondary or legacy battery bank providing extended nighttime reserve.', metric: 'Status: STANDBY (51.8V)' },
        { id: '3', x: 55, y: 48, title: 'MBBS Solid-State Isolation Switch', description: 'Bi-directional MOSFET/IGBT isolation barrier preventing cross-charging.', metric: 'Isolation: > 10MΩ' },
        { id: '4', x: 80, y: 48, title: 'Unified Inverter DC Bus', description: 'Clean stabilized DC voltage delivered to main power inverters.', metric: 'Bus Volts: 52.0V Stable' }
      ],
      energyFlowText: 'Isolated Bank Trays → MBBS Solid-State Switch → Zero Cross-Charge Filter → Clean Inverter DC Bus'
    },
    specs: [
      { label: 'Bank Channels', value: '2 to 8 Independent Battery Banks' },
      { label: 'Max DC Voltage', value: '1,000V DC' },
      { label: 'Current Handling', value: '200A - 1,200A Continuous' },
      { label: 'Isolation Response', value: '< 2 Milliseconds' },
      { label: 'Efficiency', value: '99.6% Peak Switching Efficiency' }
    ],
    variations: [
      {
        name: 'MBBS Dual-Bank 200A',
        capacity: '2 Independent Banks / 200A Max',
        idealFor: 'Residential solar expansions & dual battery setups',
        efficiency: '99.6% Efficiency',
        keyFeatures: ['Compact enclosure', 'Automatic bank rotation', 'Manual bypass switch']
      },
      {
        name: 'MBBS Quad-Bank 600A',
        capacity: '4 Independent Banks / 600A Max',
        idealFor: 'Commercial buildings, solar farms & telecom towers',
        efficiency: '99.5% Efficiency',
        keyFeatures: ['LCD diagnostic screen', 'Individual bank health metering', 'Modbus TCP integration']
      },
      {
        name: 'MBBS Multi-Mega Matrix 1200A',
        capacity: 'Up to 8 Banks / 1,200A Heavy Duty',
        idealFor: 'Industrial plants, hospitals & utility energy storage',
        efficiency: '99.4% Efficiency',
        keyFeatures: ['Solid-state IGBT switching', 'Fire-isolated bank chambers', 'SCADA remote control']
      }
    ],
    targetAudience: {
      who: [
        'Solar owners wanting to expand their existing battery capacity without replacing old batteries',
        'Critical facilities requiring 100% zero-downtime battery redundancy',
        'Telecom base stations and data centers with remote multi-battery installations'
      ],
      why: [
        'Allows adding new battery packs years later without damaging older ones',
        'Guarantees system remains online even if one battery bank experiences a cell fault',
        'Extends overall return on investment for battery infrastructure'
      ],
      painPointsSolved: [
        'Inability to expand battery storage without throwing away older existing batteries',
        'Single battery fault taking down an entire solar installation',
        'Dangerous cross-charging currents when connecting batteries of different ages'
      ]
    },
    heroImage: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80',
    illustrationImage: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'energy-efficiency',
    name: 'Energy Efficiency Systems',
    shortName: 'Energy Efficiency Systems',
    tagline: 'IoT-Driven Solar Sync, Automated Energy Management & Smart Optimization',
    category: 'Smart Automation',
    summary: 'Comprehensive smart home and commercial energy management suite that synchronizes climate control, solar generation, storex storage, and lighting for maximum energy autonomy.',
    fullDescription: 'The Envac Smart Energy System blends edge-AI sensors, smart relays, and automated weather forecasting. It predicts solar generation and household consumption, automatically pre-cooling spaces during peak solar hours, scheduling high-load tasks, and dimming non-critical loads to achieve optimal zero-grid energy management.',
    keyHighlights: [
      'Solar-Predictive Appliance Scheduling',
      'Automated Thermal Pre-Cooling & Pre-Heating',
      'Whole-Home Smart Touch Panel & Voice Control Sync',
      'Real-Time Electricity Tariff & Solar Savings Analytics'
    ],
    schematicData: {
      title: 'Smart Home Energy Ecosystem Integration',
      subtitle: 'Click nodes to inspect automated device control and energy routing',
      nodes: [
        { id: '1', x: 18, y: 25, title: 'Solar Forecast & Weather AI', description: 'Monitors cloud cover and predicts solar yield for next 24 hours.', metric: 'Est. Yield: 42 kWh' },
        { id: '2', x: 50, y: 35, title: 'Central Envac Hub Controller', description: 'Central brain coordinating ALMS, Storex, HVAC, and smart appliances.', metric: 'Latency: < 5ms' },
        { id: '3', x: 80, y: 20, title: 'HVAC & Thermal Management', description: 'Pre-cools/heats thermal water and living spaces during excess solar hours.', metric: 'Set Temp: 21°C' },
        { id: '4', x: 80, y: 65, title: 'Smart Sub-Panel Relays & Lighting', description: 'Controls automated lighting scenes, security, and smart outlets.', metric: 'Active Loads: 1.4 kW' }
      ],
      energyFlowText: 'Weather Forecast → Central Hub AI → Excess Solar Dispatch → Thermal Pre-Cooling & Smart Home Automation'
    },
    specs: [
      { label: 'Control Ecosystem', value: 'Envac Core OS + Matter, Zigbee, Z-Wave, Home Assistant' },
      { label: 'Screen Display', value: '10.1" High-Res Flush Wall Touch Panel' },
      { label: 'Sensor Network', value: 'Wireless Temperature, Motion, Humidity & CT Power Clamps' },
      { label: 'Mobile App', value: 'iOS & Android Envac Smart Energy App' },
      { label: 'Cyber Security', value: 'AES-256 Encrypted Local Control (Works Offline)' }
    ],
    variations: [
      {
        name: 'Envac Smart Home Starter Suite',
        capacity: 'Up to 16 Circuits & Smart Relays',
        idealFor: 'Apartments, townhouses & modern residences',
        efficiency: 'Up to 35% Grid Savings',
        keyFeatures: ['Wall touch panel', 'Mobile app control', 'Solar generation sync']
      },
      {
        name: 'Envac Smart Estate Automation',
        capacity: 'Up to 64 Circuits + Multi-Zone HVAC',
        idealFor: 'Luxury villas, estates & office buildings',
        efficiency: 'Up to 50% Grid Savings',
        keyFeatures: ['Automated motorized blind integration', 'Thermal storage scheduling', 'Occupancy energy saving']
      }
    ],
    targetAudience: {
      who: [
        'Homeowners wanting a modern luxury automated smart home with low electricity costs',
        'Eco-conscious residents looking for seamless control over solar & battery assets',
        'Commercial office owners wanting automated building energy management'
      ],
      why: [
        'Maximizes the value of your solar investment by using excess power locally',
        'Provides total peace of mind with intuitive single-screen control over all energy assets',
        'Enhances security and living comfort through automated schedules'
      ],
      painPointsSolved: [
        'Wasted solar power exported to grid for low feed-in tariffs',
        'Complicated manual operation of solar inverters, heat pumps, and batteries',
        'High utility bills caused by left-on air conditioners and appliances'
      ]
    },
    heroImage: 'https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=1200&q=80',
    illustrationImage: 'https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'fabrications',
    name: 'Custom Fabrication',
    shortName: 'Custom Fabrication',
    tagline: 'Precision Structural Metalwork, Solar Racking & Thermal Enclosures',
    category: 'Engineering & Structural',
    summary: 'Custom heavy-gauge metal fabrication, solar mounting structures, insulated battery enclosures, and precision engineering structures built for extreme outdoor environments.',
    fullDescription: 'Envac Fabrications manufactures specialized structural mounts and protective enclosures engineered specifically for renewable energy hardware. From hot-dip galvanized solar carports and elevated roof racking to IP66 outdoor climate-controlled battery containers and stainless steel thermal manifolds, our custom engineering ensures lifetime structural integrity.',
    keyHighlights: [
      'Hot-Dip Galvanized & Powder-Coated Marine Grade Corrosion Protection',
      'Certified Structural Wind Resilience up to 180 km/h',
      'Precision CNC Plasma & Laser Cut Custom Designs',
      'Turnkey On-Site Structural Fitting & Weld Inspection'
    ],
    schematicData: {
      title: 'Precision Structural Frame & Thermal Enclosure Schematics',
      subtitle: 'Click structural joints to inspect material stress ratings and coating specs',
      nodes: [
        { id: '1', x: 25, y: 30, title: 'Heavy Structural Steel Beam Frame', description: 'CNC folded Q235B/Q355 structural steel with hot-dip galvanization.', metric: 'Zinc Coating: > 85μm' },
        { id: '2', x: 55, y: 30, title: 'Vibration & Sealing Gasket Rail', description: 'EPDM weather-sealed isolation mounts preventing electrolytic corrosion.', metric: 'IP Rating: IP66 Water Tight' },
        { id: '3', x: 80, y: 55, title: 'Thermal Sandwich Insulation Layer', description: 'Fireproof rockwool or polyurethane insulation core protecting equipment.', metric: 'Thermal Resistance: R-28' },
        { id: '4', x: 45, y: 75, title: 'Anchor Foundation Mounting Plate', description: 'Precision laser cut base plates tested for high wind uplift forces.', metric: 'Wind Load: 180 km/h' }
      ],
      energyFlowText: 'Laser Metal Cutting → CNC Folding → Hot-Dip Galvanization → Precision Structural Assembly'
    },
    specs: [
      { label: 'Materials Offered', value: 'Structural Steel Q355B, SUS304/316 Stainless, Anodized Aluminum 6005-T5' },
      { label: 'Surface Finish', value: 'Hot-Dip Galvanized (ISO 1461), Architectural Powder Coat' },
      { label: 'Welding Certification', value: 'AWS D1.1 / ISO 3834 Certified Structural Welders' },
      { label: 'Customization', value: '3D CAD / BIM Custom Fabrication to Architectural Drawings' },
      { label: 'Lifespan Rating', value: '30+ Years Outdoor Service Life' }
    ],
    variations: [
      {
        name: 'Solar Racking & Elevated Carports',
        capacity: 'Single Bay to 100+ Vehicle Commercial Arrays',
        idealFor: 'Parking lots, commercial roofs & ground-mount farms',
        efficiency: 'Maximized Tilt Efficiency',
        keyFeatures: ['Integrated rain guttering', 'Cable management channels', 'Rapid bolt assembly']
      },
      {
        name: 'IP66 Climate Battery & Electrical Cabinets',
        capacity: 'Custom Sizes (Small Wall-Mount to ISO Container size)',
        idealFor: 'Storex BESS, MBBS, high voltage switchgear & transformer housing',
        efficiency: 'Thermal Insulation',
        keyFeatures: ['HVAC cutout mounts', 'Three-point tamper lock', 'Vandal-proof design']
      },
      {
        name: 'Thermal Manifolds & Stainless Steel Skids',
        capacity: 'Custom Fluid Manifolds',
        idealFor: 'Nature Breeze solar hot water arrays & industrial boilers',
        efficiency: 'Zero Leak Guarantee',
        keyFeatures: ['316L Stainless steel', 'Orbital weld finish', 'Pressure tested to 16 Bar']
      }
    ],
    targetAudience: {
      who: [
        'Solar EPC contractors requiring heavy-duty roof or ground mounts',
        'Commercial facility owners wanting dual-purpose solar carports',
        'Industrial projects needing specialized metal enclosures or thermal skids'
      ],
      why: [
        'Custom engineered specifically to fit local site conditions and structural requirements',
        'Built to withstand coastal salt spray, extreme storms, and heavy loads',
        'Direct manufacturer pricing with fast local lead times'
      ],
      painPointsSolved: [
        'Flimsy imported solar mounts collapsing during severe storms',
        'Rust and corrosion destroying battery boxes after only 2-3 years outdoors',
        'Standard off-the-shelf enclosures not fitting custom electrical or plumbing skids'
      ]
    },
    heroImage: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1200&q=80',
    illustrationImage: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1200&q=80'
  }
];

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find(p => p.id === id);
}
