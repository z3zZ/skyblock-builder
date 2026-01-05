/**
 * SkyBlock Combat Calculator
 * Calculates damage, DPS, effective HP, and combat metrics
 */

export interface CombatStats {
  health: number;
  defense: number;
  strength: number;
  critChance: number;
  critDamage: number;
  attackSpeed: number;
  weaponDamage: number;
  combatLevel: number;
  isMasterMode: boolean;
  dungeonFloor: number;
}

export interface DamageOutput {
  baseDamage: number;
  strengthBonus: number;
  combatLevelBonus: number;
  critDamage: number;
  avgDamagePerHit: number;
  dps: number;
  critChance: number;
  effectiveHP: number;
  damageReduction: number;
}

/**
 * Calculate base weapon damage
 * Base is typically from weapon stats
 */
export function calculateBaseDamage(weaponDamage: number, strength: number): number {
  // Strength adds 5% damage per stat point
  const strengthBonus = (strength / 100) * weaponDamage;
  return weaponDamage + strengthBonus;
}

/**
 * Get combat level bonus
 * Levels 1-50: 4% per level
 * Levels 51-60: 1% per level
 */
export function getCombatLevelBonus(combatLevel: number): number {
  if (combatLevel <= 0) return 0;
  
  let bonus = 0;
  if (combatLevel <= 50) {
    bonus = combatLevel * 0.04;
  } else {
    bonus = (50 * 0.04) + ((combatLevel - 50) * 0.01);
  }
  
  return bonus;
}

/**
 * Calculate critical damage multiplier
 * Base 50% crit damage (baseline)
 * Additional crit damage scales with crit chance
 */
export function calculateCritMultiplier(critChance: number, critDamage: number): number {
  // Crit multiplier = 1 + (crit damage * crit chance as decimal)
  const critMultiplier = 1 + (critDamage / 100) * (critChance / 100);
  return critMultiplier;
}

/**
 * Calculate average damage per hit
 */
export function calculateAvgDamagePerHit(
  baseDamage: number,
  combatLevelBonus: number,
  critMultiplier: number
): number {
  const damageWithBonus = baseDamage * (1 + combatLevelBonus);
  const avgDamage = damageWithBonus * critMultiplier;
  return Math.round(avgDamage);
}

/**
 * Calculate DPS (Damage Per Second)
 * formula: avg damage per hit * (attack speed + 1) / 20
 * Attack speed is typically 0-5
 */
export function calculateDPS(
  avgDamagePerHit: number,
  attackSpeed: number
): number {
  const dps = avgDamagePerHit * ((attackSpeed + 1) / 20);
  return Math.round(dps);
}

/**
 * Calculate damage reduction from defense
 * formula: defense / (defense + 100)
 * This gives percentage of damage reduced
 */
export function calculateDamageReduction(defense: number): number {
  return Math.min(defense / (defense + 100), 0.95); // Cap at 95%
}

/**
 * Calculate effective HP
 * Effective HP = Health * (Defense + 100) / 100
 */
export function calculateEffectiveHP(health: number, defense: number): number {
  const multiplier = (defense + 100) / 100;
  return Math.round(health * multiplier);
}

/**
 * Calculate dungeon scaling
 * Master mode and different floors have different multipliers
 */
export function getDungeonScaling(
  isMasterMode: boolean,
  dungeonFloor: number
): number {
  // Base scaling by floor (F1-F7, M1-M7)
  const floorNumber = dungeonFloor % 10; // 1-7
  let baseScaling = 1 + (floorNumber * 0.15); // 15% per floor
  
  // Master mode adds additional scaling
  if (isMasterMode) {
    baseScaling *= 1.5; // 50% harder in master
  }
  
  return baseScaling;
}

/**
 * Complete damage calculation
 */
export function calculateFullDamageOutput(stats: CombatStats): DamageOutput {
  const baseDamage = calculateBaseDamage(stats.weaponDamage, stats.strength);
  const combatBonus = getCombatLevelBonus(stats.combatLevel);
  const critMult = calculateCritMultiplier(stats.critChance, stats.critDamage);
  const avgDamage = calculateAvgDamagePerHit(baseDamage, combatBonus, critMult);
  const dps = calculateDPS(avgDamage, stats.attackSpeed);
  const damageReduction = calculateDamageReduction(stats.defense);
  const effectiveHP = calculateEffectiveHP(stats.health, stats.defense);
  
  // Apply dungeon scaling
  const dungeonScaling = getDungeonScaling(stats.isMasterMode, stats.dungeonFloor);
  
  return {
    baseDamage: Math.round(baseDamage),
    strengthBonus: Math.round((stats.strength / 100) * stats.weaponDamage),
    combatLevelBonus: Math.round(combatBonus * 100) / 100,
    critDamage: stats.critDamage,
    avgDamagePerHit: avgDamage,
    dps: Math.round(dps * dungeonScaling),
    critChance: stats.critChance,
    effectiveHP,
    damageReduction: Math.round(damageReduction * 10000) / 100,
  };
}

/**
 * Get upgrade recommendations
 */
export function getUpgradeRecommendations(
  currentStats: CombatStats,
  effectiveHP: number
): { stat: string; impact: string; priority: number }[] {
  const recommendations = [];
  
  // Defense is too low
  if (currentStats.defense < 100) {
    recommendations.push({
      stat: 'Defense',
      impact: 'Critical - You take 100% damage!',
      priority: 1,
    });
  }
  
  // Health is low for the floor
  const minHealthForFloor = currentStats.dungeonFloor * 100 + 100;
  if (currentStats.health < minHealthForFloor) {
    recommendations.push({
      stat: 'Health',
      impact: `Get at least ${minHealthForFloor} HP for this floor`,
      priority: 2,
    });
  }
  
  // Crit chance too low (should be 30%+ minimum)
  if (currentStats.critChance < 30) {
    recommendations.push({
      stat: 'Crit Chance',
      impact: 'Increases average damage significantly',
      priority: 3,
    });
  }
  
  // Strength should scale with other stats
  if (currentStats.strength < currentStats.defense * 0.5) {
    recommendations.push({
      stat: 'Strength',
      impact: 'Boost damage output',
      priority: 4,
    });
  }
  
  return recommendations.sort((a, b) => a.priority - b.priority);
}

/**
 * Compare two loadouts
 */
export function compareLoadouts(
  loadout1: DamageOutput,
  loadout2: DamageOutput
): { winner: 'loadout1' | 'loadout2' | 'equal'; dpsAdvantage: number; survivabilityAdvantage: number } {
  const dpsDiff = loadout1.dps - loadout2.dps;
  const survDiff = loadout1.effectiveHP - loadout2.effectiveHP;
  
  let winner: 'loadout1' | 'loadout2' | 'equal' = 'equal';
  if (dpsDiff > 0 && survDiff > 0) {
    winner = 'loadout1';
  } else if (dpsDiff < 0 && survDiff < 0) {
    winner = 'loadout2';
  }
  
  return {
    winner,
    dpsAdvantage: Math.abs(dpsDiff),
    survivabilityAdvantage: Math.abs(survDiff),
  };
}
