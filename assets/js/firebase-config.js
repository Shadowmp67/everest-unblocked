import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getDatabase, ref, onValue, set, onDisconnect, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-analytics.js";

const firebaseConfig = {
    apiKey: "AIzaSyCyVS1s6Hk2dcZlfDcA-wyObV9bW4ESDa8",
    authDomain: "everest-d0793.firebaseapp.com",
    databaseURL: "https://everest-d0793-default-rtdb.firebaseio.com",
    projectId: "everest-d0793",
    storageBucket: "everest-d0793.firebasestorage.app",
    messagingSenderId: "634468462150",
    appId: "1:634468462150:web:a705f2ac6f6b4d53f2a447",
    measurementId: "G-V4GMED0XSH"
};

const app = initializeApp(firebaseConfig);
const database = getDatabase(app);
const analytics = getAnalytics(app);

class OnlineCounter {
    constructor() {
        this.userId = this.getOrCreateUserId();
        this.sessionId = this.generateSessionId();
        this.userRef = ref(database, `users/${this.userId}`);
        this.sessionRef = ref(database, `users/${this.userId}/sessions/${this.sessionId}`);
        this.onlineCountRef = ref(database, 'onlineCount');
        this.isConnected = false;
        this.heartbeatInterval = null;
    }

    getOrCreateUserId() {
        let userId = localStorage.getItem('everest_user_id');
        if (!userId) {
            userId = 'user_' + Math.random().toString(36).substring(2, 9) + '_' + Date.now();
            localStorage.setItem('everest_user_id', userId);
        }
        return userId;
    }

    generateSessionId() {
        return 'session_' + Math.random().toString(36).substring(2, 9) + '_' + Date.now();
    }

    async initialize() {
        try {
            await set(this.sessionRef, {
                active: true,
                lastSeen: serverTimestamp(),
                page: window.location.pathname,
                tabId: this.sessionId,
                timestamp: Date.now()
            });

            onDisconnect(this.sessionRef).remove();

            onValue(this.onlineCountRef, (snapshot) => {
                const count = snapshot.val() || 0;
                this.updateOnlineDisplay(count);
            });

            const usersRef = ref(database, 'users');
            onValue(usersRef, (snapshot) => {
                const users = snapshot.val() || {};
                
                let onlineCount = 0;
                const now = Date.now();
                const fiveMinutesAgo = now - (5 * 60 * 1000);
                
                Object.keys(users).forEach(userId => {
                    const user = users[userId];
                    if (user && user.sessions) {
                        const sessions = user.sessions;
                        let hasRecentSessions = false;
                        
                        Object.keys(sessions).forEach(sessionId => {
                            const session = sessions[sessionId];
                            if (session && session.active && session.timestamp && session.timestamp > fiveMinutesAgo) {
                                hasRecentSessions = true;
                            }
                        });
                        
                        if (hasRecentSessions) {
                            onlineCount++;
                        }
                    }
                });
                
                set(this.onlineCountRef, onlineCount);
            });

            this.heartbeatInterval = setInterval(() => {
                set(this.sessionRef, {
                    active: true,
                    lastSeen: serverTimestamp(),
                    page: window.location.pathname,
                    tabId: this.sessionId,
                    timestamp: Date.now()
                });
            }, 30000);

            document.addEventListener('visibilitychange', () => {
                if (!document.hidden) {
                    set(this.sessionRef, {
                        active: true,
                        lastSeen: serverTimestamp(),
                        page: window.location.pathname,
                        tabId: this.sessionId,
                        timestamp: Date.now()
                    });
                }
            });

            this.isConnected = true;
        } catch (error) {
            const onlineElement = document.getElementById('online-count');
            if (onlineElement) {
                onlineElement.textContent = 'offline';
            }
        }
    }

    updateOnlineDisplay(count) {
        const onlineElement = document.getElementById('online-count');
        if (onlineElement) {
            onlineElement.textContent = `${count} online`;
        }
    }

    fallbackCounter() {
        const onlineElement = document.getElementById('online-count');
        if (onlineElement) {
            onlineElement.textContent = 'offline';
        }
    }

    updatePage(page) {
        if (this.isConnected) {
            set(this.sessionRef, {
                active: true,
                lastSeen: serverTimestamp(),
                page: page,
                tabId: this.sessionId,
                timestamp: Date.now()
            });
        }
    }

    cleanup() {
        if (this.heartbeatInterval) {
            clearInterval(this.heartbeatInterval);
        }
    }
}

class GameAnalytics {
    constructor() {
        this.database = database;
    }

    async trackGamePlay(gameName) {
        try {
            const gameRef = ref(this.database, `gameStats/${gameName}`);
            
            const snapshot = await new Promise((resolve) => {
                onValue(gameRef, resolve, { onlyOnce: true });
            });
            
            const currentData = snapshot.val() || { playCount: 0, lastPlayed: null };
            const newPlayCount = currentData.playCount + 1;
            
            await set(gameRef, {
                playCount: newPlayCount,
                lastPlayed: serverTimestamp(),
                name: gameName
            });
            
            return newPlayCount;
        } catch (error) {
            return 0;
        }
    }

    async getMostPlayedGame() {
        try {
            const statsRef = ref(this.database, 'gameStats');
            const snapshot = await new Promise((resolve) => {
                onValue(statsRef, resolve, { onlyOnce: true });
            });
            
            const gameStats = snapshot.val() || {};
            let mostPlayed = null;
            let maxPlays = 0;
            
            Object.values(gameStats).forEach(game => {
                if (game.playCount > maxPlays) {
                    maxPlays = game.playCount;
                    mostPlayed = game;
                }
            });
            
            return mostPlayed;
        } catch (error) {
            return null;
        }
    }

    async getAllGameStats() {
        try {
            const statsRef = ref(this.database, 'gameStats');
            const snapshot = await new Promise((resolve) => {
                onValue(statsRef, resolve, { onlyOnce: true });
            });
            
            return snapshot.val() || {};
        } catch (error) {
            return {};
        }
    }


    async resetAllStats() {
        try {
            const statsRef = ref(this.database, 'gameStats');
            await set(statsRef, null);
        } catch (error) {
        }
    }


    async addSampleData() {
        try {
            await this.trackGamePlay('FNAE');
            await this.trackGamePlay('FNAE');
            await this.trackGamePlay('FNAE');
            await this.trackGamePlay('undertale');
            await this.trackGamePlay('undertale');
            await this.trackGamePlay('minecraft');
        } catch (error) {
        }
    }
}

window.OnlineCounter = OnlineCounter;
window.GameAnalytics = GameAnalytics;

export { database as db };
export { ref, get, runTransaction } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js";