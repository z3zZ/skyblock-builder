import type { PlayerData, UpgradeRecommendation } from '../types';

export function getUpgradeRecommendations(playerData: PlayerData): UpgradeRecommendation[] {
  const recommendations: UpgradeRecommendation[] = [];

  // Check armor upgrades
  playerData.equipment.armor.forEach(piece => {
    // Check star levels
    if (piece.stars < 5) {
      recommendations.push({
        priority: 'high',
        title: `Star Up ${piece.name}`,
        description: `Upgrade to ${piece.stars + 1}★ for improved stats`,
        current: `${piece.stars}★ ${piece.name}`,
        recommended: `${piece.stars + 1}★ ${piece.name}`,
        stats: {
          improvement: '+10% all stats',
        },
        cost: '2.5M coins',
      });
    }

    // Check reforge
    if (!piece.reforge || piece.reforge !== 'Ancient') {
      recommendations.push({
        priority: 'medium',
        title: `Reforge ${piece.name}`,
        description: 'Apply Ancient reforge for optimal combat stats',
        current: piece.reforge || 'No Reforge',
        recommended: 'Ancient',
        stats: {
          improvement: '+8 Strength, +8 Crit Damage',
        },
        cost: '500K coins',
      });
    }

    // Check for gemstone slots
    if (piece.upgradeProgress && piece.upgradeProgress.current < piece.upgradeProgress.max) {
      recommendations.push({
        priority: 'medium',
        title: `Upgrade Gemstones on ${piece.name}`,
        description: 'Add or upgrade gemstones for additional stats',
        current: `${piece.upgradeProgress.current}/${piece.upgradeProgress.max}`,
        recommended: `${piece.upgradeProgress.max}/${piece.upgradeProgress.max}`,
        stats: {
          improvement: '+30 Strength per gemstone',
        },
        cost: '1.3M coins per',
      });
    }
  });

  // Check weapon upgrades
  if (playerData.equipment.weapon) {
    const weapon = playerData.equipment.weapon;
    
    if (weapon.stars < 5) {
      recommendations.push({
        priority: 'high',
        title: `Star Up ${weapon.name}`,
        description: 'Increase weapon damage and stats significantly',
        current: `${weapon.stars}★ ${weapon.name}`,
        recommended: `${weapon.stars + 1}★ ${weapon.name}`,
        stats: {
          improvement: '+10% damage',
        },
        cost: '3M coins',
      });
    }

    if (!weapon.reforge || weapon.reforge !== 'Withered') {
      recommendations.push({
        priority: 'high',
        title: `Reforge ${weapon.name}`,
        description: 'Apply Withered reforge for maximum DPS',
        current: weapon.reforge || 'No Reforge',
        recommended: 'Withered',
        stats: {
          improvement: '+100 Strength',
        },
        cost: '750K coins',
      });
    }
  }

  // Skill-based recommendations
  if (playerData.skills.combat < 50) {
    recommendations.push({
      priority: 'medium',
      title: 'Level Up Combat Skill',
      description: 'Increase combat level for more health and combat stats',
      current: `Combat ${playerData.skills.combat}`,
      recommended: `Combat 50`,
      stats: {
        improvement: '+2 HP per level',
      },
    });
  }

  // Armor set recommendations
  const hasFullSet = playerData.equipment.armor.length === 4;
  if (hasFullSet) {
    const armorNames = playerData.equipment.armor.map(a => a.name.toLowerCase());
    const isShadowAssassin = armorNames.every(n => n.includes('shadow assassin'));
    
    if (isShadowAssassin && playerData.stats.strength > 400) {
      recommendations.push({
        priority: 'low',
        title: 'Consider Necron Armor',
        description: 'Upgrade to Necron for better damage scaling at high strength',
        current: 'Shadow Assassin Set',
        recommended: 'Necron Set',
        stats: {
          improvement: '+15% effective damage',
        },
        cost: '150M coins',
      });
    }
  }

  // Sort by priority
  const priorityOrder = { high: 0, medium: 1, low: 2 };
  return recommendations.sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]);
}
