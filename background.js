// Background service worker - Tab Saver
console.log('===== BACKGROUND SCRIPT LOADED =====');

chrome.runtime.onInstalled.addListener(() => {
    console.log('Extension installed');
});

// Main message handler
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    console.log('MESSAGE RECEIVED:', request.action);
    
    if (request.action === 'getTopics') {
        chrome.storage.local.get('topics', (result) => {
            console.log('GET TOPICS RESULT:', result);
            sendResponse(result.topics || {});
        });
        return true;
    }

    if (request.action === 'saveTab') {
        const { topicName, tabData } = request;
        console.log('SAVING TAB:', topicName, tabData);
        
        chrome.storage.local.get('topics', (result) => {
            const topics = result.topics || {};

            if (!topics[topicName]) {
                topics[topicName] = [];
            }

            // Check for duplicates by URL
            const exists = topics[topicName].find(tab => tab.url === tabData.url);
            if (!exists) {
                topics[topicName].push(tabData);
                console.log('TAB ADDED. Total topics:', Object.keys(topics).length);
            } else {
                console.log('TAB ALREADY EXISTS');
            }

            chrome.storage.local.set({ topics }, () => {
                console.log('SAVED TO STORAGE');
                sendResponse({ success: true, topics: topics });
            });
        });
        return true;
    }

    if (request.action === 'deleteTab') {
        const { topicName, tabIndex } = request;
        console.log('DELETE TAB REQUEST:', topicName, tabIndex);
        
        chrome.storage.local.get('topics', (result) => {
            const topics = result.topics || {};
            console.log('CURRENT TOPICS:', JSON.stringify(topics));
            
            if (topics[topicName]) {
                console.log('FOUND TOPIC:', topicName, 'with', topics[topicName].length, 'tabs');
                topics[topicName].splice(tabIndex, 1);
                console.log('TAB REMOVED. New count:', topics[topicName].length);
                
                if (topics[topicName].length === 0) {
                    console.log('TOPIC EMPTY - DELETING TOPIC');
                    delete topics[topicName];
                }
                
                chrome.storage.local.set({ topics }, () => {
                    console.log('STORAGE UPDATED AFTER DELETE');
                    sendResponse({ success: true, topics: topics });
                });
            } else {
                console.log('TOPIC NOT FOUND:', topicName);
                sendResponse({ success: false, error: 'Topic not found' });
            }
        });
        return true;
    }

    if (request.action === 'deleteTopic') {
        const { topicName } = request;
        console.log('DELETE TOPIC:', topicName);
        
        chrome.storage.local.get('topics', (result) => {
            const topics = result.topics || {};
            delete topics[topicName];
            
            chrome.storage.local.set({ topics }, () => {
                console.log('TOPIC DELETED');
                sendResponse({ success: true });
            });
        });
        return true;
    }

    if (request.action === 'markWatched') {
        const { topicName, tabIndex } = request;
        console.log('MARK WATCHED:', topicName, tabIndex);
        
        chrome.storage.local.get('topics', (result) => {
            const topics = result.topics || {};
            
            if (topics[topicName] && topics[topicName][tabIndex]) {
                const tab = topics[topicName][tabIndex];
                tab.watched = !tab.watched;
                
                chrome.storage.local.set({ topics }, () => {
                    console.log('WATCHED STATUS TOGGLED');
                    sendResponse({ success: true });
                });
            } else {
                sendResponse({ success: false });
            }
        });
        return true;
    }

    if (request.action === 'openTabs') {
        const { urls } = request;
        console.log('OPENING TABS:', urls.length);
        
        urls.forEach(url => {
            if (url) {
                chrome.tabs.create({ url: url });
            }
        });
        sendResponse({ success: true });
    }
});

console.log('Background script ready');
