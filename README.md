# Tab Saver - Chrome Extension

A powerful Chrome extension to save and organize your browser tabs by study topics with a beautiful dashboard interface.

## Features

✨ **Organize by Topics** - Save tabs under custom topics (e.g., "React Course", "Python Basics")
📚 **One-Click Restore** - Open all tabs from a topic at once
🎨 **Beautiful UI** - Modern popup interface and web dashboard
💾 **Persistent Storage** - All your saved tabs are stored locally
🌐 **Web Dashboard** - View and manage tabs from a website interface
📱 **Responsive Design** - Works on desktop and mobile browsers

## Installation

### Step 1: Load the Extension
1. Open Chrome and go to `chrome://extensions/`
2. Enable "Developer mode" (toggle in top-right corner)
3. Click "Load unpacked"
4. Select the folder containing this extension files

### Step 2: File Structure
Make sure you have these files in your extension folder:
```
📁 extension-folder/
├── manifest.json
├── popup.html
├── popup.js
├── background.js
├── dashboard.html
└── README.md
```

## Usage

### Saving Tabs

1. **Click the extension icon** in your Chrome toolbar
2. **Enter a topic name** (e.g., "React Course", "Videos to Watch")
3. **Click "Save Tab"** or press Enter
4. The current tab will be saved under that topic

### Viewing Saved Tabs

1. Open the extension popup
2. Click on a topic to expand it
3. See all tabs saved under that topic
4. Click any tab title to open it
5. Click "Open All Tabs" to restore all tabs from a topic

### Web Dashboard

1. Open `dashboard.html` in your browser (or save it as a bookmark)
2. View all your topics and tabs in a nice grid layout
3. Click any tab to open it
4. Use "Open All" to restore an entire topic
5. Delete individual tabs or entire topics

### Managing Topics

- **Delete a tab**: Click the ✕ button next to a tab
- **Delete a topic**: Click the "Delete Topic" button (requires confirmation)
- **Open all tabs**: Click "Open All Tabs" button

## How It Works

The extension uses Chrome's local storage to keep your data:

- **manifest.json** - Extension configuration and permissions
- **popup.html/js** - The extension popup interface
- **background.js** - Handles storage and tab management
- **dashboard.html** - Web-based viewer/manager

All data is stored locally in your browser using `chrome.storage.local`.

## Keyboard Shortcuts

- **Enter** - Save current tab when focus is on the topic input

## Data Storage

- All tabs are saved in Chrome's local storage
- Data persists across browser sessions
- No data is sent to external servers
- Your privacy is protected!

## Tips

1. Use meaningful topic names for better organization
2. Regularly clean up old topics you no longer need
3. Use the web dashboard for a better overview of all topics
4. You can save the same URL under multiple topics

## Troubleshooting

**Tabs not saving?**
- Make sure the extension has the required permissions
- Check if you're on a special page (chrome://, chrome-extension://)

**Can't see the dashboard?**
- Open dashboard.html directly from the file system
- Make sure JavaScript is enabled in your browser

## Future Enhancements

- ☑️ Backup and restore functionality
- ☑️ Sync across devices
- ☑️ Search and filter tabs
- ☑️ Keyboard shortcuts
- ☑️ Export to file
- ☑️ Dark mode

## License

MIT License - Feel free to modify and share!

---

Made with ❤️ for students and researchers
