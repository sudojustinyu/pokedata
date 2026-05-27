# 🃏 Pokémon Card Browser PWA

An offline-first Progressive Web App for browsing your complete Pokémon TCG card collection. Download all English card sets from pokedata.io and browse them locally with full search and filtering capabilities.

## Features

✨ **Offline First** - Browse cards without internet once cached  
🔍 **Advanced Search** - Find cards by name, number, or ID  
🏷️ **Smart Filtering** - Filter by set, type, and more  
📱 **Fully Responsive** - Works on desktop, tablet, and mobile  
⚡ **Fast & Lightweight** - Instant searching and filtering  
📦 **Installable** - Install as an app on your home screen (mobile)  
🎨 **Beautiful UI** - Modern, polished interface  

## Quick Start

### 1. Download Card Data

```bash
node download-cards.js
```

This will:
- Fetch all English Pokémon sets from pokedata.io
- Download all card data (~90,000+ cards)
- Save to `pokemon-data/cards.json`
- Takes ~2-5 minutes depending on connection

### 2. Serve the App

Option A: Using Python (built-in):
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

Option B: Using npm:
```bash
npm run serve
# or
npx http-server -p 8000
```

Option C: Using Node.js:
```bash
npx http-server
```

### 3. Open in Browser

Visit `http://localhost:8000` in your browser

## Installation as PWA

### On Mobile:
1. Open the app in your browser
2. Tap the share/menu button
3. Select "Add to Home Screen" (iOS) or "Install app" (Android)

### On Desktop (Chrome):
1. Click the install icon in the address bar
2. Click "Install"

## Project Structure

```
.
├── download-cards.js       # Script to download card data
├── index.html              # Main app (HTML + CSS + JS)
├── sw.js                   # Service Worker (offline support)
├── manifest.json           # PWA configuration
├── cards.json              # Generated card database (after download)
└── pokemon-data/           # Data directory
    ├── cards.json          # All card data
    └── sets.json           # Set metadata
```

## API Endpoint Reference

The downloader uses the following endpoints:
- `https://www.pokedata.io/api/sets` - Get all sets
- `https://www.pokedata.io/api/cards?setId={id}` - Get cards for a set

## Card Data Schema

Each card object contains:
```json
{
  "id": "sv04-1",
  "name": "Pikachu",
  "cardNumber": "1",
  "setId": "sv04",
  "setName": "Scarlet & Violet Base",
  "setCode": "SV",
  "type": "Lightning",
  "hp": "40",
  "rarity": "C",
  "artist": "Ken Sugimori",
  "energy": []
}
```

## Troubleshooting

### Cards not loading
- Make sure `cards.json` is in the same directory as `index.html`
- Run `node download-cards.js` again to regenerate the file

### Download takes too long
- This is normal - it's downloading 90,000+ cards
- Network speed varies, can take 2-10 minutes
- Don't close the terminal until it completes

### Service Worker not working
- Service workers require HTTPS or localhost
- Clear browser cache if experiencing issues
- Check DevTools > Application > Service Workers

### Offline mode not working
- Make sure the app has cached (load it once while online)
- Check DevTools > Application > Cache Storage
- Clear old caches if issues persist

## Browser Support

- Chrome 51+
- Firefox 44+
- Safari 11+
- Edge 17+
- Android Browser 51+

PWA features require HTTPS or localhost (except offline browsing works anywhere).

## Privacy & License

This tool is for **personal use only**. The card data is sourced from pokedata.io.

- ⚠️ Do not redistribute the card data
- ⚠️ Do not host publicly on the web
- ✅ Use for personal collection tracking
- ✅ Use offline as a reference tool

Pokémon is a trademark of Nintendo/The Pokémon Company. This is a fan project.

## Development

### To modify the UI:
Edit `index.html` - All CSS and JavaScript is embedded

### To change download behavior:
Edit `download-cards.js` - JavaScript Node.js script

### To customize service worker:
Edit `sw.js` - Controls caching behavior

## Performance Tips

- **First load**: May take 5-10 seconds to index 90,000 cards
- **Search**: Instant after initial load
- **Filtering**: Real-time, no lag
- **Install as app**: Faster load times on repeat visits

## Building for Production

To deploy to GitHub Pages or similar:

1. Run the download script locally
2. Commit all files including `cards.json`
3. Make sure `.htaccess` or server config serves correct MIME types:
   ```
   .json → application/json
   .js → application/javascript
   .mjs → application/javascript
   ```
4. Deploy to your hosting

## Support

For issues with:
- **Card data accuracy** - Contact pokedata.io
- **App functionality** - Check the troubleshooting section
- **PWA installation** - See your browser's help docs

## Future Enhancements

- [ ] Japanese & Chinese set support
- [ ] Wishlist/favorites feature
- [ ] Advanced filtering (HP range, rarity, etc)
- [ ] Card image caching
- [ ] Dark mode
- [ ] Export collection as CSV

---

**Made with ❤️ for Pokémon TCG collectors**

Last updated: 2026
