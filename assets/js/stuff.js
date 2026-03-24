function search(input) {
  let template = "https://duckduckgo.com/?ia=web&origin=funnel_home_website&t=h_&q=%s";
  try { return new URL(input).toString(); } catch (err) {}
  try {
    let url = new URL(`http://${input}`);
    if (url.hostname.includes(".")) return url.toString();
  } catch (err) {}
  return template.replace("%s", encodeURIComponent(input));
}

document.addEventListener('DOMContentLoaded', () => {
    const browserShell = document.getElementById("proxy-browser-shell");
    const iframe = document.getElementById("iframe");
    const browserBack = document.getElementById("browser-back");
    const browserForward = document.getElementById("browser-forward");
    const browserReload = document.getElementById("browser-reload");
    const urlBar = document.getElementById("browser-url-bar");

    if (browserBack) browserBack.onclick = () => {
      if (iframe) iframe.contentWindow.history.back();
    };

    if (browserForward) browserForward.onclick = () => {
      if (iframe) iframe.contentWindow.history.forward();
    };

    if (browserReload) browserReload.onclick = () => {
      if (iframe) iframe.contentWindow.location.reload();
    };

    if (urlBar && iframe) {
      iframe.addEventListener('load', () => {
          try {
              const rawUrl = iframe.contentWindow.location.hash.replace('#', '') || iframe.src;
              let cleanUrl = rawUrl.includes('#') ? rawUrl.split('#')[1] : (rawUrl.startsWith('embed.html') ? rawUrl.split('#')[1] || rawUrl : rawUrl);
              urlBar.value = cleanUrl;
          } catch(e) {}
      });
      
      urlBar.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          const rawUrl = urlBar.value;
          const fixedUrl = "embed.html#" + search(rawUrl);
          if (iframe) {
             const parent = iframe.parentNode;
             parent.removeChild(iframe);
             iframe.src = fixedUrl;
             parent.appendChild(iframe);
          }
        }
      });
    }

    const browserHome = document.getElementById("browser-home");
    if (browserHome) {
        browserHome.addEventListener('click', () => {
            if (browserShell) browserShell.style.display = 'none';
            document.body.classList.remove('browser-active');
            if (iframe) iframe.src = 'about:blank';
        });
    }

    const searchForm = document.getElementById("idk");
    if (searchForm) {
      searchForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const rawUrl = document.getElementById("url").value;
        const fixedUrl = "embed.html#" + search(rawUrl);
        if (browserShell) {
            browserShell.style.display = 'flex';
        }
        document.body.classList.add("browser-active");
        if (iframe) {
             const parent = iframe.parentNode;
             parent.removeChild(iframe);
             iframe.src = fixedUrl;
             parent.appendChild(iframe);
        }
        if (urlBar) {
            urlBar.value = search(rawUrl);
        }
      });
    }

    const urlParams = new URLSearchParams(window.location.search);
    const urlParamVal = urlParams.get('url');
    if (urlParamVal) {
      const proxy = localStorage.getItem('selectedProxy') || 'uv';
      const prefix = proxy === 'scramjet' ? '/root/' : '/service/';
      if (browserShell) browserShell.style.display = 'flex';
      document.body.classList.add("browser-active");
      if (iframe) {
             const parent = iframe.parentNode;
             parent.removeChild(iframe);
             iframe.src = `embed.html#${prefix}${urlParamVal}`;
             parent.appendChild(iframe);
      }
    }
});
