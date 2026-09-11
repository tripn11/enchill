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
  tagline: 'Zero-Cost Waste-Heat & Solar Water Heating',
  category: 'Thermal Innovations',

  summary:
    'An energy-efficient water heating system that generates hot water at zero or near-zero energy cost by tapping into waste heat from generators, air conditioners, solar and biomass, significantly reducing heating costs.',

  fullDescription:
    'The Envac Water Heater is designed to reduce the cost and energy required to heat water by making use of readily available and otherwise wasted heat sources. Rather than relying on dedicated electric heating elements, the system taps into waste heat already produced by generators (Gen), air conditioners (A/C), combustible/biomass matter, and direct solar thermal energy, and channels it into insulated storage tanks. This reduces dependence on conventional electric water heating and makes the system particularly suitable for homes, hotels, hospitals and other facilities with high hot-water demand. Available in different capacities and heat-source configurations, the system can be configured to meet the needs of both residential and commercial applications.',

  keyHighlights: [
    'Generates Hot Water at Zero or Near-Zero Energy Cost',
    'Available in Generator (Gen), Air Conditioner (A/C), Solar & Biomass Configurations',
    'Harnesses Free Heat from the Sun',
    'Recovers Waste Heat from Other Equipment',
    'Reduces Water Heating Costs',
    'Lower Dependence on Conventional Electric Heating',
    'Available in 300L and 500L Capacities',
    'Suitable for Residential & Commercial Applications',
    'Addressing a Potential Market of Over 10 Million Users in Africa'
  ],

  specs: [
    {
      label: 'Available Capacities',
      value: '300L & 500L'
    },
    {
      label: 'Heat Source Types',
      value: 'Generator, A/C, Solar & Biomass'
    },
    {
      label: 'Heat Recovery',
      value: 'Waste Heat from Other Equipment'
    },
    {
      label: 'Energy Benefit',
      value: 'Zero or Near-Zero Energy Water Heating'
    },
    {
      label: 'Application',
      value: 'Residential & Commercial'
    },
    {
      label: 'Potential Market',
      value: '> 10 Million Users in Africa'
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
        'Waste heat recovery (Gen, A/C, Biomass)',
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
        'Waste heat recovery (Gen, A/C, Biomass)',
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
      'Commercial facilities looking to make better use of available waste heat from generators, A/Cs or biomass'
    ],

    why: [
      'Generates hot water at zero or near-zero energy cost',
      'Uses heat from the sun to reduce the energy required for water heating',
      'Recovers useful waste heat from generators, A/Cs, and biomass sources instead of allowing it to go unused',
      'Reduces dependence on conventional electric water heaters',
      'Helps lower ongoing water heating costs',
      'Available in multiple capacities and heat-source configurations to match different needs'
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
    tagline: 'Multi-Source Thermal Distillation for 100% Pure Water',
    category: 'Water & Thermal',
    summary: 'A zero-chemical distillation system, available in Gas, Electric, Waste-Incineration, A/C, Generator and Solar-powered configurations, that purifies hard or contaminated water into 100% distilled water for battery watering, hospital labs, engines and more.',
    fullDescription: 'The Envac Water Distiller evaporates hard water and condenses, collects and packages the resulting steam to deliver 100% pure distilled water — with zero chemical additives. It is available in six configurations built around whatever heat source is most accessible on site: Gas, Electric, Burning Trash (waste incineration), A/C waste heat, Generator waste heat, or Solar. It effectively removes heavy metals, pathogens, dissolved solids, microplastics, and salinity without requiring expensive consumable filter cartridges. Beyond producing distilled water for battery watering, hospital and laboratory use, and engine-grade water, the system is also designed so its waste water can be put to other utilities.',
    keyHighlights: [
      '100% Distilled Water Output',
      'Available in Gas, Electric, Waste-Incineration (Burning Trash), A/C, Generator & Solar Configurations',
      'Purpose-Built for Battery Watering, Hospital/Lab & Engine-Grade Water',
      'Waste Water Repurposed for Other Utilities',
      'Zero Filter Replacement Maintenance',
      'Addressing a Potential Market of Over 1 Million Users in Africa'
    ],
    specs: [
      { label: 'Distillation Output', value: '100% Distilled Water' },
      { label: 'Available Power Types', value: 'Gas, Electric, Waste-Incineration, A/C, Generator & Solar' },
      { label: 'Core Applications', value: 'Battery Watering, Hospital Labs & Engines' },
      { label: 'Byproduct Use', value: 'Waste Water Repurposed for Other Utilities' },
      { label: 'Core Material', value: 'Stainless Steel' },
      { label: 'Potential Market', value: '> 1 Million Users in Africa' }
    ],
    variations: [
      {
        name: 'EcoDistill 50 (Lab & Home)',
        capacity: '50 Liters / day',
        idealFor: 'Medical clinics, laboratories & off-grid households',
        efficiency: 'Electric / Solar Configuration',
        keyFeatures: ['Countertop / small pad footprint', 'Automatic purity monitoring', 'Direct mineral dosing option']
      },
      {
        name: 'AgriDistill 500 (Farm & Estate)',
        capacity: '500 Liters / day',
        idealFor: 'High-value agriculture, hydroponics & rural communities',
        efficiency: 'Gas / Generator / Solar Configuration',
        keyFeatures: ['Solar tracker integration', 'Heavy brackish water capability', 'Rugged outdoor frame']
      },
      {
        name: 'Industrial Distill System',
        capacity: '2,000L - 10,000L / day',
        idealFor: 'Pharmaceutical, beverage manufacturing & mining camps',
        efficiency: 'A/C Waste Heat / Waste-Incineration Configuration',
        keyFeatures: ['PLC control panel', 'Continuous 24/7 output with Storex heat battery', 'CIP automated washing']
      }
    ],
    targetAudience: {
      who: [
        'Battery manufacturers and battery maintenance operations needing pure water for battery watering',
        'Off-grid farms and rural settlements with salty or polluted borehole water',
        'Hospitals, medical labs, and dental clinics needing distilled water',
        'Engine and industrial equipment operators needing mineral-free water',
        'Beverage, cosmetic, and chemical manufacturers',
        'Eco-resorts operating in island or coastal saline environments',
      ],
      why: [
        'Delivers 100% distilled water regardless of incoming water contamination',
        'Available in whichever power source is already on-site: gas, electric, A/C, generator, waste-burning or solar',
        'Eliminates ongoing cost of buying bottled or distilled water',
        'No replacement membrane filters required (unlike Reverse Osmosis)',
        'Waste water from the process can be repurposed for other utilities',
      ],
      painPointsSolved: [
        'High cost and supply delay of purchasing bottled distilled water',
        'High maintenance and frequent membrane fouling in traditional RO systems',
        'Health hazards from heavy metals and fluoride in rural well water',
        'Lack of reliable, mineral-free water for battery watering and engine use'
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
  {
  id: 'envac-storex',
  name: 'Envac Storex',
  shortName: 'Envac Storex',
  tagline: 'Envac AC — Smart Thermal Energy Storage for Lower Cooling Costs',
  category: 'Thermal Energy Storage',

  summary:
    'A thermal energy storage system (Envac AC) that uses available energy from solar, grid, generator or wind to produce and store cooling as chilled water or ice, reducing the energy and cost required for cooling throughout the day.',

  fullDescription:
    'Envac Storex (Envac AC) is a thermal energy storage solution designed to reduce cooling costs by shifting cooling energy production to whenever energy is cheapest or most available. Rather than storing energy in short-lived and expensive chemical batteries, the system uses solar, grid, generator or wind energy to produce and store cooling energy as chilled water or ice. This stored cooling can then be drawn on immediately or later in the day to support cooling demand, reducing the need for continuous operation of conventional cooling equipment during expensive or high-demand periods. Available in 1,000L, 2,000L and 3,000L capacities, Envac Storex is designed for facilities with significant and continuous cooling requirements.',

  keyHighlights: [
    'Stores Cooling Energy as Chilled Water or Ice',
    'Charges from Solar, Grid, Generator or Wind Energy',
    'Reduces Cooling Energy Costs',
    'Shifts Cooling Energy Production to Whenever Energy Is Most Available',
    'Reduces the Need for Continuous Cooling Equipment Operation',
    'Available in 1,000L, 2,000L & 3,000L Capacities',
    'Addressing a Potential Market of Approximately 1 Million Cooling-Focused Users in Africa (≈20% of Inverter Users)'
  ],

  specs: [
    {
      label: 'Available Capacities',
      value: '1,000L – 3,000L'
    },
    {
      label: 'Storage Medium Types',
      value: 'Chilled Water & Ice'
    },
    {
      label: 'Energy Source Options',
      value: 'Solar, Grid, Generator & Wind'
    },
    {
      label: 'Primary Application',
      value: 'Cooling Cost Reduction'
    },
    {
      label: 'System Type',
      value: 'Thermal Energy Storage (Envac AC)'
    },
    {
      label: 'Potential Market',
      value: '≈ 1 Million Users in Africa'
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
        'Water or ice-based thermal storage',
        'Charges from solar, grid, generator or wind energy',
        'Stored cooling for immediate or later use',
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
        'Water or ice-based cooling storage',
        'Multi-source energy charging',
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
        'Water or ice-based cooling energy storage',
        'Multi-source energy charging',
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
      'Restaurants, supermarkets and other businesses where cooling is a major operating cost',
      'Inverter/solar users who specifically want cooling storage rather than short-lived chemical batteries'
    ],

    why: [
      'Uses whichever energy source is available — solar, grid, generator or wind — to produce cooling',
      'Stores cooling energy as chilled water or ice for immediate or later use',
      'Avoids the short lifespan and high cost of storing energy in chemical batteries',
      'Reduces the amount of energy required for cooling during high-demand periods',
      'Can lower the operating cost of cooling-intensive facilities',
      'Helps businesses make better use of whatever energy source is available'
    ],

    painPointsSolved: [
      'High electricity costs caused by continuous air-conditioning operation',
      'High daytime cooling demand and associated energy consumption',
      'Short lifespan and high cost of chemical battery storage for cooling needs',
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
  tagline: 'Smart Priority-Based AC & DC Load Control',
  category: 'Smart Control Systems',

  summary:
    'An intelligent load management system that automatically switches off selected AC and DC loads based on priority as battery levels fall, protecting and extending battery life by up to 20%.',

  fullDescription:
    'The Envac Automated Load Management System (ALMS) intelligently manages both AC and DC electrical loads based on the available battery level. As battery capacity decreases, ALMS automatically switches off selected heavy or non-essential appliances according to predefined priority settings. This prevents high-consumption appliances from unnecessarily draining the battery, protects and extends battery life by up to 20%, and allows available energy to be reserved for more important loads. By automatically controlling appliances such as air conditioners, water heaters, pumps and other heavy loads, ALMS helps users make better use of their stored energy without having to manually switch appliances off during power outages.',

  keyHighlights: [
    'Extends & Protects Battery Life by Up to 20%',
    'Available in AC & DC System Types',
    'Automatic Load Shedding Based on Battery Level',
    'Prioritizes Essential Loads',
    'Automatically Switches Off Heavy Appliances',
    'Helps Prevent Excessive Battery Drain',
    'Keeps Available Power for Critical Loads',
    'Reduces the Need for Manual Load Management',
    'Addressable Market of Approximately 10 Million Users (90% of Inverter & Solar Users in Africa)'
  ],

  specs: [
    {
      label: 'System Function',
      value: 'Automatic Load Management'
    },
    {
      label: 'System Types',
      value: 'AC & DC'
    },
    {
      label: 'Control Method',
      value: 'Battery-Level Based'
    },
    {
      label: 'Battery Life Benefit',
      value: 'Up to 20% Extended Battery Life'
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
      label: 'Potential Market',
      value: '≈ 10 Million Users (90% of Inverter & Solar Users in Africa)'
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
        'AC & DC load control',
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
        'AC & DC load control',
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
        'AC & DC load control',
        'Heavy-load management',
        'Configurable load thresholds',
        'Automated load shedding'
      ]
    }
  ],

  targetAudience: {
    who: [
      'Solar and inverter users with limited battery capacity',
      'Homes with several high-consumption AC or DC appliances',
      'Businesses that need to preserve battery power during outages',
      'Facilities with critical loads that must remain powered',
      'Users looking to automatically manage their electricity consumption and protect battery lifespan'
    ],

    why: [
      'Extends and protects battery life by up to 20%',
      'Works across both AC and DC load types',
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
      'Essential appliances losing power because non-essential loads consumed the available energy',
      'Shortened battery lifespan caused by repeated deep discharge'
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
        idealFor: 'Storex BESS, high voltage switchgear & transformer housing',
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
].filter(product => product.id !== 'mbbs' && product.id !== 'energy-efficiency') as Product[];

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find(p => p.id === id);
}
