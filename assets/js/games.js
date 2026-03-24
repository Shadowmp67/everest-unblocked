let allGames = [];
const gameAnalytics = new window.GameAnalytics();


function openGameInPage(game) {
  function showToast(message) {
    const toast = document.createElement('div');
    toast.style.cssText = `
      position: fixed;
      bottom: 30px;
      left: 50%;
      transform: translateX(-50%);
      background: rgba(0, 0, 0, 0.9);
      color: white;
      padding: 12px 24px;
      border-radius: 8px;
      font-family: 'Montserrat', sans-serif;
      font-size: 14px;
      z-index: 10000;
      opacity: 0;
      transition: opacity 0.3s ease;
    `;
    toast.textContent = message;
    document.body.appendChild(toast);
    setTimeout(() => toast.style.opacity = '1', 10);
    setTimeout(() => {
      toast.style.opacity = '0';
      setTimeout(() => document.body.removeChild(toast), 300);
    }, 2000);
  }

  gameAnalytics.trackGamePlay(game.title);

  const settings = JSON.parse(localStorage.getItem('everestSettings')) || {};

  const isUseAWP = document.body.classList.contains('useawp') || settings.theme === 'useawp';
  const isCherryBlossom = document.body.classList.contains('cherryblossom') || settings.theme === 'cherryblossom';

  const themeColors = isUseAWP ? {
    titleBar: 'rgb(25, 40, 32)',
    titleBarBorder: 'rgb(70, 120, 85)',
    gameArea: 'rgb(15, 25, 18)'
  } : isCherryBlossom ? {
    titleBar: 'rgba(139, 69, 101, 0.9)',
    titleBarBorder: 'rgba(255, 182, 193, 0.6)',
    gameArea: 'rgba(139, 69, 101, 0.8)'
  } : {
    titleBar: 'linear-gradient(135deg, rgba(30, 60, 114, 0.85), rgba(20, 40, 80, 0.9))',
    titleBarBorder: 'rgba(255,255,255,0.1)',
    gameArea: '#0d0d0d'
  };

  const content = document.querySelector('.content');
  const taskbar = document.querySelector('.taskbar');
  if (content) content.style.display = 'none';
  if (taskbar) taskbar.style.display = 'none';

  if (typeof gtag === 'function') {
    gtag('event', 'page_view', { page_title: game.title, page_location: window.location.href });
  }

  const dmSettings = JSON.parse(localStorage.getItem('everestSettings') || '{}');
  const tbSize = (dmSettings.desktopMode && dmSettings.panelPosition === 'bottom')
    ? (dmSettings.taskbarHeight || 48) : 0;
  const topOffset = dmSettings.desktopMode ? 60 : 100;
  const totalV = topOffset + 60 + tbSize;

  const outerWrapper = document.createElement('div');
  outerWrapper.className = 'game-view';
  outerWrapper.style.cssText = `
    position: fixed;
    top: ${topOffset}px;
    left: 50%;
    transform: translateX(-50%);
    width: 95%;
    max-width: 1500px;
    height: calc(100vh - ${totalV}px);
    z-index: 400;
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: center;
    gap: 20px;
    animation: slideIn 0.3s ease;
  `;

  const gameContainer = document.createElement('div');
  gameContainer.style.cssText = `
    flex: 1;
    height: 100%;
    display: flex;
    flex-direction: column;
    border-radius: 16px;
    overflow: hidden;
    box-shadow: 0 25px 80px rgba(0, 0, 0, 0.6), 0 0 0 1px rgba(255,255,255,0.1);
  `;

  const adPanel = document.createElement('div');
  adPanel.style.cssText = `
    width: 160px;
    min-width: 160px;
    height: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  `;

  const s1a = document.createElement('script');
  s1a.text = `atOptions = { 'key': '204e5ee1515c097047d9ac22560a71f2', 'format': 'iframe', 'height': 600, 'width': 160, 'params': {} };`;
  const s1b = document.createElement('script');
  s1b.src = 'https://www.highperformanceformat.com/204e5ee1515c097047d9ac22560a71f2/invoke.js';
  adPanel.appendChild(s1a);
  adPanel.appendChild(s1b);

  setTimeout(() => {
    const adIframe = adPanel.querySelector('iframe');
    if (!adIframe || adIframe.offsetWidth === 0) adPanel.style.display = 'none';
  }, 2000);

  const animStyle = document.createElement('style');
  animStyle.textContent = `
    @keyframes slideIn {
      from { opacity: 0; transform: translateX(-50%) scale(0.95); }
      to { opacity: 1; transform: translateX(-50%) scale(1); }
    }
  `;
  document.head.appendChild(animStyle);

  const titleBar = document.createElement('div');
  titleBar.style.cssText = `
    height: 56px;
    background: ${themeColors.titleBar};
    backdrop-filter: blur(20px);
    color: ${isUseAWP ? 'rgb(225, 240, 230)' : isCherryBlossom ? 'rgb(255, 255, 255)' : 'white'};
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 24px;
    font-family: 'Montserrat', sans-serif;
    font-weight: 600;
    font-size: 15px;
    border-bottom: 1px solid ${themeColors.titleBarBorder};
    box-sizing: border-box;
    z-index: 401;
  `;

  const title = document.createElement('span');
  title.textContent = game.title;
  titleBar.appendChild(title);

  const controls = document.createElement('div');
  controls.style.cssText = `display: flex; gap: 8px; align-items: center;`;

  const createBtn = (iconPath, onClick) => {
    const btn = document.createElement('button');
    btn.innerHTML = `<img src="${iconPath}" style="width: 20px; height: 20px; filter: brightness(0) invert(1);">`;
    btn.style.cssText = `
      background: transparent;
      border: 1px solid rgba(255, 255, 255, 0.2);
      padding: 8px;
      border-radius: 4px;
      cursor: pointer;
      transition: all 0.2s ease;
      display: flex;
      align-items: center;
      justify-content: center;
    `;
    btn.onmouseover = () => btn.style.background = 'rgba(255, 255, 255, 0.1)';
    btn.onmouseout = () => btn.style.background = 'transparent';
    btn.onclick = onClick;
    return btn;
  };

  const newTabBtn = createBtn('assets/icons/openinnew.svg', () => window.open(game.url, '_blank'));
  const shareBtn = createBtn('assets/icons/share.svg', () => {
    const gameUrl = `${window.location.origin}/games.html#game=${encodeURIComponent(game.title)}`;
    if (navigator.share) {
      navigator.share({ title: `Play ${game.title} on Everest`, url: gameUrl }).catch(() => {});
    } else if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(gameUrl).then(() => showToast('Game link copied!')).catch(() => showToast('Failed to copy link'));
    }
  });
  const fullscreenBtn = createBtn('assets/icons/fullscreen.svg', () => {
    if (!document.fullscreenElement) {
      if (gameContainer.requestFullscreen) gameContainer.requestFullscreen();
    } else {
      document.exitFullscreen();
    }
  });
  const backBtn = createBtn('assets/icons/arrow.svg', () => {
    document.body.removeChild(outerWrapper);
    if (content) content.style.display = 'flex';
    if (taskbar) taskbar.style.display = 'flex';
  });

  controls.appendChild(newTabBtn);
  controls.appendChild(shareBtn);
  controls.appendChild(fullscreenBtn);
  controls.appendChild(backBtn);
  titleBar.appendChild(controls);

  const gameArea = document.createElement('div');
  gameArea.style.cssText = `
    flex: 1;
    background: ${themeColors.gameArea};
    position: relative;
    border-radius: 0 0 16px 16px;
    overflow: hidden;
    z-index: 1;
  `;

  const iframe = document.createElement('iframe');
  iframe.src = game.url;
  iframe.style.cssText = `
    width: 100%;
    height: 100%;
    border: none;
    background: #000;
    border-radius: 0 0 16px 16px;
    z-index: 10;
    position: relative;
  `;

  gameArea.appendChild(iframe);
  gameContainer.appendChild(titleBar);
  gameContainer.appendChild(gameArea);
  outerWrapper.appendChild(gameContainer);
  outerWrapper.appendChild(adPanel);
  document.body.appendChild(outerWrapper);

  const handleEscape = (e) => {
    if (e.key === 'Escape') {
      closeGame();
      document.removeEventListener('keydown', handleEscape);
    }
  };
  document.addEventListener('keydown', handleEscape);

  function closeGame() {
    outerWrapper.style.animation = 'slideOut 0.2s ease forwards';
    setTimeout(() => {
      document.body.removeChild(outerWrapper);
      if (content) content.style.display = 'flex';
      if (taskbar) taskbar.style.display = 'flex';
    }, 200);
  }

  const exitStyle = document.createElement('style');
  exitStyle.textContent = `@keyframes slideOut { to { opacity: 0; transform: translateX(-50%) scale(0.95); } }`;
  document.head.appendChild(exitStyle);
}

async function loadGames() {
  const gameIconsContainer = document.querySelector('.game-icons');
  if (!gameIconsContainer) return;

  try {
    const response = await fetch('games.json');
    if (!response.ok) throw new Error('Failed to fetch games.json');
    const games = await response.json();

    const stats = await gameAnalytics.getAllGameStats();
    
    const gamesWithStats = games.map(game => ({
      ...game,
      playCount: (stats[game.title] ? stats[game.title].playCount : 0)
    }));

    const sortedGames = gamesWithStats.sort((a, b) => {
      if (a.tag === 'webport' && b.tag !== 'webport') return -1;
      if (a.tag !== 'webport' && b.tag === 'webport') return 1;
      return a.title.localeCompare(b.title);
    });

    const top5 = [...gamesWithStats]
      .sort((a, b) => b.playCount - a.playCount)
      .slice(0, 5);
    
    if (top5.some(g => g.playCount > 0)) {
      initSlideshow(top5);
    }

    allGames = sortedGames;
    gameIconsContainer.innerHTML = '';

    const gameCountMessage = document.getElementById('game-count-message');
    if (gameCountMessage) {
      gameCountMessage.textContent = `browse from over ${sortedGames.length} games!`;
    }

    const discordIcon = document.createElement('div');
    discordIcon.className = 'game-icon';
    discordIcon.onclick = () => window.open('https://discord.gg/everest', '_blank');
    const discordImg = document.createElement('img');
    discordImg.src = '/assets/icons/discord.png';
    discordImg.alt = 'Join Discord';
    const discordTitle = document.createElement('div');
    discordTitle.className = 'game-title';
    discordTitle.textContent = 'JOIN DISCORD.GG/EVEREST TO SUGGEST GAMES';
    discordIcon.appendChild(discordImg);
    discordIcon.appendChild(discordTitle);
    gameIconsContainer.appendChild(discordIcon);

    sortedGames.forEach(game => {
      const gameIcon = document.createElement('div');
      gameIcon.className = 'game-icon';
      gameIcon.onclick = () => openGameInPage(game);

      const playCountTag = document.createElement('div');
      playCountTag.className = 'play-count-tag';
      playCountTag.textContent = `${game.playCount.toLocaleString()} plays`;
      gameIcon.appendChild(playCountTag);

      const img = document.createElement('img');
      img.src = game.image;
      img.alt = game.title;

      if (game.tag === 'webport') {
        const badge = document.createElement('div');
        badge.className = 'exclusive-badge';
        badge.textContent = 'EVEREST WEBPORT';
        gameIcon.appendChild(badge);
      }

      const title = document.createElement('div');
      title.className = 'game-title';
      title.textContent = game.title;

      gameIcon.appendChild(img);
      gameIcon.appendChild(title);
      gameIconsContainer.appendChild(gameIcon);
    });


    setupSearch();
  } catch (error) {
    if (gameIconsContainer) {
      gameIconsContainer.innerHTML = `<p style="color: white; text-align: center;">Error loading games: ${error.message}</p>`;
    }
  }
}

function initSlideshow(top5Games) {
  const container = document.getElementById('games-slideshow');
  if (!container || !top5Games.length) return;

  container.style.display = 'block';
  container.innerHTML = '';

  const slidesNav = document.createElement('div');
  slidesNav.className = 'slides-nav';

  top5Games.forEach((game, index) => {
    const slide = document.createElement('div');
    slide.className = `slide ${index === 0 ? 'active' : ''}`;
    
    slide.innerHTML = `
      <div class="slide-content">
        <span class="slide-tag">Most Played</span>
        <h2 class="slide-title">${game.title}</h2>
        <div class="slide-plays">
          <svg width="14" height="14" fill="currentColor" viewBox="0 0 24 24" style="margin-right: 4px; opacity: 0.8;"><path d="M8 5v14l11-7z"/></svg>
          ${game.playCount.toLocaleString()} plays
        </div>

        <button class="slide-btn">Play Now</button>
      </div>
      <div class="slide-image-preview" style="background-image: url(${game.image})"></div>
    `;


    slide.querySelector('.slide-btn').onclick = () => openGameInPage(game);

    const dot = document.createElement('div');
    dot.className = `nav-dot ${index === 0 ? 'active' : ''}`;
    dot.onclick = () => showSlide(index);
    slidesNav.appendChild(dot);

    container.appendChild(slide);
  });

  container.appendChild(slidesNav);

  let currentSlide = 0;
  function showSlide(index) {
    const slides = container.querySelectorAll('.slide');
    const dots = container.querySelectorAll('.nav-dot');
    
    if (slides[currentSlide]) slides[currentSlide].classList.remove('active');
    if (dots[currentSlide]) dots[currentSlide].classList.remove('active');
    
    currentSlide = index;
    
    if (slides[currentSlide]) slides[currentSlide].classList.add('active');
    if (dots[currentSlide]) dots[currentSlide].classList.add('active');
  }

  setInterval(() => {
    showSlide((currentSlide + 1) % top5Games.length);
  }, 6000);
}


if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', loadGames);
} else {
  loadGames();
}

function checkGameHash() {
  const hash = window.location.hash;
  if (hash.startsWith('#game=')) {
    const gameTitle = decodeURIComponent(hash.substring(6));
    const game = allGames.find(g => g.title === gameTitle);
    if (game) setTimeout(() => openGameInPage(game), 500);
  }
}

window.addEventListener('hashchange', checkGameHash);
window.addEventListener('load', () => setTimeout(checkGameHash, 1000));

function setupSearch() {
  const searchInput = document.getElementById('game-search');
  if (!searchInput) return;
  searchInput.addEventListener('input', (e) => {
    const searchTerm = e.target.value.toLowerCase().trim();
    const gameIcons = document.querySelectorAll('.game-icon');
    gameIcons.forEach((icon, index) => {
      if (index === 0) { icon.style.display = 'flex'; return; }
      const title = icon.querySelector('.game-title');
      if (title) {
        icon.style.display = title.textContent.toLowerCase().includes(searchTerm) ? 'flex' : 'none';
      }
    });
  });
}
