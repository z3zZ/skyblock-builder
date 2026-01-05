/**
 * Comprehensive SkyBlock Combat Calculations
 * Based on official SkyBlock mechanics and dungeon scaling
 */

export interface EquipmentStats {
  health: number;
  defense: number;
  strength: number;
  critChance: number;
  critDamage: number;
  attackSpeed: number;
  weaponDamage: number;
}

export interface DamageStats {
  effectiveHealth: number;
  baseDamage: number;
  critDamage: number;
  averageDamage: number;
  dps: number;
  damageReduction: number;
  combatLevelBonus: number;
}

/**
 * Calculate damage stats with accurate SkyBlock formulas
 */
export function calculateDamageStats(stats: {
  health: number;
  defense: number;
  strength: number;
  critChance: number;
  critDamage: number;
  attackSpeed: number;
  weaponDamage?: number;
  combatLevel?: number;
}): DamageStats {
  const weaponDamage = stats.weaponDamage || 100;
  const combatLevel = stats.combatLevel || 0;

  // Strength bonus: +5% damage per stat point
  const strengthMultiplier = 1 + stats.strength / 100;
  
  // Base damage calculation
  const baseDamage = Math.round(weaponDamage * strengthMultiplier);

  // Combat level bonus
  let combatBonus = 0;
  if (combatLevel <= 50) {
    combatBonus = combatLevel * 0.04; // 4% per level up to 50
  } else {
    combatBonus = (50 * 0.04) + ((combatLevel - 50) * 0.01); // 1% per level after 50
  }

  const damageWithComboBonus = baseDamage * (1 + combatBonus);

  // Crit damage calculation
  const critMultiplier = 1 + (stats.critDamage / 100) * (stats.critChance / 100);
  const avgDamageWithCrit = Math.round(damageWithComboBonus * critMultiplier);

  // Critical damage on hit
  const maxCritDamage = Math.round(damageWithComboBonus * (1 + stats.critDamage / 100));

  // Defense reduction (capped at 95%)
  const damageReduction = Math.min(stats.defense / (stats.defense + 100), 0.95);

  // DPS Calculation: damage × (attack speed + 1) / 20
  const dps = Math.round(avgDamageWithCrit * ((stats.attackSpeed + 1) / 20));

  // Effective HP: health × (defense + 100) / 100
  const effectiveHealth = Math.round(stats.health * (stats.defense + 100) / 100);

  return {
    effectiveHealth,
    baseDamage,
    critDamage: maxCritDamage,
    averageDamage: avgDamageWithCrit,
    dps,
    damageReduction: Math.round(damageReduction * 10000) / 100,
    combatLevelBonus: Math.round(combatBonus * 100),
  };
}

/**
 * Calculate stats from equipment
 * Includes star level multipliers and reforge bonuses
 */
export function calculateEquipmentStats(equipment: {
  armor: Array<{
    stats: {
      health?: number;
      defense?: number;
      strength?: number;
      critDamage?: number;
      critChance?: number;
    };
    stars: number;
  }>;
  weapon: {
    stats: {
      damage?: number;
      strength?: number;
      critDamage?: number;
      critChance?: number;
      attackSpeed?: number;
    };
    stars: number;
  } | null;
}) {
  let totalHealth = 100;
  let totalDefense = 0;
  let totalStrength = 0;
  let totalCritDamage = 50; // Base crit damage
  let totalCritChance = 0;
  let totalAttackSpeed = 0;
  let weaponDamage = 100;

  // Process armor - each star adds 5% to stats (exponential scaling)
  equipment.armor.forEach(piece => {
    const starMultiplier = Math.pow(1.05, piece.stars); // Star level scaling
    
    totalHealth += (piece.stats.health || 0) * starMultiplier;
    totalDefense += (piece.stats.defense || 0) * starMultiplier;
    totalStrength += (piece.stats.strength || 0) * starMultiplier;
    totalCritDamage += (piece.stats.critDamage || 0) * starMultiplier;
    totalCritChance += (piece.stats.critChance || 0) * starMultiplier;
  });

  // Process weapon
  if (equipment.weapon) {
    const starMultiplier = Math.pow(1.05, equipment.weapon.stars);
    
    weaponDamage = (equipment.weapon.stats.damage || 100) * starMultiplier;
    totalStrength += (equipment.weapon.stats.strength || 0) * starMultiplier;
    totalCritDamage += (equipment.weapon.stats.critDamage || 0) * starMultiplier;
    totalCritChance += (equipment.weapon.stats.critChance || 0) * starMultiplier;
    totalAttackSpeed += (equipment.weapon.stats.attackSpeed || 0) * starMultiplier;
  }

  // Cap crit chance at 100%
  const finalCritChance = Math.min(totalCritChance, 100);

  return {
    health: Math.round(totalHealth),
    defense: Math.round(totalDefense),
    strength: Math.round(totalStrength),
    critChance: Math.round(finalCritChance),
    critDamage: Math.round(totalCritDamage),
    attackSpeed: Math.round(totalAttackSpeed * 100) / 100,
    weaponDamage: Math.round(weaponDamage),
  };
}

/**
 * Get upgrade recommendations based on current stats
 */
export function getUpgradeRecommendations(stats: EquipmentStats, dungeonFloor: number = 1): {
  stat: string;
  current: number;
  recommended: number;
  priority: number;
  reason: string;
}[] {
  const recommendations = [];

  // Defense recommendation based on dungeon floor
  const minDefense = dungeonFloor * 50 + 50;
  if (stats.defense < minDefense) {
    recommendations.push({
      stat: 'Defense',
      current: stats.defense,
      recommended: minDefense,
      priority: 1,
      reason: `Floor ${dungeonFloor} requires ~${minDefense} defense for safe clearing`,
    });
  }

  // Health recommendation
  const minHealth = dungeonFloor * 100 + 300;
  if (stats.health < minHealth) {
    recommendations.push({
      stat: 'Health',
      current: stats.health,
      recommended: minHealth,
      priority: 1,
      reason: `You need at least ${minHealth} HP for this floor`,
    });
  }

  // Crit chance recommendation (minimum 30%)
  if (stats.critChance < 30) {
    recommendations.push({
      stat: 'Critical Chance',
      current: stats.critChance,
      recommended: 30,
      priority: 2,
      reason: 'Increases average damage significantly',
    });
  }

  // Strength recommendation (should scale with other stats)
  const idealStrength = Math.max(stats.defense * 0.5, 100);
  if (stats.strength < idealStrength * 0.8) {
    recommendations.push({
      stat: 'Strength',
      current: stats.strength,
      recommended: Math.round(idealStrength),
      priority: 2,
      reason: 'Boost damage output for faster kills',
    });
  }

  return recommendations.sort((a, b) => a.priority - b.priority);
}

