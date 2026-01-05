import type { Equipment } from '../types';

// Comprehensive Skyblock items database with all major armour sets and weapons
const ITEMS_DATABASE: Equipment[] = [
  // Warden Armour (Dungeon Tier - Combat Armor)
  { id: 'WARDEN_HELMET', name: 'Warden Helmet', type: 'helmet', rarity: 'legendary', stars: 0, stats: { health: 120, defense: 110, strength: 40, critDamage: 20 } },
  { id: 'WARDEN_CHESTPLATE', name: 'Warden Chestplate', type: 'chestplate', rarity: 'legendary', stars: 0, stats: { health: 180, defense: 160, strength: 60, critDamage: 30 } },
  { id: 'WARDEN_LEGGINGS', name: 'Warden Leggings', type: 'leggings', rarity: 'legendary', stars: 0, stats: { health: 160, defense: 140, strength: 50, critDamage: 25 } },
  { id: 'WARDEN_BOOTS', name: 'Warden Boots', type: 'boots', rarity: 'legendary', stars: 0, stats: { health: 110, defense: 100, strength: 35, critDamage: 15 } },

  // Necron's Armour
  { id: 'necron_helmet', name: "Necron's Helmet", type: 'helmet', rarity: 'legendary', stars: 0, stats: { health: 100, defense: 60, strength: 40, critDamage: 30 } },
  { id: 'necron_chestplate', name: "Necron's Chestplate", type: 'chestplate', rarity: 'legendary', stars: 0, stats: { health: 160, defense: 120, strength: 60, critDamage: 30 } },
  { id: 'necron_leggings', name: "Necron's Leggings", type: 'leggings', rarity: 'legendary', stars: 0, stats: { health: 140, defense: 100, strength: 50, critDamage: 30 } },
  { id: 'necron_boots', name: "Necron's Boots", type: 'boots', rarity: 'legendary', stars: 0, stats: { health: 90, defense: 70, strength: 35, critDamage: 30 } },

  // Shadow Assassin Armour
  { id: 'shadow_assassin_helmet', name: 'Shadow Assassin Helmet', type: 'helmet', rarity: 'legendary', stars: 0, stats: { health: 110, defense: 90, strength: 25, critChance: 15, critDamage: 35 } },
  { id: 'shadow_assassin_chestplate', name: 'Shadow Assassin Chestplate', type: 'chestplate', rarity: 'legendary', stars: 0, stats: { health: 170, defense: 150, strength: 40, critChance: 15, critDamage: 35 } },
  { id: 'shadow_assassin_leggings', name: 'Shadow Assassin Leggings', type: 'leggings', rarity: 'legendary', stars: 0, stats: { health: 150, defense: 130, strength: 35, critChance: 15, critDamage: 35 } },
  { id: 'shadow_assassin_boots', name: 'Shadow Assassin Boots', type: 'boots', rarity: 'legendary', stars: 0, stats: { health: 100, defense: 80, strength: 20, critChance: 15, critDamage: 35 } },

  // Superior Dragon Armour
  { id: 'superior_dragon_helmet', name: 'Superior Dragon Helmet', type: 'helmet', rarity: 'legendary', stars: 0, stats: { health: 90, defense: 10, strength: 5, critChance: 2, critDamage: 12 } },
  { id: 'superior_dragon_chestplate', name: 'Superior Dragon Chestplate', type: 'chestplate', rarity: 'legendary', stars: 0, stats: { health: 150, defense: 60, strength: 10, critChance: 2, critDamage: 12 } },
  { id: 'superior_dragon_leggings', name: 'Superior Dragon Leggings', type: 'leggings', rarity: 'legendary', stars: 0, stats: { health: 130, defense: 50, strength: 10, critChance: 2, critDamage: 12 } },
  { id: 'superior_dragon_boots', name: 'Superior Dragon Boots', type: 'boots', rarity: 'legendary', stars: 0, stats: { health: 80, defense: 30, strength: 5, critChance: 2, critDamage: 12 } },

  // Strong Dragon Armour
  { id: 'strong_dragon_helmet', name: 'Strong Dragon Helmet', type: 'helmet', rarity: 'legendary', stars: 0, stats: { health: 90, defense: 10, strength: 25 } },
  { id: 'strong_dragon_chestplate', name: 'Strong Dragon Chestplate', type: 'chestplate', rarity: 'legendary', stars: 0, stats: { health: 150, defense: 60, strength: 25 } },
  { id: 'strong_dragon_leggings', name: 'Strong Dragon Leggings', type: 'leggings', rarity: 'legendary', stars: 0, stats: { health: 130, defense: 50, strength: 25 } },
  { id: 'strong_dragon_boots', name: 'Strong Dragon Boots', type: 'boots', rarity: 'legendary', stars: 0, stats: { health: 80, defense: 30, strength: 25 } },

  // Young Dragon Armour
  { id: 'young_dragon_helmet', name: 'Young Dragon Helmet', type: 'helmet', rarity: 'epic', stars: 0, stats: { health: 70, defense: 60 } },
  { id: 'young_dragon_chestplate', name: 'Young Dragon Chestplate', type: 'chestplate', rarity: 'epic', stars: 0, stats: { health: 120, defense: 100 } },
  { id: 'young_dragon_leggings', name: 'Young Dragon Leggings', type: 'leggings', rarity: 'epic', stars: 0, stats: { health: 110, defense: 90 } },
  { id: 'young_dragon_boots', name: 'Young Dragon Boots', type: 'boots', rarity: 'epic', stars: 0, stats: { health: 60, defense: 60 } },

  // Frozen Blaze Armour
  { id: 'frozen_blaze_helmet', name: 'Frozen Blaze Helmet', type: 'helmet', rarity: 'legendary', stars: 0, stats: { health: 100, defense: 40, strength: 30, critChance: 5, critDamage: 20 } },
  { id: 'frozen_blaze_chestplate', name: 'Frozen Blaze Chestplate', type: 'chestplate', rarity: 'legendary', stars: 0, stats: { health: 160, defense: 80, strength: 50, critChance: 5, critDamage: 20 } },
  { id: 'frozen_blaze_leggings', name: 'Frozen Blaze Leggings', type: 'leggings', rarity: 'legendary', stars: 0, stats: { health: 140, defense: 60, strength: 40, critChance: 5, critDamage: 20 } },
  { id: 'frozen_blaze_boots', name: 'Frozen Blaze Boots', type: 'boots', rarity: 'legendary', stars: 0, stats: { health: 90, defense: 40, strength: 25, critChance: 5, critDamage: 20 } },

  // Crimson Armour
  { id: 'crimson_helmet', name: 'Crimson Helmet', type: 'helmet', rarity: 'legendary', stars: 0, stats: { health: 135, defense: 90, strength: 30, critChance: 10, critDamage: 25 } },
  { id: 'crimson_chestplate', name: 'Crimson Chestplate', type: 'chestplate', rarity: 'legendary', stars: 0, stats: { health: 215, defense: 150, strength: 50, critChance: 10, critDamage: 25 } },
  { id: 'crimson_leggings', name: 'Crimson Leggings', type: 'leggings', rarity: 'legendary', stars: 0, stats: { health: 195, defense: 130, strength: 40, critChance: 10, critDamage: 25 } },
  { id: 'crimson_boots', name: 'Crimson Boots', type: 'boots', rarity: 'legendary', stars: 0, stats: { health: 125, defense: 90, strength: 25, critChance: 10, critDamage: 25 } },

  // Weapons
  { id: 'hyperion', name: 'Hyperion', type: 'weapon', rarity: 'legendary', stars: 0, stats: { damage: 260, strength: 150, critDamage: 30 } },
  { id: 'aspect_of_the_end', name: 'Aspect of the End', type: 'weapon', rarity: 'legendary', stars: 0, stats: { damage: 240, strength: 130, critDamage: 50 } },
  { id: 'shadow_fury', name: 'Shadow Fury', type: 'weapon', rarity: 'legendary', stars: 0, stats: { damage: 250, strength: 120, critChance: 20, critDamage: 50 } },
  { id: 'atomsplit_katana', name: 'Atomsplit Katana', type: 'weapon', rarity: 'legendary', stars: 0, stats: { damage: 245, strength: 150, attackSpeed: 0.5 } },
  { id: 'juju_shortbow', name: 'Juju Shortbow', type: 'weapon', rarity: 'legendary', stars: 0, stats: { damage: 270, strength: 40, critChance: 30 } },
  { id: 'terminator', name: 'Terminator', type: 'weapon', rarity: 'legendary', stars: 0, stats: { damage: 310, strength: 60, critChance: 35, critDamage: 120 } },
];

export async function fetchSkyblockItems(): Promise<Equipment[]> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 100));
  return ITEMS_DATABASE;
}

/**
 * Get items by armor slot type
 */
export function getItemsBySlot(slot: 'helmet' | 'chestplate' | 'leggings' | 'boots' | 'weapon'): Equipment[] {
  return ITEMS_DATABASE.filter(item => item.type === slot);
}

/**
 * Search items by name and slot
 */
export function searchItems(query: string, slot: string): Equipment[] {
  const lowerQuery = query.toLowerCase();
  return ITEMS_DATABASE.filter(
    item => item.type === slot && item.name.toLowerCase().includes(lowerQuery)
  );
}
