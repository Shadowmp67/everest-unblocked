if (sessionStorage.getItem('everest_loaded')) {
    document.documentElement.classList.add('no-transition');
    const splash = document.getElementById('loading-screen');
    if (splash) splash.remove();
} else {
    const loadingScreen = document.createElement('div');
    loadingScreen.id = 'loading-screen';
    loadingScreen.innerHTML = `
        <div class="loading-spinner"></div>
        <div class="loading-text">loading everest...</div>
    `;
    document.body.insertBefore(loadingScreen, document.body.firstChild);

    function hideLoader() {
        loadingScreen.classList.add('hidden');
        setTimeout(() => {
            loadingScreen.remove();
            sessionStorage.setItem('everest_loaded', 'true');
        }, 500);
    }

    if (document.readyState === 'complete') {
        hideLoader();
    } else {
        window.addEventListener('load', hideLoader);
    }
}
