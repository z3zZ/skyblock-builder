/**
 * SkyBlock Bazaar API Integration
 * Fetches real-time item prices from the bazaar
 */

export interface BazaarItem {
  id: string;
  name: string;
  sellPrice: number;
  buyPrice: number;
  lastUpdated: number;
}

const ITEM_ID_MAP: { [key: string]: string } = {
  // Armor pieces (examples)
  'WARDEN_HELMET': 'WARDEN_HELMET',
  'WARDEN_CHESTPLATE': 'WARDEN_CHESTPLATE',
  'WARDEN_LEGGINGS': 'WARDEN_LEGGINGS',
  'WARDEN_BOOTS': 'WARDEN_BOOTS',
  'SHADOW_ASSASSIN_HELMET': 'SHADOW_ASSASSIN_HELMET',
  'SHADOW_ASSASSIN_CHESTPLATE': 'SHADOW_ASSASSIN_CHESTPLATE',
  'SHADOW_ASSASSIN_LEGGINGS': 'SHADOW_ASSASSIN_LEGGINGS',
  'SHADOW_ASSASSIN_BOOTS': 'SHADOW_ASSASSIN_BOOTS',
  'NECRON_HELMET': 'NECRON_HELMET',
  'NECRON_CHESTPLATE': 'NECRON_CHESTPLATE',
  'NECRON_LEGGINGS': 'NECRON_LEGGINGS',
  'NECRON_BOOTS': 'NECRON_BOOTS',
  // Weapons (examples)
  'ASPECT_OF_THE_END': 'ASPECT_OF_THE_END',
  'HYPERION': 'HYPERION',
  'ATOMSPLIT_KATANA': 'ATOMSPLIT_KATANA',
  'JUJU_SHORTBOW': 'JUJU_SHORTBOW',
  'SHADOW_FURY': 'SHADOW_FURY',
};

/**
 * Fetch bazaar prices from the backend
 */
export async function fetchBazaarPrices(): Promise<{ [itemId: string]: BazaarItem }> {
  try {
    const response = await fetch('http://localhost:5000/api/bazaar');
    
    if (!response.ok) {
      throw new Error('Failed to fetch bazaar data');
    }

    const data = await response.json();
    const products = data.products || {};
    
    const bazaarItems: { [itemId: string]: BazaarItem } = {};

    for (const [itemId, product] of Object.entries(products)) {
      const p = product as any;
      if (p.quick_status) {
        bazaarItems[itemId] = {
          id: itemId,
          name: itemId.replace(/_/g, ' '),
          sellPrice: Math.round(p.quick_status.sellPrice || 0),
          buyPrice: Math.round(p.quick_status.buyPrice || 0),
          lastUpdated: Date.now(),
        };
      }
    }

    return bazaarItems;
  } catch (error) {
    console.error('Error fetching bazaar prices:', error);
    return {};
  }
}

/**
 * Get price for a specific item
 */
export async function getItemPrice(itemId: string): Promise<number | null> {
  try {
    const prices = await fetchBazaarPrices();
    const normalizedId = itemId.toUpperCase();
    
    if (prices[normalizedId]) {
      return prices[normalizedId].buyPrice;
    }
    
    return null;
  } catch (error) {
    console.error(`Error fetching price for ${itemId}:`, error);
    return null;
  }
}

/**
 * Calculate upgrade cost between two items
 */
export async function calculateUpgradeCost(
  currentItemId: string,
  newItemId: string
): Promise<{ currentPrice: number | null; newPrice: number | null; difference: number | null }> {
  const currentPrice = await getItemPrice(currentItemId);
  const newPrice = await getItemPrice(newItemId);
  
  return {
    currentPrice,
    newPrice,
    difference: currentPrice && newPrice ? newPrice - currentPrice : null,
  };
}

/**
 * Get a list of similar items sorted by price
 */
export async function getArmorAlternatives(
  slot: string,
  maxPrice?: number
): Promise<BazaarItem[]> {
  // This would need a proper item database
  // For now, return empty as a placeholder
  return [];
}
