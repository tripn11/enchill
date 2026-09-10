import type { ComponentType } from 'react';
import WaterHeaterHowItWorks from './How-it-works/WaterHeater';
import WaterDistillerHowItWorks from './How-it-works/Distiller';
import StorexHowItWorks from './How-it-works/Storex';
import AlmsHowItWorks from './How-it-works/Alms';
import MbbsHowItWorks from './How-it-works/Mbbs';
import EnergyEfficiencyHowItWorks from './How-it-works/SmartHomes';

/**
 * Product id -> its own "How It Works" component.
 *
 * Products not listed here (nature-breeze, cloths-dryer, fabrications)
 * have no interactive how-it-works component; the page falls back to
 * their static illustration image instead. Add an entry here whenever a
 * new product gets an interactive breakdown.
 */
export const HOW_IT_WORKS_COMPONENTS: Record<string, ComponentType> = {
  'water-heater': WaterHeaterHowItWorks,
  'water-distiller': WaterDistillerHowItWorks,
  'envac-storex': StorexHowItWorks,
  alms: AlmsHowItWorks,
  mbbs: MbbsHowItWorks,
  'energy-efficiency': EnergyEfficiencyHowItWorks,
};