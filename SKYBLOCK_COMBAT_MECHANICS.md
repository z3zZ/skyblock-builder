# Hypixel SkyBlock Combat Mechanics - Comprehensive Research

## 1. DAMAGE CALCULATION & FORMULA

### Base Damage Formula
**Final Damage = Base Damage × (1 + Strength/100) × Crit Multiplier**

Where:
- **Base Damage**: Weapon damage stat
- **Strength (❁)**: Increases damage linearly (1 Strength = 1% increase)
- **Crit Multiplier**: Determined by Crit Chance and Crit Damage

### Crit System
- **Crit Chance (☣)**: % chance to deal critical hit (100% cap triggers guaranteed crits)
- **Crit Damage (☠)**: Multiplier on damage when crit occurs
- **Damage with Crits**: `Base × (1 - CritChance) + Base × CritMultiplier × CritChance`

### Key Stats That Affect Damage
1. **❁ Damage** - Base weapon damage (starts at 5)
2. **❁ Strength** - Linear damage multiplier
3. **☣ Crit Chance** - Probability of critical hit (0-100%)
4. **☠ Crit Damage** - Critical hit damage multiplier
5. **⚔ Bonus Attack Speed** - Affects DPS (not individual hit damage)
6. **๑ Ability Damage** - Separate from melee damage
7. **⫽ Ferocity** - Increases critical hit rate (1 Ferocity = +1% guaranteed crit)

### Combat Level Scaling
- **Levels 1-50**: +4% additional Mob damage per level
- **Levels 51-60**: +1% additional Mob damage per level
- **Cumulative at Level 50**: +200% additional mob damage
- **Cumulative at Level 60**: +210% additional mob damage
- Also grants Crit Chance: +0.5% per level up to +30% at level 60

---

## 2. DEFENSE & SURVIVABILITY

### Defense Mechanics
**❈ Defense** reduces damage taken from mobs

**Damage After Defense = Base Damage × (1 - Defense / (Defense + 100))**
Or simplified: **Damage Reduction % = Defense / (Defense + 100) × 100**

Examples:
- 100 Defense = 50% damage reduction
- 200 Defense = 66.7% damage reduction
- 500 Defense = 83.3% damage reduction

### Effective HP Calculation
**Effective HP = Current HP / (1 - Defense / (Defense + 100))**
Or: **Effective HP = (Health × (Defense + 100)) / 100**

### True Defense (❂)
- Ignores % damage reduction calculations
- Flat defense that always applies
- Recommended by meta players for dungeons
- Used by armor sets like Warden's

### Health Regeneration
- **Health Regen (❤ Regen)**: Passive healing per second
- **Vampirism**: Heal % of missing health per kill
- **Life Steal**: Heal % of max health per hit (0.5% per level)
- **Drain**: Heal based on Crit Damage (0.1% + 0.1% per level per 100 Crit Damage, up to 1000)

### Damage Reduction Sources
1. **Protection (Armor Enchantment)**: +4-5 Defense per level (depending on tier)
2. **Fire Protection**: +60 Defense per level (I-V) / +20 Defense per level (VI-VII)
3. **Blast Protection**: +20 Defense per level
4. **Projectile Protection**: +7 Defense per level
5. **Thorns**: Reflects 3% of damage back to attacker
6. **Resilience**: Reduces damage from various sources

---

## 3. DUNGEON SCALING & MASTER MODE

### Dungeon Levels vs Normal Mode
- **Dungeon Floors F1-F7** (Normal Catacombs)
  - Each floor has increasing mob HP and damage
  - Completion modifiers increase XP rewards
  
- **Master Mode Floors M1-M7**
  - Significantly increased difficulty
  - Higher stat requirements
  - Better loot drops

### Dungeon Stat Scaling
**Dungeon XP Multipliers** (based on completion percentage):
- **F1-F3**: Base XP × (1 + Completions/100)
- **F4-F5**: Base XP × (1 + Completions/100)
- **F6**: Base XP × (1 + Completions/100)
- **F7**: Base XP × (1 + Completions/100)

**Master Mode XP Multipliers**:
- **M3**: 35,000 × (M3/100 + 1)
- **M4**: 55,000 × (M4/100 + 1)
- **M5**: 70,000 × (M5/100 + 1)
- **M6**: 100,000 × (M6/100 + 1)
- **M7**: 300,000 × (M7/100 + 1)

Caps: M3 (150%), M4 (100%), M5 (50%)

---

## 4. ABILITIES & DAMAGE ABILITIES

### Class-Based Abilities
1. **Berserker**: Speed-based damage scaling
2. **Mage**: Intelligence-based damage (Ability Damage)
3. **Archer**: Speed + Strength hybrid
4. **Tank**: Defensive abilities

### Ability Damage Scaling
**Ability Damage = Base ๑ Ability Damage × Intelligence Multiplier**
- Increased by Intelligence stat
- Enhanced by specific weapons/abilities
- Affected by enchantments with ability scaling

### Key Damage Abilities
- **Thunderbolt**: Deals % of Strength as damage every 3 hits (4-25% per level)
- **Thunderlord**: Similar to Thunderbolt (8-60% per level)
- **Fire Aspect**: Deals 50% per level of weapon damage per second (fire DoT)
- **Cleave**: Deals 3% of damage to nearby mobs within 3-6 blocks
- **Venomous**: Reduces enemy speed + stacks damage multiplier (0.3-1.8% per level)

---

## 5. STAT FORMULAS & DPS CALCULATIONS

### DPS Formula
**DPS = Damage Per Hit × (Attack Speed + 1) / 20**

Where Attack Speed is in percentage form (e.g., 100% = 2.0 multiplier)

### Damage Per Hit (Average)
**Avg Damage = Base Damage × Strength Multiplier × Crit Adjustment**

### Crit Adjusted Damage
**Crit Damage = Base × (1 - CritChance/100) + (Base × CritMultiplier) × (CritChance/100)**

### Combat Wisdom
- Increases Combat XP gain
- 1 Combat Wisdom = +1% Combat XP

### Stat Multipliers
- **Strength**: 1% per stat point (additive)
- **Crit Chance**: 1% per stat point (0-100% hard cap)
- **Crit Damage**: 1% per stat point (no cap)
- **Defense**: Scaling formula as above

---

## 6. ENCHANTMENTS FOR COMBAT

### Damage-Increasing Enchantments

| Enchantment | Max Level | Effect |
|-------------|-----------|--------|
| **Sharpness** | VII | +5-50% melee damage per level |
| **Critical** | VII | +10-100% crit damage per level |
| **Bane of Arthropods** | VI | +5-50% vs Arthropods per level |
| **Smite** | VII | +5-50% vs Undead/Skeletal/Withers per level |
| **Ender Slayer** | VII | +5-50% vs Ender mobs per level |
| **Cubism** | VI | +5-40% vs Cubic mobs per level |
| **Giant Killer** | VII | +0.1-1.2% per target's extra % health per level (20-60% cap) |
| **Titan Killer** | VII | +2-14% per 100 defense target has (6-80% cap) |
| **Execute** | VI | +0.2-1.25% per missing % health per level (damage multiplier) |
| **Prosecute** | VI | +0.1-1% per target's % health per level (health cap) |
| **First Strike** | V | +25-125% to first melee hit per level |
| **Triple-Strike** | V | +10-50% for first 3 hits per level |
| **Cleave** | VI | +5-30% AoE damage (3-6 block range) |
| **Thunderbolt** | VI | +4-25% Strength as lightning damage every 3 hits |
| **Thunderlord** | VII | +8-60% Strength as lightning damage every 3 hits |
| **Venomous** | VI | +0.3-1.8% stacking damage + slow |
| **Lethality** | VI | -1.2-9% armor per hit (stacks 4x) |
| **Fire Aspect** | III | +50-100% weapon damage per second as fire |
| **Drain** | V | Heal (0.1% + 0.1% per level) per 100 Crit Damage (up to 1000) |
| **Life Steal** | V | +0.5% per level of max health per hit |
| **Vampirism** | VI | +1-6% missing health per kill |
| **Mana Steal** | III | Regain (0.2-0.8%) mana on hit |

### Crit-Based Enchantments
- **Overload**: +10% Crit Chance and +10% Crit Damage, Mega Crits above 100% Crit Chance
- **Vicious**: +1 Ferocity per level (only I-V available, III-V from Dark Auction)

### Utility Damage Enchantments
- **Knockback**: +3-6 blocks knockback per level
- **Chance**: Random damage boost (requires testing in current version)

---

## 7. REFORGES & STAT MODIFIERS

### Reforge Types & Effects
Reforges modify item stats by applying percentage modifiers:

**Common Combat Reforges:**
- **Sharp**: +Strength (common on weapons)
- **Heroic**: +Health
- **Glowing**: +Ability Damage
- **Renowned**: +1% all stats (stacks on armor)
- **Demonic**: +Ability Damage (high tier)
- **Celestial**: +Intelligence
- **Auspicious**: +Speed

### Stat Multiplier from Reforges
- **Renowned**: +1% per piece (up to +5% with full set)
- Each reforge applies differently based on rarity

### Reforge Costs
- Determined by item rarity
- Can be changed at Reforger NPC
- Some exclusive reforges from Slayer/Dungeon items

---

## 8. META WEAPONS & DAMAGE SCALING

### Top Damage Weapons (2024-2025)
1. **Aspect of the End** - Best single-target damage
2. **Hyperion** - Mage weapon with ability scaling
3. **Sword of the Stars 3000** - Extreme Sharpness stacking
4. **Emerald Blade** - High base damage
5. **Valkyrie** - Consistent damage output
6. **Pigman Sword** - Slayer weapon
7. **Ascension Rope** - Melee + Ability hybrid

### Weapon Damage Stat Ranges
- **Epic Base Weapons**: 100-300 damage
- **Legendary Weapons**: 300-800 damage
- **Mythic Weapons**: 400-1500+ damage
- **Crafted/Upgraded**: Can exceed 2000+ damage

### Weapon Ability Scaling
- **Hyperion**: +1 Ability Damage per Intelligence
- **Spirit Sceptre**: Mana-based ability damage
- **Adaptive Blade**: Stat-based scaling

---

## 9. ARMOR SETS & STAR LEVELS

### Meta Armor Sets for Damage
1. **Warden Armor** - Highest physical defense, +Speed scaling (S-tier)
2. **Necron's Armor** - Intelligence-based damage
3. **Diver's Armor** - Underwater specific
4. **Shadow Assassin** - Dungeon armor with damage scaling
5. **Superb Armor** - Strength scaling
6. **Young Dragon** - Critical damage bonus (20% set bonus)
7. **Superior Dragon** - +5% stat multiplier set bonus
8. **Old Dragon** - +200 Health, +40 Defense set bonus

### Star Levels & Stat Scaling
- **⭐ Single Star**: +5% stats per star level
- **⭐⭐ Dual Star**: +10% stats
- **⭐⭐⭐ Triple Star**: +15% stats
- **⭐⭐⭐⭐ Quad Star**: +20% stats
- **⭐⭐⭐⭐⭐ Master Star**: +25-50% stats depending on type
  - **First Master Star**: +25%
  - **Fifth Master Star**: +50% (highest tier)

### Armor Ability Bonuses
Some armors grant special bonuses:
- **Warden**: +1 Damage per Speed stat
- **Hyperion Set Bonus**: +Crit Damage scaling
- **Mastiff Armor**: +50 × Crit Damage as Health
- **Angler Armor**: +10 × Fishing Level as Health
- **Lapis Armor**: +60 Health set bonus
- **Fairy Armor**: +Fairy Souls collected as Health
- **Speedster Armor**: +20 Speed set bonus

---

## 10. BAZAAR & API INFORMATION

### Hypixel SkyBlock Bazaar API
**Base API Endpoint**: `https://api.hypixel.net/skyblock/bazaar`

**Key Data Available**:
- Item IDs and names
- Buy prices (user listings)
- Sell prices (user listings)
- Price history
- Trading volume
- Order depth

**Important Notes**:
- Requires Hypixel API key (obtained via /api command in-game)
- Rate limited: 120 requests/minute
- Real-time price data
- Used for flipping and price checking

### Item ID Format
Items use internal names like:
- `DIAMOND_SWORD` (basic items)
- `SUPERIOR_DRAGON_CHEST_PLATE` (armor)
- `HYPERION` (special weapons)
- Essences: `ESSENCE_WITHER`, `ESSENCE_DRAGON`, etc.

### Price Data Structure
```json
{
  "itemId": "DIAMOND_SWORD",
  "buy_summary": [
    { "amount": 100, "pricePerUnit": 1000 }
  ],
  "sell_summary": [
    { "amount": 50, "pricePerUnit": 900 }
  ]
}
```

---

## 11. ADVANCED MECHANICS

### Damage Calculation Order
1. **Base weapon damage**
2. **Apply Strength multiplier**
3. **Apply Crit hit (if triggered)**
4. **Apply Enchantments** (additive)
5. **Apply Defense reduction** (on target)
6. **Apply Absorption** (if applicable)

### Ferocity System
- **Ferocity (⫽)**: Guarantees critical hits
- 1 Ferocity = +1% guaranteed crit chance
- Stacks additively with Crit Chance
- Caps at 100% guaranteed crit

### Ability Damage vs Melee Damage
- **Melee**: Uses Strength primarily
- **Ability**: Uses Intelligence primarily
- Some weapons scale with both
- Enchantments can affect both separately

### Pet Stat Scaling
- **Pet Stats**: Scale with level and rarity
- **Active Pet Bonus**: Applied to player stats
- **Combat Pet Examples**:
  - Dragon Pet: +Strength
  - Wolf Pet: +Combat XP
  - Tarantula Pet: +Spider slaying XP
  - Enderman Pet: +Enderman slaying XP

---

## 12. DUNGEON-SPECIFIC MECHANICS

### Dungeon Class Scaling
Each class has specific stat bonuses:
- **Archer**: Strength + Speed + Attack Speed
- **Berserker**: Pure Strength scaling
- **Mage**: Intelligence + Ability Damage
- **Tank**: Defense + Health scaling

### Catacombs Level Bonuses
- Every Catacombs level increases stats
- Applies to all dungeon runs
- Can reach up to Level 50 (currently)

### Dungeon Blessings
- **Blessing of Power**: +Damage (various tiers)
- Stack with other buffs
- Apply only during dungeon runs

---

## Summary

**Key Formulas to Implement:**
1. `Final Damage = Base × (1 + Strength/100) × CritMultiplier`
2. `Damage After Defense = Damage × (1 - Defense/(Defense+100))`
3. `Effective HP = HP × (Defense+100)/100`
4. `DPS = DamagePerHit × (AttackSpeed+1) / 20`
5. `CritDamage = Base × (1-CC) + Base × CD × CC`

**Critical Resources:**
- Hypixel SkyBlock Wiki (primary source)
- Community calculators (SkyCrypt, Skylea Stat Viewer)
- Official SkyBlock API for real-time data
- Dungeon progression guides for floor scaling

**Notes for Calculator:**
- All formulas use percentage-based scaling (1 Strength = 1%)
- Defense caps out effectively around 700+ (90%+ reduction)
- Crit Chance hard caps at 100% (above that = guaranteed crits)
- Dungeon scaling applies multipliers to base stats
- Master Mode significantly increases difficulty (3-5x harder)
