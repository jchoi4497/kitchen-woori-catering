# Kitchen Woori Catering Form

Professional, multi-file catering inquiry form with flashcard-style navigation.

## 📁 Project Structure

```
kitchen-woori-catering/
├── index.html              # NEW: Main HTML file with flashcard steps
├── css/
│   └── styles.css         # NEW: All styling (separated from HTML)
├── js/
│   ├── menu-data.js       # NEW: Menu items and customization options
│   └── app.js             # NEW: Application logic and flashcard navigation
├── assets/
│   └── images/            # NEW: Folder for menu photos (add your images here)
├── catering-form.html     # Original monolithic file (kept for reference)
├── square-embed-code.html # Embeddable version for Square Website
└── README.md              # This file
```

## 🚀 New Features

### Flashcard Navigation
- **4-Step Process**: Users navigate through sections one at a time (less scrolling!)
- **Progress Bar**: Visual indicator showing current step (Step X of 4)
- **Validation**: Each step validates before allowing progression
- **Smooth Transitions**: CSS animations for step changes

### Form Steps
1. **Event Logistics**: Contact info, date, guest count, location
2. **Service & Dietary**: Catering style, service options, dietary requirements
3. **Menu Selection**: Browse and select menu items with filtering and search
4. **Additional Info**: Special requests and final submission

### Professional Code Organization
- **Separated Concerns**: HTML, CSS, and JavaScript in separate files
- **Modular JavaScript**: Clear functions for navigation, validation, and data handling
- **Easy Maintenance**: Find and update code quickly (no more 2000+ line files!)
- **GitHub-Friendly**: Other developers can easily read and contribute

## 🧑‍💻 Local Development

### Start Local Server

**Using Node.js (recommended):**
```bash
npx http-server -p 8000
```

**Using Python:**
```bash
python3 -m http.server 8000
```

Then open: **http://localhost:8000**

### Testing Changes
1. Make changes to any file (HTML, CSS, or JS)
2. Save the file
3. Refresh your browser to see updates

## 📝 Common Updates

### Update Menu Items
Edit `js/menu-data.js` - add/remove/modify menu items in the `cateringMenuItems` array.

### Update Styles/Colors
Edit `css/styles.css` - all styling is centralized here.

### Update Banner Message
Edit `js/app.js` - find the `BANNER_MESSAGE` constant (around line 630).

### Add Menu Photos
1. Add images to `assets/images/` folder (e.g., `bulgogi.jpg`)
2. Reference them in menu data or HTML as needed

## Usage

### For Square Website
Copy the entire contents of `square-embed-code.html` and paste into a Code Block in Square Website Builder.

### For iframe embedding
Use GitHub Pages URL:
```html
<iframe src="https://[your-username].github.io/kitchen-woori-catering/index.html" width="100%" height="900px" frameborder="0"></iframe>
```

## GitHub Pages
This repository is hosted via GitHub Pages to allow iframe embedding from different computers and platforms.

## 🔄 Git Workflow

```bash
# See what changed
git status

# Add files
git add index.html css/ js/ assets/

# Commit
git commit -m "Update: Add flashcard navigation to form"

# Push to GitHub
git push origin main
```

## 📦 File Comparison
- **Original**: ~2,200 lines in one file ❌
- **Refactored**:
  - `index.html`: ~350 lines ✅
  - `css/styles.css`: ~700 lines ✅
  - `js/menu-data.js`: ~450 lines ✅
  - `js/app.js`: ~650 lines ✅

**Result**: Much easier to maintain, debug, and collaborate on!

## 🎨 Customization

### Change Colors
Edit `css/styles.css` - look for color codes like:
- `#ffe08a` (yellow/gold header)
- `#a67c00` (brown/gold buttons)
- `#FFFBEA` (background cream)

### Adjust Steps
To add/remove steps:
1. Update `totalSteps` in `js/app.js`
2. Add/remove `<div class="form-step">` sections in `index.html`
3. Update progress bar logic if needed

## 🐛 Troubleshooting

**Forms not submitting?**
- Check browser console for errors (F12 → Console tab)
- Verify Google Sheets URL in `js/app.js` (line ~600)

**Menu not showing?**
- Check that `js/menu-data.js` is loaded correctly
- Verify browser console for JavaScript errors

**Server won't start?**
- Make sure port 8000 is not already in use
- Try a different port: `npx http-server -p 3000`

**Changes not appearing?**
- Hard refresh your browser: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)
- Clear browser cache
