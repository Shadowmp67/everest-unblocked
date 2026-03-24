const phrases = [
    "would you rather have unlimited bacon but no more video games or games, unlimited games, but no more games",
    "we're called everest, like the mountain, because we're peak.",
    "also try awp!",
    "join https://discord.gg/everest"
];

document.addEventListener('DOMContentLoaded', function() {
    console.log(`
                                                               /$$    
                                                              | $$    
  /$$$$$$  /$$    /$$ /$$$$$$   /$$$$$$   /$$$$$$   /$$$$$$$ /$$$$$$  
 /$$__  $$|  $$  /$$
| $$$$$$$$ \  $$/$$/| $$$$$$$$| $$  \__/| $$$$$$$$|  $$$$$$   | $$    
| $$_____/  \  $$$/ | $$_____/| $$      | $$_____/ \____  $$  | $$ /$$
|  $$$$$$$   \  $/  |  $$$$$$$| $$      |  $$$$$$$ /$$$$$$$/  |  $$$$/
 \_______/    \_/    \_______/|__/       \_______/|_______/    \___/  
                                                                      
made by dizzy
`);
    
    function initializeFirebase() {
        if (window.OnlineCounter) {
            const onlineCounter = new window.OnlineCounter();
            onlineCounter.initialize();
        } else {
            setTimeout(initializeFirebase, 100);
        }
    }
    
    initializeFirebase();
    
    function initializeTaskbar() {
        const taskbar = document.querySelector('.taskbar-content');
        if (!taskbar) return;
        
        let greetingElement = document.getElementById('greeting');
        if (!greetingElement) {
            greetingElement = document.createElement('div');
            greetingElement.id = 'greeting';
            greetingElement.className = 'taskbar-greeting';
            greetingElement.textContent = 'good evening';
            taskbar.appendChild(greetingElement);
        }
        
        let timeElement = document.getElementById('browser-time');
        if (!timeElement) {
            timeElement = document.createElement('div');
            timeElement.id = 'browser-time';
            timeElement.className = 'taskbar-time';
            timeElement.textContent = '00:00:00';
            taskbar.appendChild(timeElement);
        }
        
        let weatherElement = document.getElementById('weather');
        if (!weatherElement) {
            weatherElement = document.createElement('div');
            weatherElement.id = 'weather';
            weatherElement.className = 'taskbar-weather';
            weatherElement.textContent = 'loading weather...';
            taskbar.appendChild(weatherElement);
        }
        
        let onlineElement = document.getElementById('online-count');
        if (!onlineElement) {
            onlineElement = document.createElement('div');
            onlineElement.id = 'online-count';
            onlineElement.className = 'taskbar-online';
            onlineElement.textContent = '0 online';
            taskbar.appendChild(onlineElement);
        }
    }
    
    initializeTaskbar();
    function organizeTaskbar() {
        const taskbar = document.querySelector('.taskbar-content');
        if (!taskbar) return;
        
        const greetingElement = document.getElementById('greeting');
        const timeElement = document.getElementById('browser-time');
        const weatherElement = document.getElementById('weather');
        const onlineElement = document.getElementById('online-count');
        
        if (greetingElement) taskbar.appendChild(greetingElement);
        if (timeElement) taskbar.appendChild(timeElement);
        if (weatherElement) taskbar.appendChild(weatherElement);
        if (onlineElement) taskbar.appendChild(onlineElement);
    }
    
    organizeTaskbar();

    let currentPhraseIndex = 0;
    const rotatingPhraseElement = document.getElementById('rotating-phrase');
    
    if (rotatingPhraseElement) {
        function updatePhrase() {
            if (phrases.length > 0) {
                rotatingPhraseElement.style.opacity = '0';
                
                setTimeout(() => {
                    rotatingPhraseElement.textContent = phrases[currentPhraseIndex];
                    currentPhraseIndex = (currentPhraseIndex + 1) % phrases.length;
                    
                    setTimeout(() => {
                        rotatingPhraseElement.style.opacity = '1';
                    }, 100);
                }, 500);
            } else {
                rotatingPhraseElement.textContent = '';
            }
        }
        
        updatePhrase();
        
        setInterval(updatePhrase, 5000);
    }

    let currentCloak = 'default';

    function gIcon(domain) {
        return `https://www.google.com/s2/favicons?domain=${domain}&sz=64`;
    }
    
    function applyTabCloak(cloakType) {
        const tabCloaks = {
            default: {
                title: 'everest',
                icon: 'assets/icons/everest.gif'
            },
            classroom: {
                title: 'Google Classroom',
                icon: gIcon('classroom.google.com')
            },
            canva: {
                title: 'Canva',
                icon: gIcon('canva.com')
            },
            ixl: {
                title: 'IXL',
                icon: gIcon('ixl.com')
            },
            teams: {
                title: 'Microsoft Teams',
                icon: gIcon('teams.microsoft.com')
            },
            myapps: {
                title: 'My Apps',
                icon: gIcon('myapps.microsoft.com')
            },
            googledocs: {
                title: 'Google Docs',
                icon: gIcon('docs.google.com')
            },
            googleslides: {
                title: 'Google Slides',
                icon: gIcon('slides.google.com')
            },
            googlesheets: {
                title: 'Google Sheets',
                icon: gIcon('sheets.google.com')
            },
            canvas: {
                title: 'Canvas',
                icon: gIcon('canvas.instructure.com')
            },
            iready: {
                title: 'i-Ready',
                icon: gIcon('i-ready.com')
            },
            classlink: {
                title: 'ClassLink',
                icon: gIcon('launchpad.classlink.com')
            },
            deltamath: {
                title: 'DeltaMath',
                icon: gIcon('deltamath.com')
            }
        };
        
        const cloak = tabCloaks[cloakType] || tabCloaks.default;
        
        document.title = cloak.title;
        
        let favicon = document.querySelector('link[rel="icon"]') || 
                     document.querySelector('link[rel="shortcut icon"]');
        
        if (!favicon) {
            favicon = document.createElement('link');
            favicon.rel = 'icon';
            document.head.appendChild(favicon);
        }
        
        favicon.href = cloak.icon;
        
        let appleIcon = document.querySelector('link[rel="apple-touch-icon"]');
        if (appleIcon) {
            appleIcon.href = cloak.icon;
        }
    }
    
    function loadTabCloak() {
        const settings = JSON.parse(localStorage.getItem('everestSettings')) || {};
        currentCloak = settings.currentCloak || 'default';
        applyTabCloak(currentCloak);
    }
    
    window.addEventListener('settingsChanged', function(e) {
        if (e.detail.currentCloak && e.detail.currentCloak !== currentCloak) {
            currentCloak = e.detail.currentCloak;
            applyTabCloak(currentCloak);
        }
    });
    
    loadTabCloak();
    
    function updateTime() {
        const now = new Date();
        const settings = JSON.parse(localStorage.getItem('everestSettings')) || {};
        const timeFormat = settings.timeFormat || '12';
        const showSeconds = settings.showSeconds || false;
        
        let hours = now.getHours();
        let minutes = now.getMinutes();
        let seconds = now.getSeconds();
        let ampm = '';
        
        if (timeFormat === '12') {
            ampm = hours >= 12 ? ' pm' : ' am';
            hours = hours % 12;
            hours = hours ? hours : 12;
            hours = hours.toString();
        } else {
            hours = hours.toString().padStart(2, '0');
            ampm = '';
        }
        
        minutes = minutes.toString().padStart(2, '0');
        seconds = seconds.toString().padStart(2, '0');
        
        let timeString = `${hours}:${minutes}`;
        if (showSeconds) {
            timeString += `:${seconds}`;
        }
        
        if (timeFormat === '12') {
            timeString += ampm;
        }
        
        const timeElement = document.getElementById('browser-time');
        if (timeElement) {
            timeElement.textContent = timeString;
        }
        
        const greetingElement = document.getElementById('greeting');
        if (greetingElement) {
            const hour = now.getHours();
            let greeting;
            if (hour >= 5 && hour < 12) {
                greeting = 'good morning';
            } else if (hour >= 12 && hour < 17) {
                greeting = 'good afternoon';
            } else if (hour >= 17 && hour < 21) {
                greeting = 'good evening';
            } else {
                greeting = 'good night';
            }
            greetingElement.textContent = greeting;
        }
    }
    
    updateTime();
    
    setInterval(updateTime, 1000);
    
    window.addEventListener('settingsChanged', function(e) {
        updateTime();
        if (e.detail.tempUnit) {
            updateWeather();
        }
    });
    
    async function getLocationFromIP() {
        try {
            const cached = JSON.parse(localStorage.getItem('_locationCache') || 'null');
            if (cached && Date.now() - cached.ts < 60 * 60 * 1000) {
                return cached;
            }
            const response = await fetch('http://ip-api.com/json/?fields=status,city,country,lat,lon');
            const data = await response.json();
            if (data.status === 'success' && data.lat && data.lon) {
                const loc = { city: data.city, country: data.country, lat: data.lat, lon: data.lon, ts: Date.now() };
                localStorage.setItem('_locationCache', JSON.stringify(loc));
                return loc;
            }
            throw new Error('Location lookup failed');
        } catch (error) {
            return { city: 'New York', country: 'United States', lat: 40.7128, lon: -74.0060 };
        }
    }

    async function getWeather(lat, lon) {
        try {
            const key = `_weatherCache_${lat}_${lon}`;
            const cached = JSON.parse(localStorage.getItem(key) || 'null');
            if (cached && Date.now() - cached.ts < 10 * 60 * 1000) {
                return cached;
            }
            const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`);
            if (!response.ok) throw new Error('Weather API failed');
            const data = await response.json();
            const current = data.current_weather;
            const result = { temp: Math.round(current.temperature), description: getWeatherDescription(current.weathercode), icon: '01d', ts: Date.now() };
            localStorage.setItem(key, JSON.stringify(result));
            return result;
        } catch (error) {
            return null;
        }
    }
    
    function getWeatherDescription(code) {
        const descriptions = {
            0: 'clear',
            1: 'mainly clear',
            2: 'partly cloudy',
            3: 'overcast',
            45: 'foggy',
            48: 'foggy',
            51: 'light drizzle',
            53: 'drizzle',
            55: 'heavy drizzle',
            61: 'light rain',
            63: 'rain',
            65: 'heavy rain',
            71: 'light snow',
            73: 'snow',
            75: 'heavy snow',
            77: 'snow grains',
            80: 'light showers',
            81: 'showers',
            82: 'heavy showers',
            85: 'light snow showers',
            86: 'snow showers',
            95: 'thunderstorm',
            96: 'thunderstorm with hail',
            99: 'thunderstorm with hail'
        };
        return descriptions[code] || 'unknown';
    }
    
    function convertTemperature(tempC, unit) {
        if (unit === 'fahrenheit') {
            return Math.round((tempC * 9/5) + 32);
        }
        return Math.round(tempC);
    }
    
    async function updateWeather() {
        const weatherElement = document.getElementById('weather');
        if (!weatherElement) return;
        
        try {
            weatherElement.textContent = 'loading weather...';
            
            const location = await getLocationFromIP();
            if (!location || !location.lat || !location.lon) {
                weatherElement.textContent = 'weather unavailable';
                return;
            }
            
            const weather = await getWeather(location.lat, location.lon);
            if (!weather) {
                weatherElement.textContent = 'weather unavailable';
                return;
            }
            
            const settings = JSON.parse(localStorage.getItem('everestSettings')) || {};
            const tempUnit = settings.tempUnit || 'fahrenheit';
            const temp = convertTemperature(weather.temp, tempUnit);
            const unit = tempUnit === 'fahrenheit' ? '°F' : '°C';
            
            const description = weather.description.charAt(0).toUpperCase() + weather.description.slice(1);
            
            weatherElement.textContent = `${temp}${unit} ${description}`;
            
        } catch (error) {
            const weatherElement = document.getElementById('weather');
            if (weatherElement) {
                weatherElement.textContent = 'weather unavailable';
            }
        }
    }
    
    updateWeather();
    
    setInterval(updateWeather, 10 * 60 * 1000);

    
    const proxyDropdown = document.getElementById('proxy-dropdown');
    const proxySelected = document.getElementById('proxy-selected');
    const proxySelectedText = document.getElementById('proxy-selected-text');
    const proxyOptionsList = document.getElementById('proxy-options-list');
    const proxySelInput = document.getElementById('proxysel');

    if (proxyDropdown) {
        const savedProxy = localStorage.getItem('selectedProxy') || 'uv';
        proxySelInput.value = savedProxy;
        proxySelectedText.textContent = savedProxy === 'uv' ? 'ultraviolet' : 'scramjet';

        const proxyOptions = proxyOptionsList.querySelectorAll('.dropdown-option');
        proxyOptions.forEach(opt => {
            if (opt.dataset.value === savedProxy) {
                opt.classList.add('selected');
            } else {
                opt.classList.remove('selected');
            }
        });

        proxySelected.addEventListener('click', (e) => {
            e.stopPropagation();
            const isOpen = proxyOptionsList.classList.contains('show');
            if (isOpen) {
                proxyOptionsList.classList.remove('show');
                proxySelected.classList.remove('active');
            } else {
                proxyOptionsList.classList.add('show');
                proxySelected.classList.add('active');
            }
        });

        proxyOptions.forEach(option => {
            option.addEventListener('click', () => {
                const val = option.dataset.value;
                proxySelInput.value = val;
                proxySelectedText.textContent = val === 'uv' ? 'ultraviolet' : 'scramjet';
                localStorage.setItem('selectedProxy', val);

                proxyOptions.forEach(opt => opt.classList.remove('selected'));
                option.classList.add('selected');

                proxyOptionsList.classList.remove('show');
                proxySelected.classList.remove('active');
            });
        });

        document.addEventListener('click', (e) => {
            if (!e.target.closest('#proxy-dropdown')) {
                proxyOptionsList.classList.remove('show');
                proxySelected.classList.remove('active');
            }
        });
    }
});