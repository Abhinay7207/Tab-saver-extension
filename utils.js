// Optional: Export and Import utilities for Tab Saver
// Add this code to popup.js or use it separately

window.TabSaverUtils = {
    /**
     * Export all saved tabs as JSON
     */
    exportData: function() {
        chrome.storage.local.get('topics', (result) => {
            const topics = result.topics || {};
            const dataStr = JSON.stringify(topics, null, 2);
            const dataBlob = new Blob([dataStr], { type: 'application/json' });
            const url = URL.createObjectURL(dataBlob);
            const link = document.createElement('a');
            link.href = url;
            link.download = `tab-saver-backup-${new Date().toISOString().slice(0, 10)}.json`;
            link.click();
            URL.revokeObjectURL(url);
        });
    },

    /**
     * Import tabs from JSON file
     */
    importData: function(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = (e) => {
                try {
                    const importedData = JSON.parse(e.target.result);
                    chrome.storage.local.get('topics', (result) => {
                        const currentTopics = result.topics || {};
                        const mergedTopics = { ...currentTopics, ...importedData };
                        chrome.storage.local.set({ topics: mergedTopics }, () => {
                            resolve('Data imported successfully');
                        });
                    });
                } catch (error) {
                    reject('Invalid JSON file');
                }
            };
            reader.onerror = () => reject('Error reading file');
            reader.readAsText(file);
        });
    },

    /**
     * Clear all data (with confirmation)
     */
    clearAllData: function() {
        if (confirm('Are you sure you want to delete ALL saved tabs? This cannot be undone!')) {
            chrome.storage.local.remove('topics', () => {
                console.log('All data cleared');
                location.reload();
            });
        }
    },

    /**
     * Get statistics
     */
    getStats: function() {
        chrome.storage.local.get('topics', (result) => {
            const topics = result.topics || {};
            const totalTopics = Object.keys(topics).length;
            const totalTabs = Object.values(topics).reduce((sum, tabs) => sum + tabs.length, 0);
            return {
                topics: totalTopics,
                tabs: totalTabs,
                average: totalTabs / totalTopics || 0
            };
        });
    },

    /**
     * Merge tabs from another topic
     */
    mergeTopic: function(sourceTopic, destinationTopic) {
        chrome.storage.local.get('topics', (result) => {
            const topics = result.topics || {};
            if (topics[sourceTopic] && topics[destinationTopic]) {
                const sourceTabs = topics[sourceTopic];
                const destTabs = topics[destinationTopic];
                
                sourceTabs.forEach(tab => {
                    if (!destTabs.find(t => t.url === tab.url)) {
                        destTabs.push(tab);
                    }
                });
                
                delete topics[sourceTopic];
                chrome.storage.local.set({ topics });
            }
        });
    },

    /**
     * Rename a topic
     */
    renameTopic: function(oldName, newName) {
        chrome.storage.local.get('topics', (result) => {
            const topics = result.topics || {};
            if (topics[oldName] && !topics[newName]) {
                topics[newName] = topics[oldName];
                delete topics[oldName];
                chrome.storage.local.set({ topics });
            }
        });
    }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = window.TabSaverUtils;
}
