import type { PlayerData, Equipment } from '../types';

export async function fetchPlayerData(username: string): Promise<PlayerData> {
  try {
    const response = await fetch(`http://localhost:5000/api/player/${username}`);
    
    if (!response.ok) {
      if (response.status === 400 || response.status === 404) {
        throw new Error(`Error ${response.status}: No player found with username "${username}"`);
      }
      throw new Error(`Error ${response.status}: ${response.statusText}`);
    }

    const data = await response.json();
    const { uuid, profiles } = data;

    // Find the selected profile or use the first one
    let selectedProfile = null;
    let selectedProfileId = '';

    for (const [profileId, profile] of Object.entries(profiles)) {
      if ((profile as any).selected || !selectedProfile) {
        selectedProfile = profile;
        selectedProfileId = profileId;
      }
    }

    if (!selectedProfile) {
      throw new Error('No Skyblock profile found for this player');
    }

    const parsed = parseHypixelProfile(username, uuid, selectedProfile);
    return parsed;
  } catch (error) {
    throw error;
  }
}

interface HypixelMember {
  uuid: string;
  experience?: { [key: string]: number };
  stats?: { [key: string]: number };
  dungeons?: any;
  equipment?: { [key: string]: any };
  inventory?: { [key: string]: any };
  armor?: { [key: string]: any };
  nether_armor?: { [key: string]: any };
  accessories?: { [key: string]: any };
}

function parseHypixelProfile(username: string, uuid: string, profile: any): PlayerData {
  // The profile.data contains the full SkyBlock profile data
  const profileData = profile.data || {};
  const members: { [key: string]: any } = profileData.members || {};

  // Get the current user's data from members using UUID
  const memberData = members[uuid];
  
  if (!memberData) {
    console.warn('No member data found for UUID:', uuid);
    return {
      username,
      uuid,
      skills: { combat: 0, catacombs: 0, strength: 0 },
      stats: { health: 100, defense: 0, strength: 0, critChance: 0, critDamage: 0, attackSpeed: 0 },
      equipment: { armor: [], weapon: null },
    };
  }

  // Try to use parsed equipment if available
  const parsedEquip = memberData.parsed_equipment;
  if (parsedEquip) {
    return parseEquipmentData(username, uuid, memberData, parsedEquip);
  }

  // Fallback: return basic skills-only data
  const combatXp = memberData.player_data?.experience?.COMBAT || 0;
  const catacombsXp = memberData.player_data?.experience?.CATACOMBS || 0;
  const strengthXp = memberData.player_data?.experience?.STRENGTH || 0;

  return {
    username,
    uuid,
    skills: {
      combat: getSkillLevel(combatXp),
      catacombs: getSkillLevel(catacombsXp),
      strength: getSkillLevel(strengthXp),
    },
    stats: {
      health: 100,
      defense: 0,
      strength: 0,
      critChance: 0,
      critDamage: 0,
      attackSpeed: 0,
    },
    equipment: { armor: [], weapon: null },
  };
}

function parseEquipmentData(username: string, uuid: string, memberData: any, equipment: any): PlayerData {
  const armor: Equipment[] = [];
  let totalHealth = 100;
  let totalDefense = 0;
  let totalStrength = 0;
  let totalCritDamage = 0;
  let totalCritChance = 0;
  let totalAttackSpeed = 0;
  let weapon: Equipment | null = null;

  // Parse armor slots
  const armorSlots = ['helmet', 'chestplate', 'leggings', 'boots'];
  for (const slot of armorSlots) {
    const item = equipment[slot];
    if (item && item.id) {
      const stars = item.stars || 0;
      const starMultiplier = Math.pow(1.05, stars);

      const armorPiece: Equipment = {
        id: item.id,
        name: item.name || `Unknown ${slot}`,
        type: slot as any,
        rarity: parseRarity(item.rarity || 'COMMON'),
        stars: stars,
        reforge: item.reforge || '',
        stats: {
          health: (item.stats?.health || 0) * starMultiplier,
          defense: (item.stats?.defense || 0) * starMultiplier,
          strength: (item.stats?.strength || 0) * starMultiplier,
          critDamage: (item.stats?.crit_damage || 0) * starMultiplier,
          critChance: (item.stats?.crit_chance || 0) * starMultiplier,
        },
        enchantments: item.enchantments || {},
      };

      armor.push(armorPiece);
      totalHealth += armorPiece.stats.health || 0;
      totalDefense += armorPiece.stats.defense || 0;
      totalStrength += armorPiece.stats.strength || 0;
      totalCritDamage += armorPiece.stats.critDamage || 0;
      totalCritChance += armorPiece.stats.critChance || 0;
    }
  }

  // Parse weapon
  if (equipment.main_hand && equipment.main_hand.id) {
    const weaponItem = equipment.main_hand;
    const stars = weaponItem.stars || 0;
    const starMultiplier = Math.pow(1.05, stars);

    weapon = {
      id: weaponItem.id,
      name: weaponItem.name || 'Unknown Weapon',
      type: 'weapon',
      rarity: parseRarity(weaponItem.rarity || 'COMMON'),
      stars: stars,
      reforge: weaponItem.reforge || '',
      stats: {
        damage: (weaponItem.stats?.damage || 100) * starMultiplier,
        strength: (weaponItem.stats?.strength || 0) * starMultiplier,
        critDamage: (weaponItem.stats?.crit_damage || 0) * starMultiplier,
        critChance: (weaponItem.stats?.crit_chance || 0) * starMultiplier,
      },
      enchantments: weaponItem.enchantments || {},
    };

    totalStrength += weapon.stats.strength || 0;
    totalCritDamage += weapon.stats.critDamage || 0;
    totalCritChance += weapon.stats.critChance || 0;
    totalAttackSpeed += (weaponItem.stats?.attack_speed || 0) * starMultiplier;
  }

  // Extract skill levels
  const combatLevel = getSkillLevel(memberData.player_data?.experience?.COMBAT || 0);
  const catacombsLevel = getSkillLevel(memberData.player_data?.experience?.CATACOMBS || 0);
  const strengthLevel = getSkillLevel(memberData.player_data?.experience?.STRENGTH || 0);

  const finalCritChance = Math.min(Math.round(totalCritChance), 100);

  return {
    username,
    uuid,
    skills: {
      combat: combatLevel,
      catacombs: catacombsLevel,
      strength: strengthLevel,
    },
    stats: {
      health: Math.round(totalHealth),
      defense: Math.round(totalDefense),
      strength: Math.round(totalStrength),
      critChance: finalCritChance,
      critDamage: Math.round(totalCritDamage),
      attackSpeed: Math.round(totalAttackSpeed * 100) / 100,
    },
    equipment: {
      armor,
      weapon,
    },
  };
}

function getSkillLevel(xp: number): number {
  // XP thresholds for each level
  const thresholds = [
    0, 50, 150, 275, 435, 635, 885, 1200, 1575, 2025, // 1-10
    2550, 3150, 3835, 4605, 5460, 6400, 7425, 8535, 9735, 11025, // 11-20
    12400, 13860, 15405, 17040, 18765, 20580, 22500, 24525, 26655, 28900, // 21-30
    31255, 33725, 36320, 39045, 41905, 44905, 48050, 51355, 54825, 58475, // 31-40
    62300, 66300, 70575, 75100, 79900, 84975, 90325, 96000, 102000, 108500, // 41-50
  ];

  for (let i = thresholds.length - 1; i >= 0; i--) {
    if (xp >= thresholds[i]) {
      return i + 1;
    }
  }
  return 0;
}

function parseRarity(rarity: string): 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary' | 'mythic' {
  const rarityMap: { [key: string]: any } = {
    COMMON: 'common',
    UNCOMMON: 'uncommon',
    RARE: 'rare',
    EPIC: 'epic',
    LEGENDARY: 'legendary',
    MYTHIC: 'mythic',
  };
  return rarityMap[rarity.toUpperCase()] || 'common';
}