export interface Equipment {
  id: string;
  name: string;
  type: 'helmet' | 'chestplate' | 'leggings' | 'boots' | 'weapon';
  rarity: 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary' | 'mythic';
  stars: number;
  reforge?: string;
  stats: {
    health?: number;
    defense?: number;
    strength?: number;
    critDamage?: number;
    critChance?: number;
    attackSpeed?: number;
    intelligence?: number;
    damage?: number;
  };
  upgradeProgress?: {
    current: number;
    max: number;
  };
  gemstones?: string[];
  enchantments?: { [key: string]: number };
}

export interface PlayerData {
  username: string;
  uuid: string;
  skills: {
    combat: number;
    catacombs: number;
    strength: number;
  };
  stats: {
    health: number;
    defense: number;
    strength: number;
    critChance: number;
    critDamage: number;
    attackSpeed: number;
  };
  equipment: {
    armor: Equipment[];
    weapon: Equipment | null;
  };
}

export interface UpgradeRecommendation {
  priority: 'high' | 'medium' | 'low';
  title: string;
  description: string;
  current: string;
  recommended: string;
  stats?: {
    improvement: string;
  };
  cost?: string;
}

export interface BuildConfig {
  helmet: Equipment | null;
  chestplate: Equipment | null;
  leggings: Equipment | null;
  boots: Equipment | null;
  weapon: Equipment | null;
  petType: string | null;
  petLevel: number;
  skillLevels: {
    combat: number;
    strength: number;
    critDamage: number;
  };
  potions: string[];
  masterMode: boolean;
  catacombsLevel: number;
  selectedClass: string;
  enchantments: {
    criticalEnchant: number;
    sharpnessEnchant: number;
    giantKillerEnchant: number;
  };
}

export interface CombatStats {
  totalHealth: number;
  totalDefense: number;
  effectiveHealth: number;
  totalStrength: number;
  totalCritDamage: number;
  totalCritChance: number;
  baseDamage: number;
  critDamage: number;
  averageDamage: number;
  attackSpeed: number;
  dps: number;
}
