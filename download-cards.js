#!/usr/bin/env node

/**
 * PokeData Card Downloader
 * Downloads all English Pokémon card sets and card data from pokedata.io
 * Saves as JSON for offline PWA
 */

const https = require('https');
const fs = require('fs');
const path = require('path');

const SETS_API = 'https://www.pokedata.io/api/sets';
const CARDS_API = 'https://www.pokedata.io/api/cards';
const OUTPUT_DIR = './pokemon-data';

// Helper to make HTTPS requests
function httpsGet(url) {
  return new Promise((resolve, reject) => {
    https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0' } }, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          resolve(JSON.parse(data));
        } catch (e) {
          reject(e);
        }
      });
    }).on('error', reject);
  });
}

async function downloadData() {
  try {
    // Create output directory
    if (!fs.existsSync(OUTPUT_DIR)) {
      fs.mkdirSync(OUTPUT_DIR, { recursive: true });
    }

    console.log('📥 Fetching all sets...');
    const allSets = await httpsGet(SETS_API);

    // Filter for English sets only
    const englishSets = allSets.filter(set => set.region === 'ENGLISH' || set.region === 'en');
    console.log(`✅ Found ${englishSets.length} English sets`);

    // Get all cards for each set
    const allCards = [];

    for (let i = 0; i < englishSets.length; i++) {
      const set = englishSets[i];
      process.stdout.write(`\r 📦 Downloading set ${i + 1}/${englishSets.length}: ${set.name}`);

      try {
        const cards = await httpsGet(`${CARDS_API}?setId=${set.id}`);

        // Add set info to each card
        const cardsWithSet = cards.map(card => ({
          ...card,
          setId: set.id,
          setName: set.name,
          setCode: set.code
        }));

        allCards.push(...cardsWithSet);
      } catch (err) {
        console.error(`\n⚠️  Error downloading set ${set.name}:`, err.message);
      }
    }

    console.log(`\n\n✅ Downloaded ${allCards.length} cards from ${englishSets.length} sets`);

    // Save combined data
    const dataFile = path.join(OUTPUT_DIR, 'cards.json');
    fs.writeFileSync(dataFile, JSON.stringify({
      sets: englishSets,
      cards: allCards,
      downloaded: new Date().toISOString(),
      totalCards: allCards.length,
      totalSets: englishSets.length
    }, null, 2));

    console.log(`💾 Saved to ${dataFile}`);

    // Also save sets separately for reference
    const setsFile = path.join(OUTPUT_DIR, 'sets.json');
    fs.writeFileSync(setsFile, JSON.stringify(englishSets, null, 2));
    console.log(`💾 Saved to ${setsFile}`);

    console.log('\n✨ Download complete! Your data is ready for the PWA.');

  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

downloadData();
