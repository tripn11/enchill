import { Achievement, Testimonial } from '../types';

export const COMPANY_INFO = {
  name: 'Envac Energy Solutions',
  trademark: 'Enchill®',
  foundedYear: 2017,
  tagline: 'Innovative Energy Efficiency Technologies for Africa',
  subtitle: 'Reducing Energy Consumption. Lowering Costs. Building a Sustainable Future.',
  overview:
    'For over 7 years, ENVAC has researched, developed, and deployed innovative energy-saving technologies designed specifically for African conditions. We help businesses and households drastically reduce electricity and diesel expenditure without sacrificing comfort or productivity.',
  opportunity: {
    title: 'The Energy Opportunity',
    subtitle: 'Solving Africa’s energy challenges through tailored efficiency breakthroughs.',
    points: [
      {
        title: 'High Diesel & Electricity Expenditure',
        description: 'Africa spends billions of dollars annually on electricity and diesel while facing unreliable power supply.'
      },
      {
        title: 'Major Building Consumption Drivers',
        description: 'Buildings account for a significant share of energy consumption, with air conditioning, water heating, refrigeration, and drying processes being major contributors.'
      },
      {
        title: 'Affordable, Uncompromised Efficiency',
        description: 'Businesses and households need affordable technologies that reduce energy consumption without sacrificing comfort or productivity.'
      },
      {
        title: 'Engineered for African Conditions',
        description: 'ENVAC develops practical, climate-resilient energy-saving technologies designed specifically for African operating environments.'
      }
    ]
  },
  whoWeAre: {
    title: 'Who We Are',
    intro: 'For over 7 years, ENVAC has researched, developed, and deployed innovative energy-saving technologies.',
    highlights: [
      '7+ years of research and product development',
      'Over 230 successful installations',
      'Proven engineering capability',
      'Multiple proprietary energy-efficiency solutions',
      'Strong technical team supported by established businesses'
    ],
    closing: 'We are now ready to scale.'
  },
  vision:
    'To lead Africa’s energy-efficiency revolution by delivering accessible, zero-compromise technologies that eliminate energy waste, reduce operating costs, and power sustainable economic growth.',
  mission:
    'To develop practical, robust energy-saving innovations designed specifically for African conditions, empowering households and enterprises to achieve energy reliability and lower costs.',
  headquarters: {
    address: 'Plot 14 Envac Energy Complex, Industrial Innovation Way, Tech District',
    phone: '+1 (800) 555-ENVAC / +234 (0) 800 368 2235',
    email: 'info@envacenergy.com',
    supportEmail: 'engineering@envacenergy.com',
    hours: 'Monday - Friday: 9:00 AM - 5:00 PM'
  }
};

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: '1',
    stat: '7+',
    label: 'Years of R&D',
    description: 'Continuous research, thermodynamic modeling, and product engineering.'
  },
  {
    id: '2',
    stat: '230+',
    label: 'Successful Installations',
    description: 'Deployed across commercial facilities, residential homes, and healthcare sites.'
  },
  {
    id: '3',
    stat: 'Proprietary',
    label: 'Patented Technologies',
    description: 'Multiple bespoke solutions across thermal, smart load, and storage matrices.'
  },
  {
    id: '4',
    stat: 'Scale-Ready',
    label: 'Ready to Scale',
    description: 'Backed by proven field reliability and established business partnerships.'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    author: 'Dr. Abad Nego',
    role: 'Medical Director',
    company: ' Testing Hospital',
    location: 'Port Harcourt, Nigeria',
    image: '',
    quote:
      'The Envac Water Heater 1000L installation changed our hospital operations completely. We get instant 85°C hot water for sterilization and patient care without running gas boilers. Our utility expenses plummeted by 75%.',
    productUsed: 'Water Heater',
    rating: 5
  },
  {
    id: 't2',
    author: 'Ela Buchi',
    role: 'General Manager',
    company: 'Haba Resort & Spa',
    location: 'Invisible Island, Lagos, Nigeria',
    image: '',
    quote:
      'ALMS and Storex saved our resort during the recent 3-day regional power grid failure. The automated load controller prioritized guest room lights and refrigerators seamlessly. Guests didn’t even notice the blackout!',
    productUsed: 'ALMS & Envac Storex',
    rating: 5
  },
  {
    id: 't3',
    author: 'Chief Ogini Nafio',
    role: 'Managing Director',
    company: 'Empty Farms & Agro Processing',
    location: 'Agro Industrial Zone, Ebonyi State, Nigeria',
    image: '',
    quote:
      'The Envac Water Distiller generates 500 liters of pure water daily from our salty borehole water. It eliminated the high cost of purchasing distilled water for our seed processing unit.',
    productUsed: 'Water Distiller & Fabrications',
    rating: 4
  },
  {
    id: 't4',
    author: 'Engr. Good Madu',
    role: 'Chief Technical Officer',
    company: 'Empty Data Center Ltd',
    location: 'Tech City, Abuja, Nigeria',
    image: '',
    quote:
      'MBBS isolation is an absolute game-changer for data center battery management. We were able to add new battery packs alongside older banks without cross-charging risks. Pure engineering brilliance.',
    productUsed: 'Multi-Bank Systems',
    rating: 5
  }
];
