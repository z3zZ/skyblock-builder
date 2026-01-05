import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Enable CORS for the frontend
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3001',
  credentials: true,
}));

app.use(express.json());

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'OK' });
});

// Get all SkyBlock profiles for a player
app.get('/api/player/:username', async (req, res) => {
  try {
    const { username } = req.params;
    
    if (!username || username.trim().length === 0) {
      return res.status(400).json({ error: 'Username is required' });
    }

    const apiKey = process.env.HYPIXEL_API_KEY || '26b7b45b-02a4-41e9-887e-fc10476599d9';

    // Step 1: Get UUID from username (Mojang API)
    const uuidResponse = await fetch(`https://api.mojang.com/users/profiles/minecraft/${username}`);
    
    if (!uuidResponse.ok) {
      return res.status(404).json({ error: `Player "${username}" not found` });
    }

    const { id: uuid } = await uuidResponse.json();

    // Step 2: Fetch player data from Hypixel API
    const hypixelResponse = await fetch(
      `https://api.hypixel.net/v2/player?uuid=${uuid}&key=${apiKey}`
    );

    if (!hypixelResponse.ok) {
      if (hypixelResponse.status === 404) {
        return res.status(404).json({ error: `Player "${username}" not found` });
      }
      return res.status(hypixelResponse.status).json({ error: 'Failed to fetch player data from Hypixel' });
    }

    const playerData = await hypixelResponse.json();
    
    if (!playerData.success) {
      return res.status(400).json({ error: playerData.cause || 'Failed to fetch player data' });
    }

    // Step 3: Get SkyBlock profile UUIDs
    const skyblockProfiles = playerData.player?.stats?.SkyBlock?.profiles || {};
    
    if (Object.keys(skyblockProfiles).length === 0) {
      return res.status(404).json({ error: 'No SkyBlock profiles found' });
    }

    // Step 4: Fetch full profile data for each profile
    const profilesData = {};
    for (const [profileId, profileInfo] of Object.entries(skyblockProfiles)) {
      try {
        const profileResponse = await fetch(
          `https://api.hypixel.net/v2/skyblock/profile?profile=${profileId}&key=${apiKey}`
        );
        
        if (profileResponse.ok) {
          const fullProfile = await profileResponse.json();
          if (fullProfile.success && fullProfile.profile) {
            profilesData[profileId] = {
              ...profileInfo,
              data: fullProfile.profile
            };
          }
        }
      } catch (error) {
        console.error(`Error fetching profile ${profileId}:`, error);
      }
    }

    // Return comprehensive player data
    res.json({
      uuid,
      username,
      playerData: playerData.player,
      profiles: profilesData
    });
  } catch (error) {
    console.error('Error fetching from Hypixel API:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get bazaar prices
app.get('/api/bazaar', async (req, res) => {
  try {
    const response = await fetch('https://api.hypixel.net/v2/skyblock/bazaar');
    
    if (!response.ok) {
      return res.status(response.status).json({ error: 'Failed to fetch bazaar data' });
    }

    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error('Error fetching bazaar data:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.listen(PORT, () => {
  console.log(`✓ Server running at http://localhost:${PORT}`);
  console.log(`✓ CORS enabled for frontend at ${process.env.FRONTEND_URL || 'http://localhost:3001'}`);
});
