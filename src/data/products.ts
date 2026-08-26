import { Product } from '../types';

export const PRODUCTS: Product[] = [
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
  tagline: 'Smart Solar & Waste-Heat Water Heating',
  category: 'Thermal Innovations',

  summary:
    'An energy-efficient water heating system that harnesses heat from the sun and recovers available waste heat from other devices to provide hot water while significantly reducing heating costs.',

  fullDescription:
    'The Envac Water Heater is designed to reduce the cost and energy required to heat water by making use of readily available heat sources. The system captures thermal energy from sunlight and can also recover waste heat generated by other equipment, putting energy that would otherwise be lost to productive use. This reduces dependence on conventional electric water heating and makes the system particularly suitable for homes, hotels, hospitals and other facilities with high hot-water demand. Available in different capacities, the system can be configured to meet the needs of both residential and commercial applications.',

  keyHighlights: [
    'Harnesses Free Heat from the Sun',
    'Recovers Waste Heat from Other Equipment',
    'Reduces Water Heating Costs',
    'Lower Dependence on Conventional Electric Heating',
    'Available in 300L and 500L Capacities',
    'Suitable for Residential & Commercial Applications'
  ],

  schematicData: {
    title: 'Solar & Waste-Heat Water Heating System',

    energyFlowText:
      'Solar Heat + Recovered Waste Heat → Thermal Transfer → Hot Water Storage → Hot Water Delivery'
  },

  specs: [
    {
      label: 'Available Capacities',
      value: '300L & 500L'
    },
    {
      label: 'Primary Heat Source',
      value: 'Solar Thermal Energy'
    },
    {
      label: 'Heat Recovery',
      value: 'Waste Heat from Other Equipment'
    },
    {
      label: 'Energy Benefit',
      value: 'Reduced Water Heating Costs'
    },
    {
      label: 'Application',
      value: 'Residential & Commercial'
    }
  ],

  variations: [
    {
      name: 'Water Heater 300L',
      capacity: '300 Liters',
      idealFor:
        'Homes, guesthouses, small hotels, offices and other facilities with moderate hot-water demand',
      efficiency:
        'Designed to reduce conventional water heating energy costs',
      keyFeatures: [
        'Solar heat collection',
        'Waste heat recovery',
        'Thermal water storage',
        'Suitable for residential and small commercial applications'
      ]
    },

    {
      name: 'Water Heater 500L',
      capacity: '500 Liters',
      idealFor:
        'Large homes, hotels, hospitals, restaurants and commercial facilities with higher hot-water demand',
      efficiency:
        'Designed for greater hot-water capacity and reduced heating costs',
      keyFeatures: [
        'Higher-capacity thermal storage',
        'Solar heat collection',
        'Waste heat recovery',
        'Suitable for high hot-water demand applications'
      ]
    }
  ],

  targetAudience: {
    who: [
      'Homeowners looking to reduce the cost of heating water',
      'Hotels, resorts and guesthouses with high daily hot-water demand',
      'Hospitals and healthcare facilities requiring reliable hot water',
      'Restaurants, laundries and other businesses with significant hot-water requirements',
      'Commercial facilities looking to make better use of available waste heat'
    ],

    why: [
      'Uses heat from the sun to reduce the energy required for water heating',
      'Recovers useful waste heat from other equipment instead of allowing it to go unused',
      'Reduces dependence on conventional electric water heaters',
      'Helps lower ongoing water heating costs',
      'Available in multiple capacities to match different hot-water requirements'
    ],

    painPointsSolved: [
      'High electricity costs from conventional water heating',
      'Large amounts of energy wasted as heat from operating equipment',
      'High hot-water demand in hotels, hospitals and commercial facilities',
      'Dependence on conventional electric water heaters for daily hot-water needs'
    ]
  },

  heroImage:
    'https://images.unsplash.com/photo-1508873696983-2df515122519?auto=format&fit=crop&w=1200&q=80',

  illustrationImage:
    'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80'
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
    fullDescription: 'Traditional tumble dryers consume up to 3,000W-5,000W of electricity per cycle. The Envac Cloths Dryer employs a proprietary closed-loop thermal condensation dehumidification technique coupled with Envac thermal collectors. It dries fabrics safely at low temperatures without shrinking clothes, using under 60W.',
    keyHighlights: [
      '88% Energy Savings Compared to Standard Dryers',
      'Fabric Protection Gentle Low-Temp Drying (45°C - 55°C)',
      'Zero Exhaust Venting Required (Self-Condensing)',
      'Rapid High Volume Commercial Throughput'
    ],
    schematicData: {
      title: 'Closed-Loop Dehumidifying Heat Transfer Diagram',
      energyFlowText: 'Warm Dry Air Intake → Moisture Absorption → Cold Vapor Condensation → Heat Recovery → Recirculation'
    },
    specs: [
      { label: 'Energy Consumption', value: '60W - 150W max' },
      { label: 'Cycle Duration', value: '50mins - 2hrs' },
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
  // {
  //   id: 'envac-storex',
  //   name: 'Envac Storex',
  //   shortName: 'Envac Storex',
  //   tagline: 'High-Density Modular Battery Energy Storage System (BESS)',
  //   category: 'Energy Storage',
  //   summary: 'Industrial-grade, ultra-safe LiFePO4 battery storage enclosure engineered for high power discharge, 15+ year operational life, and seamless solar/grid integration.',
  //   fullDescription: 'Envac Storex is our modular scalable energy storage platform designed to withstand harsh environmental conditions. Featuring smart active thermal management, grade-A prismatic LiFePO4 cells, and multi-tier fire suppression, Storex powers homes, industrial plants, and agricultural facilities through blackouts with zero interruption.',
  //   keyHighlights: [
  //     '6,000+ Deep Cycles at 90% Depth of Discharge (DoD)',
  //     'Integrated Liquid / HVAC Active Thermal Control',
  //     'Modular Expansion from 10 kWh up to 2.5 MWh',
  //     'Ultra-Fast < 5ms Microgrid Backup Transfer'
  //   ],
  //   schematicData: {
  //     title: 'Storex BESS Internal Architecture & BMS Safety Net',
  //     energyFlowText: 'Solar DC / Grid Inflow → BMS Cell Balancing → High-Density Stored Energy → Ultra-Fast AC Discharge'
  //   },
  //   specs: [
  //     { label: 'Energy Storage Capacity', value: '10.2 kWh - 2.5 MWh' },
  //     { label: 'Chemistry', value: 'Lithium Iron Phosphate (LiFePO4)' },
  //     { label: 'Cycle Life', value: '> 6,000 Cycles @ 90% DoD' },
  //     { label: 'Operating Temperature', value: '-20°C to 60°C with HVAC' },
  //     { label: 'Communication Interface', value: 'CANbus, RS485, Modbus TCP, Wi-Fi / 4G' }
  //   ],
  //   variations: [
  //     {
  //       name: 'Storex Wall-Mount 10.2 kWh',
  //       capacity: '10.2 kWh / 100Ah @ 51.2V',
  //       idealFor: 'Residential homes & small offices',
  //       efficiency: '98% Round-Trip',
  //       keyFeatures: ['Slim wall design', 'Plug-and-play CANbus connection', '10 Year Warranty']
  //     },
  //     {
  //       name: 'Storex Tower 30.7 kWh',
  //       capacity: '30.7 kWh Modular Rack',
  //       idealFor: 'Large estates, commercial shops & solar microgrids',
  //       efficiency: '98% Round-Trip',
  //       keyFeatures: ['Hot-swappable trays', 'Integrated DC circuit breakers', 'Real-time cloud monitoring']
  //     },
  //     {
  //       name: 'Storex Containerized 500 kWh - 2.5 MWh',
  //       capacity: '500 kWh - 2.5 MWh ISO Container',
  //       idealFor: 'Factories, utility sub-stations, mining & solar farms',
  //       efficiency: '97.5% System Level',
  //       keyFeatures: ['Built-in HVAC & aerosol fire system', 'ALMS & MBBS integrated controller', 'Grid frequency stabilization']
  //     }
  //   ],
  //   targetAudience: {
  //     who: [
  //       'Commercial businesses suffering financial loss from frequent grid outages',
  //       'Off-grid estates and mini-grids seeking long-life storage',
  //       'Industrial factories wanting peak-shaving to reduce electricity demand charges'
  //     ],
  //     why: [
  //       'Eliminates noisy, expensive diesel generator operating costs',
  //       'Safe LiFePO4 chemistry with zero thermal runaway hazard',
  //       '15+ year lifespan backed by factory warranty and local support'
  //     ],
  //     painPointsSolved: [
  //       'Daily grid load shedding interrupting business operations',
  //       'High cost of running diesel generators ($0.45+/kWh vs $0.08/kWh solar+storage)',
  //       'Premature battery death in cheap lead-acid or low-grade lithium batteries'
  //     ]
  //   },
  //   heroImage: 'https://images.unsplash.com/photo-1558441719-678280814963?auto=format&fit=crop&w=1200&q=80',
  //   illustrationImage: 'https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&w=1200&q=80'
  // },

  {
  id: 'envac-storex',
  name: 'Envac Storex',
  shortName: 'Envac Storex',
  tagline: 'Smart Thermal Energy Storage for Lower Cooling Costs',
  category: 'Thermal Energy Storage',

  summary:
    'A thermal energy storage system that uses available solar energy during peak sunlight hours to produce and store cooling as ice, reducing the energy and cost required for cooling throughout the day.',

  fullDescription:
    'Envac Storex is a thermal energy storage solution designed to reduce cooling costs by shifting cooling energy production to periods when solar energy is readily available. During peak sunlight hours, the system uses available energy to produce and store ice, creating a reserve of thermal cooling energy. This stored cooling can then be used later to support cooling demand throughout the day, reducing the need for continuous operation of conventional cooling equipment during expensive or high-demand periods. Available in 1,000L, 2,000L and 3,000L capacities, Envac Storex is designed for facilities with significant and continuous cooling requirements.',

  keyHighlights: [
    'Stores Cooling Energy as Ice',
    'Uses Peak Solar Hours to Produce Cooling',
    'Reduces Cooling Energy Costs',
    'Shifts Cooling Energy Production to Daytime Solar Hours',
    'Reduces the Need for Continuous Cooling Equipment Operation',
    'Available in 1,000L, 2,000L & 3,000L Capacities'
  ],

  schematicData: {
    title: 'Storex Thermal Energy Storage & Cooling Cycle',

    energyFlowText:
      'Solar Energy → Ice Generation → Thermal Energy Storage → Stored Cooling → Cooling Throughout the Day'
  },

  specs: [
    {
      label: 'Available Capacities',
      value: '1,000L – 3,000L'
    },
    {
      label: 'Energy Storage Medium',
      value: 'Ice / Thermal Energy'
    },
    {
      label: 'Primary Energy Source',
      value: 'Solar Energy'
    },
    {
      label: 'Primary Application',
      value: 'Cooling Cost Reduction'
    },
    {
      label: 'System Type',
      value: 'Thermal Energy Storage'
    }
  ],

  variations: [
    {
      name: 'Storex 1000L',
      capacity: '1,000 Litres',
      idealFor:
        'Small and medium commercial facilities with significant cooling demand',
      efficiency:
        'Designed to reduce cooling energy consumption and operating costs',
      keyFeatures: [
        'Ice-based thermal storage',
        'Solar-powered cooling energy production',
        'Stored cooling for later use',
        'Compact thermal storage capacity'
      ]
    },

    {
      name: 'Storex 2000L',
      capacity: '2,000 Litres',
      idealFor:
        'Hotels, offices, restaurants, retail spaces and medium-sized commercial facilities',
      efficiency:
        'Designed for higher cooling demand and greater thermal energy storage',
      keyFeatures: [
        'Large thermal energy storage capacity',
        'Ice-based cooling storage',
        'Solar energy utilization',
        'Reduced daytime cooling load'
      ]
    },

    {
      name: 'Storex 3000L',
      capacity: '3,000 Litres',
      idealFor:
        'Large commercial facilities, hotels, hospitals, factories and other high-demand cooling applications',
      efficiency:
        'Designed for large-scale cooling cost reduction',
      keyFeatures: [
        'High-capacity thermal storage',
        'Ice-based cooling energy storage',
        'Solar energy utilization',
        'Supports continuous cooling requirements'
      ]
    }
  ],

  targetAudience: {
    who: [
      'Hotels and hospitality facilities with high daily cooling demand',
      'Commercial buildings and offices with significant air-conditioning loads',
      'Hospitals and healthcare facilities requiring reliable cooling',
      'Factories and industrial facilities with substantial cooling requirements',
      'Restaurants, supermarkets and other businesses where cooling is a major operating cost'
    ],

    why: [
      'Uses available solar energy during peak sunlight hours to produce cooling',
      'Stores cooling energy as ice for use later in the day',
      'Reduces the amount of energy required for cooling during high-demand periods',
      'Can lower the operating cost of cooling-intensive facilities',
      'Helps businesses make better use of available solar energy'
    ],

    painPointsSolved: [
      'High electricity costs caused by continuous air-conditioning operation',
      'High daytime cooling demand and associated energy consumption',
      'Wasted solar energy during periods of peak solar production',
      'High operating costs for businesses with large cooling requirements',
      'The need to maintain cooling while reducing energy consumption'
    ]
  },

  heroImage:
    'https://images.unsplash.com/photo-1558441719-678280814963?auto=format&fit=crop&w=1200&q=80',

  illustrationImage:
    'https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&w=1200&q=80'
},
  {
  id: 'alms',
  name: 'Automated Load Management System',
  shortName: 'ALMS',
  tagline: 'Smart Automatic Load Control Based on Battery Level',
  category: 'Smart Control Systems',

  summary:
    'An intelligent load management system that automatically switches off selected heavy appliances as battery levels fall, helping conserve stored energy and keep essential loads powered for longer.',

  fullDescription:
    'The Envac Automated Load Management System (ALMS) intelligently manages electrical loads based on the available battery level. As battery capacity decreases, ALMS automatically switches off selected heavy or non-essential appliances according to predefined settings. This prevents high-consumption appliances from unnecessarily draining the battery and allows available energy to be reserved for more important loads. By automatically controlling appliances such as air conditioners, water heaters, pumps and other heavy loads, ALMS helps users make better use of their stored energy without having to manually switch appliances off during power outages.',

  keyHighlights: [
    'Automatic Load Shedding Based on Battery Level',
    'Prioritizes Essential Loads',
    'Automatically Switches Off Heavy Appliances',
    'Helps Prevent Excessive Battery Drain',
    'Keeps Available Power for Critical Loads',
    'Reduces the Need for Manual Load Management'
  ],

  schematicData: {
    title: 'ALMS Battery-Level Load Management',

    energyFlowText:
      'Battery Level → ALMS Controller → Load Priority Check → Automatic Load Switching → Conserved Battery Energy'
  },

  specs: [
    {
      label: 'System Function',
      value: 'Automatic Load Management'
    },
    {
      label: 'Control Method',
      value: 'Battery-Level Based'
    },
    {
      label: 'Load Management',
      value: 'Automatic On/Off Switching'
    },
    {
      label: 'Application',
      value: 'Solar, Inverter & Battery Systems'
    },
    {
      label: 'Controllable Loads',
      value: 'Appliances & Electrical Circuits'
    }
  ],

  variations: [
    {
      name: 'ALMS Home',
      capacity: 'Residential Load Management',
      idealFor:
        'Homes, apartments and small solar/inverter systems',
      efficiency:
        'Helps conserve battery energy by automatically managing selected appliances',
      keyFeatures: [
        'Automatic battery-level monitoring',
        'Heavy appliance control',
        'Configurable load priorities',
        'Automatic load switching'
      ]
    },

    {
      name: 'ALMS Commercial',
      capacity: 'Multi-Load Management',
      idealFor:
        'Offices, shops, hotels, restaurants and other commercial facilities',
      efficiency:
        'Helps optimize available battery energy across multiple electrical loads',
      keyFeatures: [
        'Multiple load control',
        'Battery-level load shedding',
        'Configurable priorities',
        'Automatic appliance management'
      ]
    },

    {
      name: 'ALMS Industrial',
      capacity: 'Advanced Load Management',
      idealFor:
        'Factories, large facilities and energy-intensive operations',
      efficiency:
        'Designed to manage multiple high-consumption electrical loads',
      keyFeatures: [
        'Multiple circuit control',
        'Heavy-load management',
        'Configurable load thresholds',
        'Automated load shedding'
      ]
    }
  ],

  targetAudience: {
    who: [
      'Solar and inverter users with limited battery capacity',
      'Homes with several high-consumption appliances',
      'Businesses that need to preserve battery power during outages',
      'Facilities with critical loads that must remain powered',
      'Users looking to automatically manage their electricity consumption'
    ],

    why: [
      'Automatically switches off selected heavy appliances when battery levels fall',
      'Helps preserve battery energy for essential loads',
      'Reduces the need to manually monitor and switch off appliances',
      'Helps prevent heavy appliances from unnecessarily draining stored energy',
      'Makes available battery capacity last longer during power outages'
    ],

    painPointsSolved: [
      'Batteries draining quickly because heavy appliances remain switched on',
      'Air conditioners and water heaters consuming valuable backup power',
      'Inverters shutting down because of excessive loads',
      'Having to manually monitor battery levels and switch appliances off',
      'Essential appliances losing power because non-essential loads consumed the available energy'
    ]
  },

  heroImage:
    'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80',

  illustrationImage:
    'https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=1200&q=80'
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
