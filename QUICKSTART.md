# Quick Start Guide

## 3 Simple Steps

### Step 1: Download the Data (5 minutes)

Open your terminal and run:

```bash
node download-cards.js
```

You'll see progress like this:
```
📥 Fetching all sets...
✅ Found 234 English sets
📦 Downloading set 1/234: Base Set 1st Edition
📦 Downloading set 2/234: Base Set Unlimited
... (many more sets)
✅ Downloaded 89,432 cards from 234 sets
💾 Saved to pokemon-data/cards.json
✨ Download complete!
```

**Note**: This takes 2-5 minutes. Don't close the terminal!

### Step 2: Start the Web Server

In the same terminal (or a new one), run one of these:

**Using Python** (built-in on Mac/Linux):
```bash
python -m http.server 8000
```

**Using npm:**
```bash
npx http-server -p 8000
```

You should see:
```
Starting up http-server, serving .
Available on: http://localhost:8000
```

### Step 3: Open the App

1. Open your web browser
2. Go to: `http://localhost:8000`
3. You should see the Pokémon Card Browser load!

## Using the App

- **Search**: Type a card name in the search box
- **Filter by Set**: Select a set from the dropdown
- **Filter by Type**: Select a type (Fire, Water, Lightning, etc)
- **Click a Card**: See more details in a popup

## Install as PWA (Optional)

**On Mobile:**
1. Tap the share/menu button (⋮ or ↗️)
2. Select "Add to Home Screen" or "Install"
3. Tap "Add"

**On Desktop (Chrome):**
1. Click the app icon in the address bar
2. Click "Install"

Now you can use it without opening a browser!

## Offline Mode

Once the app is loaded and cached:
- You can close the web server
- The app will still work offline
- All data is cached locally

## Troubleshooting

**"cards.json not found"**
- Make sure you ran `node download-cards.js` first

**Port 8000 already in use?**
```bash
python -m http.server 8001  # use port 8001 instead
```

**Want to update the data?**
```bash
rm pokemon-data/cards.json
node download-cards.js
```

## Next Steps

- Push to GitHub:
  ```bash
  git init
  git add .
  git commit -m "Add Pokémon Card Browser"
  git push origin main
  ```

- Deploy to GitHub Pages (see README.md for details)
- Customize the UI (edit `index.html`)
- Add more features!

---

**That's it!** You now have a working offline Pokémon card browser. 🃏
