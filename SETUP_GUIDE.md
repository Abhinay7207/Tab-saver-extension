# Tab Saver Chrome Extension - Complete Setup Guide

## 📦 What You Have

A fully functional Chrome extension that lets you organize browser tabs by study topics with:
- ✅ Extension popup interface
- ✅ Web-based dashboard
- ✅ Local data storage
- ✅ Beautiful UI with dark mode support

## 🚀 Installation Steps

### Step 1: Prepare Your Extension Folder

You should have these files in your folder:
```
📁 Your Folder
├── manifest.json         ⚙️ Extension config
├── popup.html           🎨 Popup interface
├── popup.js             ⚡ Popup logic
├── background.js        🔧 Storage & tab management
├── dashboard.html       📊 Web dashboard
├── utils.js             🛠️ Utility functions
├── README.md            📖 Documentation
├── QUICK_START.md       🏃 Quick guide
└── back.jsx             (your existing file)
```

### Step 2: Load in Chrome

1. Open Chrome browser
2. Type `chrome://extensions/` in address bar (press Enter)
3. Look for **Developer mode** toggle in top-right corner
4. **Turn it ON** (it will turn blue)
5. Click **"Load unpacked"** button
6. Navigate to your extension folder and select it
7. ✅ Extension will appear in your list!

### Step 3: Pin the Extension (Optional)

1. Find the extension icon in your toolbar
2. Click the **pin icon** next to it
3. Now it stays visible in your toolbar always

## 💡 How to Use

### Saving Tabs

```
1. Open any webpage
2. Click Tab Saver extension icon
3. Type topic name (e.g., "React Course")
4. Click "Save Tab" or press Enter
5. ✅ Done!
```

### Opening Saved Tabs

```
1. Click the extension icon
2. Click on a topic to expand it
3. See all your saved tabs
4. Click any tab to open it individually
5. OR click "Open All Tabs" to open everything at once
```

### Viewing on Web Dashboard

```
1. Open dashboard.html in your browser
2. See all topics in a grid layout
3. Click tabs to open them
4. Use "Open All" button for quick restore
5. Delete tabs or entire topics
```

## 📋 File Descriptions

### manifest.json
- Defines extension permissions and metadata
- Tells Chrome what the extension can do
- Configuration for popup, background, and permissions

### popup.html & popup.js
- The interface you see when clicking the extension
- Allows you to:
  - Enter topic names
  - Save current tab
  - View and expand topics
  - Open all tabs from a topic
  - Delete tabs and topics

### background.js
- Runs in the background (service worker)
- Handles:
  - Storing tabs in Chrome storage
  - Managing topics
  - Responding to popup requests
  - Opening multiple tabs

### dashboard.html
- Web-based view of all saved tabs
- Can be opened separately from the extension
- Shows topics in a grid/card layout
- Syncs with extension every 2 seconds

### utils.js
- Optional utility functions
- Includes:
  - Export/Import functionality
  - Statistics
  - Topic merging and renaming
  - Data management helpers

## 🎯 Key Features Explained

### Topic Organization
- Create unlimited topics
- Each topic holds multiple tabs
- No duplicates (same URL not saved twice to same topic)

### One-Click Restore
- Click "Open All Tabs" to restore entire topic
- Saves time - no need to manually open each tab

### Web Dashboard
- Access your tabs from any browser tab
- Refresh auto-syncs with extension
- Mobile-friendly responsive design

### Local Storage
- All data stays on your computer
- No cloud sync needed
- Your privacy is protected
- Data persists across browser sessions

## ⚙️ Customization

### Changing Extension Name
Edit `manifest.json`:
```json
"name": "Your Custom Name Here"
```

### Changing Colors
Edit `popup.html` or `dashboard.html`:
Look for color codes like `#667eea` and `#764ba2`

### Adding More Features
Modify `popup.js` or `background.js` to add:
- Keyboard shortcuts
- Categories/folders
- Search functionality
- Tags

## 🐛 Troubleshooting

**Problem: Extension not appearing**
- Refresh Chrome (Ctrl+R)
- Restart browser completely
- Go to extensions page and reload extension

**Problem: Can't save tabs**
- Make sure website is not a special page (chrome://, etc.)
- Check that you entered a topic name
- Try a different website

**Problem: Dashboard not loading**
- Open dashboard.html directly (double-click file)
- Make sure JavaScript is enabled
- Try a different browser

**Problem: Tabs disappeared**
- Check if you deleted them
- Clear browser cache might affect it
- Reinstall extension to reset

## 📱 Browser Compatibility

| Browser | Support |
|---------|---------|
| Chrome | ✅ Full support |
| Edge | ✅ Works with Chromium |
| Brave | ✅ Works with Chromium |
| Opera | ✅ Works with Chromium |
| Firefox | ❌ Requires adaptation |

## 🔐 Privacy & Security

✅ **No data is sent anywhere**
- All tabs saved locally on your computer
- No server communication
- No tracking or analytics
- Your privacy is safe!

## 📚 Advanced Usage

### Export Your Data
Open browser console (F12) and run:
```javascript
TabSaverUtils.exportData()
```
Creates a JSON backup file automatically

### Import Data
```javascript
const file = /* select JSON file */;
TabSaverUtils.importData(file);
```

### Get Statistics
```javascript
TabSaverUtils.getStats()
```

### Rename Topic
```javascript
TabSaverUtils.renameTopic('Old Name', 'New Name')
```

### Merge Topics
```javascript
TabSaverUtils.mergeTopic('Source', 'Destination')
```

## 🎨 UI Preview

### Extension Popup
```
┌─────────────────────────┐
│  📚 Tab Saver           │
│  Organize tabs by topic │
├─────────────────────────┤
│ [Enter topic...] [Save] │
├─────────────────────────┤
│ React Course        (3) │
│  ▼ Open All Tabs        │
│  ▶ Delete Topic         │
│                         │
│ Python Basics       (2) │
│  ▶ View tabs...         │
└─────────────────────────┘
```

### Web Dashboard
```
┌──────────────────────────────────────┐
│       📚 Tab Saver Dashboard         │
│   View & manage saved tabs           │
├──────────────────────────────────────┤
│                                      │
│  ┌─────────┐  ┌─────────┐  ┌─────┐ │
│  │ React   │  │ Python  │  │ Web │ │
│  │ Course  │  │ Basics  │  │ Dev │ │
│  │   (3)   │  │   (2)   │  │ (5) │ │
│  └─────────┘  └─────────┘  └─────┘ │
│                                      │
└──────────────────────────────────────┘
```

## 🚀 Next Steps

1. **Install the extension** following Step 1-3 above
2. **Save your first tab** using the popup
3. **Open the dashboard** to see your collection
4. **Add more topics** as you study different subjects
5. **Organize your learning** efficiently!

## 📖 Documentation Files

- `README.md` - Full documentation
- `QUICK_START.md` - Quick reference guide
- This file - Complete setup guide
- Check comments in `.js` files for code details

## 💬 Tips for Success

1. **Use descriptive topic names**
   - ✅ "React Hooks - Complete Guide"
   - ❌ "stuff"

2. **Regular cleanup**
   - Delete completed topics
   - Keep list organized

3. **Bookmark the dashboard**
   - Save dashboard.html bookmark for quick access

4. **Share topics with others**
   - Export as JSON and share files
   - Others can import them

## 🎓 Perfect For

- 👨‍🎓 Students organizing course materials
- 👨‍💻 Developers collecting tutorials
- 📚 Researchers saving sources
- 🎯 Anyone organizing tabs by project

---

## ✅ Installation Checklist

- [ ] Downloaded all files
- [ ] Files in correct folder
- [ ] Opened chrome://extensions/
- [ ] Enabled Developer mode
- [ ] Clicked "Load unpacked"
- [ ] Selected your folder
- [ ] Extension appears in toolbar
- [ ] Saved first test tab
- [ ] Bookmarked dashboard.html

**All done? Start organizing your tabs! 🎉**

---

**Questions?** Check README.md or QUICK_START.md for more help!
