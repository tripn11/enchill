import type { ComponentType } from 'react';
import {
  FaBolt,
  FaWind,
  FaSun,
  FaFire,
  FaDroplet,
  FaBatteryHalf,
  FaPowerOff,
  FaSnowflake,
  FaBoxOpen,
} from 'react-icons/fa6';
import { GiChemicalTank, GiTeslaCoil } from 'react-icons/gi';

/**
 * One shared icon lookup so every how-it-works component references the
 * same visual vocabulary without each file re-importing/re-mapping icons.
 * Add new keys here as new components need them — this file should stay
 * a plain lookup table, nothing product-specific.
 */
export const ICONS = {
  bolt: FaBolt,
  wind: FaWind,
  sun: FaSun,
  fire: FaFire,
  droplet: FaDroplet,
  filament: GiTeslaCoil,
  tank: GiChemicalTank,
  battery: FaBatteryHalf,
  switch: FaPowerOff,
  snowflake: FaSnowflake,
  box: FaBoxOpen,
} satisfies Record<string, ComponentType<{ size?: number }>>;

export type IconKey = keyof typeof ICONS;