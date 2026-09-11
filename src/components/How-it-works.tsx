import type { ComponentType } from 'react';
import WaterHeaterHowItWorks from './How-it-works/WaterHeater';
import WaterDistillerHowItWorks from './How-it-works/Distiller';
import NatureBreezeHowItWorks from './How-it-works/NatureBreeze';
import StorexHowItWorks from './How-it-works/Storex';
import AlmsHowItWorks from './How-it-works/Alms';

export const HOW_IT_WORKS_COMPONENTS: Record<string, ComponentType> = {
  'water-heater': WaterHeaterHowItWorks,
  'water-distiller': WaterDistillerHowItWorks,
  'nature-breeze': NatureBreezeHowItWorks,
  'envac-storex': StorexHowItWorks,
  alms: AlmsHowItWorks,
};
