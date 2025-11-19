// Popup script - Tab Saver
let currentTopicExpanded = null;

// Wait for DOM to load
document.addEventListener('DOMContentLoaded', () => {
    console.log('POPUP LOADED');
    
    const topicInput = document.getElementById('topicInput');
    const saveTabBtn = document.getElementById('saveTabBtn');
    const saveAllTabsBtn = document.getElementById('saveAllTabsBtn');
    
    if (topicInput) {
        topicInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') saveCurrentTab();
        });
    }
    
    if (saveTabBtn) {
        saveTabBtn.addEventListener('click', saveCurrentTab);
    }
    
    if (saveAllTabsBtn) {
        saveAllTabsBtn.addEventListener('click', saveAllTabs);
    }
    
    loadTopics();
});

// Main function - Save current tab
async function saveCurrentTab() {
    const topicInput = document.getElementById('topicInput');
    const topicName = topicInput.value.trim();

    if (!topicName) {
        alert('Please enter a topic name');
        return;
    }

    try {
        // Get current active tab with all info
        const tabs = await chrome.tabs.query({ active: true, currentWindow: true });
        
        if (!tabs || tabs.length === 0) {
            alert('Could not get current tab');
            return;
        }

        const tab = tabs[0];
        console.log('TAB INFO:', {
            title: tab.title,
            url: tab.url,
            favIconUrl: tab.favIconUrl
        });
        
        // Check if URL exists
        if (!tab.url || tab.url.startsWith('chrome://')) {
            alert('Cannot save this page (Chrome special page)');
            return;
        }

        // Create tab data object
        const tabData = {
            title: tab.title || 'Untitled',
            url: tab.url,
            favicon: tab.favIconUrl || '',
            watched: false,
            savedAt: new Date().toLocaleString()
        };

        console.log('SAVING:', tabData);

        // Send to background script
        chrome.runtime.sendMessage({
            action: 'saveTab',
            topicName: topicName,
            tabData: tabData
        }, (response) => {
            console.log('RESPONSE:', response);
            topicInput.value = '';
            loadTopics();
        });
        
    } catch (error) {
        console.error('ERROR:', error);
        alert('Error: ' + error.message);
    }
}

// Save all currently open tabs
async function saveAllTabs() {
    const topicInput = document.getElementById('topicInput');
    const topicName = topicInput.value.trim();

    if (!topicName) {
        alert('Please enter a topic name');
        return;
    }

    try {
        // Get all tabs in current window
        const tabs = await chrome.tabs.query({ currentWindow: true });
        
        if (!tabs || tabs.length === 0) {
            alert('No tabs to save');
            return;
        }

        // Filter out chrome special pages
        const validTabs = tabs.filter(tab => tab.url && !tab.url.startsWith('chrome://'));
        
        if (validTabs.length === 0) {
            alert('No valid tabs to save (Chrome special pages cannot be saved)');
            return;
        }

        console.log('SAVING ALL TABS:', validTabs.length, 'tabs');

        // Save each tab
        let savedCount = 0;
        validTabs.forEach((tab) => {
            const tabData = {
                title: tab.title || 'Untitled',
                url: tab.url,
                favicon: tab.favIconUrl || '',
                watched: false,
                savedAt: new Date().toLocaleString()
            };

            chrome.runtime.sendMessage({
                action: 'saveTab',
                topicName: topicName,
                tabData: tabData
            }, (response) => {
                if (response && response.success) {
                    savedCount++;
                    console.log('TAB SAVED:', savedCount, '/', validTabs.length);
                }
            });
        });

        // Clear input and reload after a short delay
        setTimeout(() => {
            topicInput.value = '';
            loadTopics();
            alert(`✅ Saved ${validTabs.length} tabs to "${topicName}"`);
        }, 500);
        
    } catch (error) {
        console.error('ERROR:', error);
        alert('Error: ' + error.message);
    }
}

// Load and display all topics
function loadTopics() {
    console.log('Loading topics...');
    
    chrome.runtime.sendMessage({ action: 'getTopics' }, (topics) => {
        console.log('GOT TOPICS:', topics);
        
        const topicsList = document.getElementById('topicsList');
        const emptyState = document.getElementById('emptyState');

        if (!topics || Object.keys(topics).length === 0) {
            topicsList.innerHTML = '';
            emptyState.style.display = 'block';
            return;
        }

        emptyState.style.display = 'none';
        topicsList.innerHTML = '';

        // Loop through each topic
        Object.entries(topics).forEach(([topicName, tabList]) => {
            const isExpanded = currentTopicExpanded === topicName;
            
            const topicDiv = document.createElement('div');
            topicDiv.className = 'topic-item' + (isExpanded ? ' expanded' : '');

            // Calculate progress
            const completed = tabList.filter(t => t.watched).length;
            const total = tabList.length;
            const percent = total > 0 ? (completed / total * 100) : 0;

            // Build tabs HTML
            let tabsHtml = '';
            if (isExpanded) {
                tabList.forEach((tab, idx) => {
                    const watched = tab.watched || false;
                    tabsHtml += `
                        <div class="tab-item ${watched ? 'watched' : ''}">
                            <div style="flex: 1; min-width: 0;">
                                <a href="${tab.url}" target="_blank" title="${tab.title}">
                                    ${tab.title}
                                </a>
                                <div style="font-size: 11px; color: #999; word-break: break-all; margin-top: 2px;">
                                    ${tab.url}
                                </div>
                                <span class="tab-status ${watched ? 'watched' : 'pending'}">
                                    ${watched ? '✓ Done' : '⏳ Pending'}
                                </span>
                            </div>
                            <div class="tab-actions">
                                <button class="mark-watched-btn" data-topic="${topicName}" data-index="${idx}" title="Mark as watched">
                                    ${watched ? '↻' : '✓'}
                                </button>
                                <button class="delete-btn" data-topic="${topicName}" data-index="${idx}" title="Delete">✕</button>
                            </div>
                        </div>
                    `;
                });
            }

            // Build topic HTML
            topicDiv.innerHTML = `
                <div class="topic-name" style="cursor: pointer; user-select: none;">
                    <span>${topicName}</span>
                    <div style="display: flex; gap: 8px; align-items: center;">
                        <span class="topic-count">${total}</span>
                        <span style="color: #999; font-size: 12px;">${isExpanded ? '▼' : '▶'}</span>
                    </div>
                </div>
                ${isExpanded ? `
                    <div class="progress-container">
                        <div class="progress-bar">
                            <div class="progress-fill" style="width: ${percent}%"></div>
                        </div>
                        <div class="progress-text">${completed} / ${total} watched</div>
                    </div>
                    <div class="tabs-list">
                        ${tabsHtml}
                        <div style="display: flex; gap: 6px; margin-top: 8px; flex-wrap: wrap;">
                            <button class="add-tab-btn" data-topic="${topicName}" style="flex: 1; min-width: 100px; padding: 6px; background: #4caf50; color: white; border: none; border-radius: 6px; cursor: pointer; font-weight: 600; font-size: 11px;">
                                ➕ Add Tab
                            </button>
                            <button class="open-all-btn" data-topic="${topicName}" style="flex: 1; min-width: 100px; padding: 6px; background: #667eea; color: white; border: none; border-radius: 6px; cursor: pointer; font-weight: 600; font-size: 11px;">
                                Open All (${total})
                            </button>
                            <button class="delete-topic-btn" data-topic="${topicName}" style="flex: 1; min-width: 100px; padding: 6px; background: #e74c3c; color: white; border: none; border-radius: 6px; cursor: pointer; font-weight: 600; font-size: 11px;">
                                🗑️ Delete
                            </button>
                        </div>
                    </div>
                ` : ''}
            `;

            // Add topic click handler
            const topicName_div = topicDiv.querySelector('.topic-name');
            topicName_div.addEventListener('click', () => {
                currentTopicExpanded = currentTopicExpanded === topicName ? null : topicName;
                loadTopics();
            });

            topicsList.appendChild(topicDiv);
        });

        // Add event listeners to all buttons
        document.querySelectorAll('.mark-watched-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const topic = btn.dataset.topic;
                const index = parseInt(btn.dataset.index);
                markWatched(topic, index);
            });
        });

        document.querySelectorAll('.delete-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const topic = btn.dataset.topic;
                const index = parseInt(btn.dataset.index);
                console.log('DELETE BUTTON CLICKED:', topic, index);
                if (confirm('Delete this tab?')) {
                    console.log('USER CONFIRMED DELETE');
                    chrome.runtime.sendMessage({
                        action: 'deleteTab',
                        topicName: topic,
                        tabIndex: index
                    }, (response) => {
                        console.log('DELETE RESPONSE:', response);
                        if (response && response.success) {
                            loadTopics();
                        } else {
                            alert('Failed to delete tab');
                        }
                    });
                }
            });
        });

        document.querySelectorAll('.open-all-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const topic = btn.dataset.topic;
                openAllTabs(topic);
            });
        });

        document.querySelectorAll('.delete-topic-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const topic = btn.dataset.topic;
                deleteTopic(topic);
            });
        });

        document.querySelectorAll('.add-tab-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const topic = btn.dataset.topic;
                addTabToSection(topic);
            });
        });
    });
}

// Add current tab to existing section
async function addTabToSection(topicName) {
    try {
        const tabs = await chrome.tabs.query({ active: true, currentWindow: true });
        
        if (!tabs || tabs.length === 0) {
            alert('Could not get current tab');
            return;
        }

        const tab = tabs[0];
        
        if (!tab.url || tab.url.startsWith('chrome://')) {
            alert('Cannot save this page (Chrome special page)');
            return;
        }

        const tabData = {
            title: tab.title || 'Untitled',
            url: tab.url,
            favicon: tab.favIconUrl || '',
            watched: false,
            savedAt: new Date().toLocaleString()
        };

        console.log('ADDING TAB TO SECTION:', topicName, tabData);

        chrome.runtime.sendMessage({
            action: 'saveTab',
            topicName: topicName,
            tabData: tabData
        }, (response) => {
            console.log('RESPONSE:', response);
            loadTopics();
            alert(`✅ Added to "${topicName}"`);
        });
        
    } catch (error) {
        console.error('ERROR:', error);
        alert('Error: ' + error.message);
    }
}

// Open all tabs in topic
function openAllTabs(topicName) {
    chrome.runtime.sendMessage({ action: 'getTopics' }, (topics) => {
        if (topics[topicName]) {
            topics[topicName].forEach(tab => {
                if (tab.url) {
                    chrome.tabs.create({ url: tab.url });
                }
            });
        }
    });
}

// Mark tab as watched/unwatched
function markWatched(topicName, tabIndex) {
    chrome.runtime.sendMessage({
        action: 'markWatched',
        topicName: topicName,
        tabIndex: tabIndex
    }, () => {
        loadTopics();
    });
}

// Delete single tab
function deleteTab(topicName, tabIndex) {
    if (confirm('Delete this tab?')) {
        chrome.runtime.sendMessage({
            action: 'deleteTab',
            topicName: topicName,
            tabIndex: tabIndex
        }, () => {
            loadTopics();
        });
    }
}

// Delete entire topic
function deleteTopic(topicName) {
    if (confirm(`Delete "${topicName}" and all ${topics && topics[topicName] ? topics[topicName].length : 0} tabs?`)) {
        chrome.runtime.sendMessage({
            action: 'deleteTopic',
            topicName: topicName
        }, () => {
            currentTopicExpanded = null;
            loadTopics();
        });
    }
}

// Initialize on load
document.addEventListener('DOMContentLoaded', () => {
    console.log('===== POPUP LOADED =====');
    loadTopics();
});

// Refresh when popup reopened
document.addEventListener('visibilitychange', () => {
    if (!document.hidden) {
        loadTopics();
    }
});
