import { GalleryItem } from '../types';

export const GALLERY_ITEMS: GalleryItem[] = [
  // Nature Breeze (Eco-Cooling & Fresh Air Climate Systems)
  {
    id: 'nb-1',
    productId: 'nature-breeze',
    productName: 'Nature Breeze',
    title: 'Fresh-Air Cooling for a Lagos Hospitality Lodge',
    location: 'Lekki, Lagos',
    description: 'Nature Breeze Commercial units supplying filtered outdoor air and low-power cooling to guest rooms and shared spaces, reducing reliance on compressor-based air conditioners during humid evenings.',
    imageUrl: 'https://images.unsplash.com/photo-1585338107529-13afc5f02586?auto=format&fit=crop&w=1200&q=80',
    aspectRatio: 'big',
    installedYear: '2024',
    capacityMetric: 'Nature Breeze Commercial'
  },
  {
    id: 'nb-2',
    productId: 'nature-breeze',
    productName: 'Nature Breeze',
    title: 'Low-Power Cooling for an Abuja Residence',
    location: 'Maitama, Abuja',
    description: 'Nature Breeze Executive fresh-air system circulating filtered air through a large living area while helping the home reduce daytime generator and inverter demand.',
    imageUrl: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1000&q=80',
    aspectRatio: 'tall',
    installedYear: '2024',
    capacityMetric: 'Large-Room Cooling'
  },
  {
    id: 'nb-3',
    productId: 'nature-breeze',
    productName: 'Nature Breeze',
    title: 'Fresh-Air Cooling for a Community Event Hall',
    location: 'Ibadan, Oyo State',
    description: 'Nature Breeze Commercial units delivering high-volume filtered air for a community event hall, helping maintain comfort during warm afternoons without a heavy air-conditioning load.',
    imageUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=80',
    aspectRatio: 'wide',
    installedYear: '2025',
    capacityMetric: 'Large-Scale Indoor Air Cooling'
  },

  // Water Heater (Solar Thermal Water Heating Systems)
  {
    id: 'wh-1',
    productId: 'water-heater',
    productName: 'Water Heater',
    title: '500L Solar Water Heating for a Lagos Hotel',
    location: 'Victoria Island, Lagos',
    description: 'Water Heater 500L system using solar heat and available waste heat to support guest bathrooms and kitchen hot-water demand, reducing dependence on electric heating and diesel generation.',
    imageUrl: 'https://images.unsplash.com/photo-1508873696983-2df515122519?auto=format&fit=crop&w=1200&q=80',
    aspectRatio: 'big',
    installedYear: '2024',
    capacityMetric: '500 Liters'
  },
  {
    id: 'wh-2',
    productId: 'water-heater',
    productName: 'Water Heater',
    title: '300L Solar Water Heater for an Abuja Home',
    location: 'Gwarinpa, Abuja',
    description: 'Water Heater 300L installation supplying hot water for a family residence, using solar collection to reduce the daily load on electric water heaters and backup power.',
    imageUrl: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1000&q=80',
    aspectRatio: 'tall',
    installedYear: '2023',
    capacityMetric: '300 Liters'
  },
  {
    id: 'wh-3',
    productId: 'water-heater',
    productName: 'Water Heater',
    title: 'Solar Hot-Water System for a Kano Hospital',
    location: 'Kano, Kano State',
    description: 'Water Heater 500L system supporting laundry, cleaning, and patient-care hot-water needs by combining solar thermal energy with recovered heat from facility equipment.',
    imageUrl: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1000&q=80',
    aspectRatio: 'wide',
    installedYear: '2025',
    capacityMetric: '500 Liters'
  },
  {
    id: 'wh-4',
    productId: 'water-heater',
    productName: 'Water Heater',
    title: 'Compact Solar Water Heater Rooftop Retrofit',
    location: 'Yaba, Lagos',
    description: 'Space-conscious Water Heater installation for an urban home, capturing available sunlight to reduce electric water-heating costs and generator runtime.',
    imageUrl: 'https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&w=1000&q=80',
    aspectRatio: 'square',
    installedYear: '2024',
    capacityMetric: '300 Liters'
  },

  // Water Distiller
  {
    id: 'wd-1',
    productId: 'water-distiller',
    productName: 'Envac Water Distiller',
    title: 'Borehole Water Distillation for a Kaduna Farm',
    location: 'Chikun, Kaduna State',
    description: 'AgriDistill 500 processing borehole water for a farm operation, using solar thermal evaporation to produce low-TDS water for irrigation and farm staff.',
    imageUrl: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4e?auto=format&fit=crop&w=1200&q=80',
    aspectRatio: 'wide',
    installedYear: '2024',
    capacityMetric: '500 Liters / day'
  },
  {
    id: 'wd-2',
    productId: 'water-distiller',
    productName: 'Envac Water Distiller',
    title: 'Pure Water Distiller for a Medical Laboratory',
    location: 'Ikeja, Lagos',
    description: 'EcoDistill 50 producing distilled water for laboratory testing, dental procedures, and preparation work where a reliable low-TDS supply is required.',
    imageUrl: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=1000&q=80',
    aspectRatio: 'tall',
    installedYear: '2023',
    capacityMetric: '50 Liters / day'
  },
  {
    id: 'wd-3',
    productId: 'water-distiller',
    productName: 'Envac Water Distiller',
    title: 'Solar Distillation for a Coastal Community',
    location: 'Brass, Bayelsa State',
    description: 'Envac Water Distiller treating brackish water for a coastal community facility, reducing dependence on delivered drinking water and conventional high-energy treatment.',
    imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=80',
    aspectRatio: 'big',
    installedYear: '2025',
    capacityMetric: '500 Liters / day'
  },

  // Cloths Dryer
  {
    id: 'cd-1',
    productId: 'cloths-dryer',
    productName: 'Envac Eco Cloths Dryer',
    title: '25kg Commercial Laundry Dryer for a Lagos Hotel',
    location: 'Victoria Island, Lagos',
    description: 'Envac Commercial Chamber 25kg drying hotel linen through closed-loop heat exchange, helping the laundry operate with lower power demand during grid interruptions.',
    imageUrl: 'https://images.unsplash.com/photo-1517677208171-0bc6725a3e60?auto=format&fit=crop&w=1200&q=80',
    aspectRatio: 'big',
    installedYear: '2024',
    capacityMetric: '25kg Dry Weight'
  },
  {
    id: 'cd-2',
    productId: 'cloths-dryer',
    productName: 'Envac Eco Cloths Dryer',
    title: 'SmartDry 9kg for a Solar-Powered Home',
    location: 'Jos, Plateau State',
    description: 'Envac SmartDry Residential 9kg helping a home dry clothes during the rainy season while keeping demand low enough for its solar-inverter system.',
    imageUrl: 'https://images.unsplash.com/photo-1545173168-9f1947eebb7f?auto=format&fit=crop&w=1000&q=80',
    aspectRatio: 'square',
    installedYear: '2024',
    capacityMetric: '9kg Dry Weight'
  },
  {
    id: 'cd-3',
    productId: 'cloths-dryer',
    productName: 'Envac Eco Cloths Dryer',
    title: 'Low-Energy Laundry Drying for a Sports Centre',
    location: 'Enugu, Enugu State',
    description: 'Envac Eco Cloths Dryer supporting uniforms and sportswear with gentle, low-temperature drying suited to a busy training centre during humid weather.',
    imageUrl: 'https://images.unsplash.com/photo-1521656693074-0ef32e80a5d5?auto=format&fit=crop&w=1000&q=80',
    aspectRatio: 'tall',
    installedYear: '2023',
    capacityMetric: '25kg Dry Weight'
  },

  // Envac Storex
  {
    id: 'es-1',
    productId: 'envac-storex',
    productName: 'Envac Storex',
    title: 'Thermal Storex Cooling System for a Lagos Facility',
    location: 'Apapa, Lagos',
    description: 'Storex 3000L storing cooling energy as ice during available solar hours, helping a commercial facility reduce daytime cooling demand and operating costs.',
    imageUrl: 'https://images.unsplash.com/photo-1558441719-678280814963?auto=format&fit=crop&w=1200&q=80',
    aspectRatio: 'big',
    installedYear: '2024',
    capacityMetric: '3,000 Litres Thermal Storage'
  },
  {
    id: 'es-2',
    productId: 'envac-storex',
    productName: 'Envac Storex',
    title: 'Storex 2000L Cooling Storage for an Office',
    location: 'Wuse 2, Abuja',
    description: 'Storex 2000L storing solar-produced cooling for later use, reducing the office air-conditioning load during Nigeria\'s hottest working hours.',
    imageUrl: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=1000&q=80',
    aspectRatio: 'tall',
    installedYear: '2024',
    capacityMetric: '2,000 Litres Thermal Storage'
  },
  {
    id: 'es-3',
    productId: 'envac-storex',
    productName: 'Envac Storex',
    title: 'Storex 1000L Cooling Storage for a Home',
    location: 'Lekki Phase 1, Lagos',
    description: 'Storex 1000L capturing cooling energy from daytime solar availability so a residence can reduce conventional air-conditioning demand later in the day.',
    imageUrl: 'https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&w=1000&q=80',
    aspectRatio: 'square',
    installedYear: '2023',
    capacityMetric: '1,000 Litres Thermal Storage'
  },
  {
    id: 'es-4',
    productId: 'envac-storex',
    productName: 'Envac Storex',
    title: 'Large-Scale Storex Cooling Storage for a Factory',
    location: 'Aba, Abia State',
    description: 'Storex 3000L supporting a factory\'s high cooling demand by producing and storing cooling energy when solar power is available, then releasing it during peak operations.',
    imageUrl: 'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&w=1000&q=80',
    aspectRatio: 'wide',
    installedYear: '2025',
    capacityMetric: '3,000 Litres Thermal Storage'
  },

  // ALMS - controlled load depending on battery percentage
  {
    id: 'alms-1',
    productId: 'alms',
    productName: 'Automated Load Management System',
    title: 'ALMS Installation for a Nigerian Supermarket',
    location: 'Surulere, Lagos',
    description: 'ALMS Commercial managing refrigeration, cold storage, lighting, and pumps according to battery level, helping the supermarket preserve backup power during outages.',
    imageUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80',
    aspectRatio: 'big',
    installedYear: '2024',
    capacityMetric: 'Multi-Load Management'
  },
  {
    id: 'alms-2',
    productId: 'alms',
    productName: 'Automated Load Management System',
    title: 'ALMS Home Panel for a Solar Residence',
    location: 'Asokoro, Abuja',
    description: 'ALMS Home automatically switching selected pumps, water heaters, and air conditioners off as battery levels fall, keeping essential household circuits powered for longer.',
    imageUrl: 'https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=1000&q=80',
    aspectRatio: 'tall',
    installedYear: '2024',
    capacityMetric: 'Residential Load Management'
  },
  {
    id: 'alms-3',
    productId: 'alms',
    productName: 'Automated Load Management System',
    title: 'ALMS for a Poultry and Cold-Storage Farm',
    location: 'Abeokuta, Ogun State',
    description: 'ALMS Industrial prioritizing cold storage and water pumps over non-essential farm loads, helping protect poultry and produce operations during grid outages.',
    imageUrl: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1000&q=80',
    aspectRatio: 'wide',
    installedYear: '2023',
    capacityMetric: 'Advanced Load Management'
  },

  // MBBS - multibank systems
  {
    id: 'mbbs-1',
    productId: 'mbbs',
    productName: 'Multi-Bank Battery Systems',
    title: 'MBBS Quad-Bank Integration at a Telecom Site',
    location: 'Kaduna, Kaduna State',
    description: 'MBBS Quad-Bank 600A isolating and switching four battery banks at a telecom site, supporting continuous backup service and safer maintenance.',
    imageUrl: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80',
    aspectRatio: 'big',
    installedYear: '2024',
    capacityMetric: '600A Quad-Bank Controller'
  },
  {
    id: 'mbbs-2',
    productId: 'mbbs',
    productName: 'Multi-Bank Battery Systems',
    title: 'Residential Dual-Bank Solar Retrofit',
    location: 'Benin City, Edo State',
    description: 'MBBS Dual-Bank 200A allowing a homeowner to expand an existing solar system with a new battery bank while preventing damaging cross-charging between banks.',
    imageUrl: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1000&q=80',
    aspectRatio: 'square',
    installedYear: '2023',
    capacityMetric: '200A Dual-Bank'
  },
  {
    id: 'mbbs-3',
    productId: 'mbbs',
    productName: 'Multi-Bank Battery Systems',
    title: '1200A MBBS Matrix for a Data Facility',
    location: 'Yaba, Lagos',
    description: 'MBBS Multi-Mega Matrix 1200A protecting up to eight isolated battery banks, enabling fault isolation and maintenance continuity for a data facility.',
    imageUrl: 'https://images.unsplash.com/photo-1558441719-678280814963?auto=format&fit=crop&w=1000&q=80',
    aspectRatio: 'tall',
    installedYear: '2025',
    capacityMetric: '1200A 8-Bank Matrix'
  },

  // Energy Efficiency Systems
  {
    id: 'ee-1',
    productId: 'energy-efficiency',
    productName: 'Energy Efficiency Systems',
    title: 'Whole-Home Envac Smart Energy System',
    location: 'Ikoyi, Lagos',
    description: 'Envac Smart Home Starter Suite coordinating solar generation, Storex thermal storage, Water Heater, Nature Breeze cooling, and household lighting from one control panel.',
    imageUrl: 'https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=1200&q=80',
    aspectRatio: 'big',
    installedYear: '2024',
    capacityMetric: '10.1" Wall Control Hub'
  },
  {
    id: 'ee-2',
    productId: 'energy-efficiency',
    productName: 'Energy Efficiency Systems',
    title: 'Smart Office Energy Optimization Suite',
    location: 'Central Business District, Abuja',
    description: 'Envac Smart Estate Automation coordinating solar generation, cooling, and lighting across an office building to reduce avoidable grid consumption.',
    imageUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=80',
    aspectRatio: 'wide',
    installedYear: '2024',
    capacityMetric: 'Building Automation Hub'
  },
  {
    id: 'ee-3',
    productId: 'energy-efficiency',
    productName: 'Energy Efficiency Systems',
    title: 'Interactive Home Energy Monitoring Dashboard',
    location: 'Ilorin, Kwara State',
    description: 'Envac Smart Home Starter Suite showing live solar, battery, grid, and appliance usage through a wall touch panel and mobile app.',
    imageUrl: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1000&q=80',
    aspectRatio: 'square',
    installedYear: '2023',
    capacityMetric: 'Real-Time IoT Network'
  },

  // Fabrications
  {
    id: 'fab-1',
    productId: 'fabrications',
    productName: 'Custom Fabrication',
    title: 'Commercial Solar Carport Structural Steelwork',
    location: 'Victoria Island, Lagos',
    description: 'Solar Racking & Elevated Carports structure designed for a commercial parking area, combining vehicle shade, rain protection, and rooftop solar generation.',
    imageUrl: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1200&q=80',
    aspectRatio: 'big',
    installedYear: '2024',
    capacityMetric: '120-Bay Solar Canopy'
  },
  {
    id: 'fab-2',
    productId: 'fabrications',
    productName: 'Custom Fabrication',
    title: 'IP66 Battery Enclosure for a Coastal Installation',
    location: 'Port Harcourt, Rivers State',
    description: 'IP66 Climate Battery & Electrical Cabinet protecting Storex and control equipment from coastal rain, dust, heat, and salt-laden air.',
    imageUrl: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1000&q=80',
    aspectRatio: 'tall',
    installedYear: '2024',
    capacityMetric: 'IP66 Marine Grade Cabinet'
  },
  {
    id: 'fab-3',
    productId: 'fabrications',
    productName: 'Custom Fabrication',
    title: 'Stainless Steel Thermal Manifold for a Bottling Plant',
    location: 'Onitsha, Anambra State',
    description: 'Thermal Manifolds & Stainless Steel Skids connecting solar thermal collectors to a bottling plant\'s hot-water and heat-recovery equipment.',
    imageUrl: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1000&q=80',
    aspectRatio: 'wide',
    installedYear: '2023',
    capacityMetric: '16-Bar Tested Manifold Skid'
  }
];

export function getGalleryItemsByProduct(productId: string): GalleryItem[] {
  if (!productId || productId === 'all') return GALLERY_ITEMS;
  return GALLERY_ITEMS.filter(item => item.productId === productId);
}
