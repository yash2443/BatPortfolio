/* ============================================
   BAT24 — macOS Desktop Controller
   ============================================ */

const MacOSController = (() => {
  // Spotlight search data
  const baseSearchItems = [
    { title: 'Home', subtitle: 'Main page', icon: 'solar:home-2-bold-duotone', page: 'home', key: '1' },
    { title: 'About', subtitle: 'Bio, skills & timeline', icon: 'solar:user-bold-duotone', page: 'about', key: '2' },
    { title: 'Work', subtitle: 'Selected projects', icon: 'solar:case-round-bold-duotone', page: 'work', key: '3' },
    { title: 'Resources', subtitle: 'Tools & Assets directory', icon: 'solar:bookmark-square-bold-duotone', page: 'resources', key: '4' },
    { title: 'Toggle Theme', subtitle: 'Switch dark/light mode', icon: 'solar:moon-bold-duotone', action: 'theme' },
    { title: 'Yash Gupta', subtitle: 'Product Operations & Technical Strategist', icon: 'solar:user-heart-bold-duotone', page: 'about' },
    { title: 'Product Operations', subtitle: 'Skill — About page', icon: 'solar:user-speak-bold-duotone', page: 'about' },
    { title: 'ET Masterclass', subtitle: 'Project — Work page', icon: 'solar:suitcase-bold-duotone', page: 'work' },
    { title: 'FIBRE Calculator', subtitle: 'Project — Work page', icon: 'solar:calculator-bold-duotone', page: 'work' },
    { title: 'Workspace Automations', subtitle: 'Experiment — Resources', icon: 'solar:document-add-bold-duotone', page: 'resources' },
    { title: 'Resume', subtitle: 'Download resume — About page', icon: 'solar:document-text-bold', page: 'about' },
  ];

  let searchItems = [...baseSearchItems];

  function buildSearchIndex() {
    searchItems = [...baseSearchItems];
    
    // Add Projects
    if (typeof WorkPage !== 'undefined' && WorkPage.getProjects) {
       const projects = WorkPage.getProjects();
       projects.forEach(p => {
         searchItems.push({
           title: p.title,
           subtitle: "Project — Work page",
           icon: p.icon || 'solar:folder-with-files-bold-duotone',
           action: () => { AppController.navigateTo('work'); setTimeout(() => { if(typeof WorkPage.openProject === 'function') WorkPage.openProject(p.id); }, 150); },
           tags: p.tags ? p.tags.join(' ') : '',
           description: p.description
         });
       });
    }

    // Add Resources
    if (typeof ResourcesPage !== 'undefined' && ResourcesPage.getResources) {
       const res = ResourcesPage.getResources();
       res.forEach(r => {
         searchItems.push({
           title: r.title,
           subtitle: "Resource — Resources page",
           icon: 'solar:bookmark-bold-duotone',
           action: () => { AppController.navigateTo('resources'); },
           tags: r.tags ? r.tags.join(' ') : '',
           description: r.desc
         });
       });
    }
  }

  let selectedIndex = 0;
  let isWindowMaximized = false;

  function init() {
    buildSearchIndex();
    initClock();
    initSpotlight();
    initControlCenter();
    initTrafficLights();
    initWallpaper();
    initSettingsOnLoad();
    initShortcutsOverlay();
  }

  // --- Settings Init ---
  function initSettingsOnLoad() {
    // Apply accent color
    const savedAccent = localStorage.getItem('bat24-accent');
    if(savedAccent) {
      document.documentElement.style.setProperty('--accent-primary', savedAccent);
    }
    // Apply Font Size
    const savedFontSize = localStorage.getItem('bat24-fontsize');
    if(savedFontSize) {
      document.documentElement.style.setProperty('--fs-md', savedFontSize);
      const numSize = parseInt(savedFontSize);
      document.documentElement.style.setProperty('--fs-sm', (numSize - 2) + 'px');
      document.documentElement.style.setProperty('--fs-lg', (numSize + 2) + 'px');
      document.documentElement.style.setProperty('--fs-xl', (numSize + 4) + 'px');
    }
  }

  // --- Wallpaper Logic ---
  const wallpapers = [
    'Windows_11_Light.jpg',
    'Windows_11_Dark.jpg',
    'Monterey_Light.jpg',
    'BigSur_Dark.jpg'
  ];
  let wallpaperInterval = null;

  function applyWallpaper(wp) {
    const el = document.querySelector('.macos-wallpaper');
    if (el) {
      el.style.transition = 'background-image 1s ease-in-out';
      
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      const mobileBg = isDark 
        ? "url('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop')" 
        : "url('https://images.unsplash.com/photo-1579546929518-9e396f3cc809?q=80&w=800&auto=format&fit=crop')";
        
      el.style.setProperty('--desktop-bg', `url('public/Wallpaper/${encodeURIComponent(wp).replace(/'/g, "%27")}')`);
      el.style.setProperty('--mobile-bg', mobileBg);
      el.style.backgroundImage = 'var(--current-bg)';
    }
  }

  function startWallpaperRotation() {
    // Automation disabled as requested!
    stopWallpaperRotation();
  }

  function stopWallpaperRotation() {
    if (wallpaperInterval) clearInterval(wallpaperInterval);
    wallpaperInterval = null;
  }

  window.applyWallpaper = applyWallpaper;
  window.startWallpaperRotation = startWallpaperRotation;
  window.stopWallpaperRotation = stopWallpaperRotation;
  
  window.nextWallpaper = function() {
    const currentBg = localStorage.getItem('bat24-wallpaper') || wallpapers[0];
    let idx = wallpapers.indexOf(currentBg);
    if (idx === -1) idx = 0;
    const nextIdx = (idx + 1) % wallpapers.length;
    const nextBg = wallpapers[nextIdx];
    applyWallpaper(nextBg);
    localStorage.setItem('bat24-wallpaper', nextBg);
    localStorage.setItem('bat24-wallpaper-auto', 'false');
  };

  function initWallpaper() {
    const savedBg = localStorage.getItem('bat24-wallpaper') || wallpapers[0];
    // Validate that the saved wallpaper still exists in our list
    if (!wallpapers.includes(savedBg)) {
      const fallback = wallpapers[0];
      localStorage.setItem('bat24-wallpaper', fallback);
      applyWallpaper(fallback);
    } else {
      applyWallpaper(savedBg);
    }
  }

  // --- Live Clock ---
  function initClock() {
    const clockEl = document.getElementById('menubar-clock');
    if (!clockEl) return;

    function updateClock() {
      const now = new Date();
      const options = { weekday: 'short', month: 'short', day: 'numeric' };
      const date = now.toLocaleDateString('en-US', options);
      const time = now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });
      clockEl.textContent = `${date}  ${time}`;
    }

    updateClock();
    setInterval(updateClock, 1000);
  }

  // --- Spotlight Search ---
  function initSpotlight() {
    const overlay = document.getElementById('spotlight-overlay');
    const input = document.getElementById('spotlight-input');
    const results = document.getElementById('spotlight-results');
    const spotlightBtn = document.getElementById('spotlight-btn');

    if (!overlay || !input || !results) return;

    function openSpotlight() {
      overlay.classList.add('active');
      input.value = '';
      selectedIndex = 0;
      renderResults(searchItems, '');
      setTimeout(() => input.focus(), 100);
    }

    function closeSpotlight() {
      overlay.classList.remove('active');
      input.blur();
    }

    if (spotlightBtn) {
      spotlightBtn.addEventListener('click', openSpotlight);
    }

    document.addEventListener('keydown', (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (overlay.classList.contains('active')) {
          closeSpotlight();
        } else {
          openSpotlight();
        }
      }
      if (e.key === 'Escape' && overlay.classList.contains('active')) {
        closeSpotlight();
      }
    });

    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closeSpotlight();
    });

    input.addEventListener('input', () => {
      const query = input.value.toLowerCase().trim();
      if (!query) {
        renderResults(searchItems, '');
        return;
      }
      const filtered = searchItems.filter(item => {
        const t = item.title.toLowerCase();
        const s = item.subtitle ? item.subtitle.toLowerCase() : '';
        const tags = item.tags ? item.tags.toLowerCase() : '';
        const desc = item.description ? item.description.toLowerCase() : '';
        return t.includes(query) || s.includes(query) || tags.includes(query) || desc.includes(query);
      });
      selectedIndex = 0;
      renderResults(filtered, query);
    });

    input.addEventListener('keydown', (e) => {
      const items = results.querySelectorAll('.spotlight-result-item');
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        selectedIndex = Math.min(selectedIndex + 1, items.length - 1);
        updateSelection(items);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        selectedIndex = Math.max(selectedIndex - 1, 0);
        updateSelection(items);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (items[selectedIndex]) items[selectedIndex].click();
      }
    });

    function renderResults(items, currentQuery = '') {
      function highlight(text, q) {
        if (!text || !q) return text || '';
        const idx = text.toLowerCase().indexOf(q.toLowerCase());
        if (idx === -1) return text;
        return text.substring(0, idx) + '<mark style="background: var(--accent-primary); color: #000; border-radius: 2px; padding: 0 2px;">' + text.substring(idx, idx + q.length) + '</mark>' + text.substring(idx + q.length);
      }

      if (items.length === 0) {
        results.innerHTML = `
          <div style="padding: 40px 18px; text-align: center; color: var(--text-muted); font-size: 14px;">
            No results found
          </div>`;
        return;
      }
      results.innerHTML = items.map((item, i) => `
        <div class="spotlight-result-item ${i === selectedIndex ? 'selected' : ''}" data-index="${i}">
          <div class="spotlight-result-icon">
            <span class="iconify" data-icon="${item.icon}" data-width="18"></span>
          </div>
          <div class="spotlight-result-text">
            <div class="spotlight-result-title">${highlight(item.title, currentQuery)}</div>
            <div class="spotlight-result-subtitle">${highlight(item.subtitle, currentQuery)}</div>
          </div>
          ${item.key ? `<span class="spotlight-result-key">⌘${item.key}</span>` : ''}
        </div>
      `).join('');

      if (window.Iconify) window.Iconify.scan(results);

      results.querySelectorAll('.spotlight-result-item').forEach((el, i) => {
        el.addEventListener('click', () => {
          const item = items[i];
          closeSpotlight();
          if (item.action === 'theme') {
            ThemeController.toggle();
          } else if (typeof item.action === 'function') {
            item.action();
          } else if (item.page && typeof AppController !== 'undefined') {
            AppController.navigateTo(item.page);
          }
        });
      });
    }

    function updateSelection(items) {
      items.forEach((el, i) => {
        el.classList.toggle('selected', i === selectedIndex);
      });
      if (items[selectedIndex]) {
        items[selectedIndex].scrollIntoView({ block: 'nearest' });
      }
    }
    // Change 6: Keep spotlight above keyboard on mobile
    if (window.visualViewport) {
      window.visualViewport.addEventListener('resize', () => {
        if (overlay.classList.contains('active') && window.innerWidth <= 768) {
          const keyboardHeight = window.innerHeight - window.visualViewport.height;
          const container = overlay.querySelector('.spotlight-container');
          if (container) {
            container.style.paddingBottom = `${keyboardHeight + 8}px`;
          }
        }
      });
    }
  }

  // --- Control Center ---
  function initControlCenter() {
    const ccBtn = document.getElementById('control-center-btn');
    const cc = document.getElementById('control-center');
    const darkModeTile = document.getElementById('cc-dark-mode');

    if (!ccBtn || !cc) return;

    ccBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      cc.classList.toggle('active');
    });

    document.addEventListener('click', (e) => {
      if (!cc.contains(e.target) && e.target !== ccBtn) {
        cc.classList.remove('active');
      }
    });

    if (darkModeTile) {
      darkModeTile.addEventListener('click', () => {
        ThemeController.toggle();
        darkModeTile.classList.toggle('cc-tile-active');
      });
    }
  }

  // --- Traffic Lights ---
  function initTrafficLights() {
    // Traffic lights are desktop-only — no-op on mobile
    if (window.innerWidth <= 768) return;

    const closeBtn = document.getElementById('tl-close-btn');
    const minimizeBtn = document.getElementById('tl-minimize-btn');
    const maximizeBtn = document.getElementById('tl-maximize-btn');
    const win = document.getElementById('app');

    if (!win) return;

    // ---- CLOSE → go home ----
    if (closeBtn) {
      closeBtn.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
        if (typeof AppController !== 'undefined') {
          AppController.navigateTo('home');
        }
      }, true);
    }

    // ---- MINIMIZE → animate then go home ----
    if (minimizeBtn) {
      minimizeBtn.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
        const win = document.getElementById('app');
        if (!win) return;
        win.classList.add('window-minimized');
        setTimeout(() => {
          win.classList.remove('window-minimized');
          win.classList.remove('window-closed');
          if (typeof AppController !== 'undefined') {
            AppController.navigateTo('home');
          }
        }, 500);
      }, true);
    }

    // ---- MAXIMIZE → toggle fullscreen ----
    if (maximizeBtn) {
      maximizeBtn.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
        isWindowMaximized = !isWindowMaximized;
        win.classList.toggle('window-maximized', isWindowMaximized);
      }, true);
    }
  }

  // --- Update window title when page changes ---
  function updateWindowTitle(pageName) {
    const titleText = document.getElementById('window-title-text');
    const titleIcon = document.getElementById('window-title-iconify');
    if (!titleText) return;

    const titles = {
      home: { text: 'Home', icon: 'solar:home-2-bold-duotone' },
      about: { text: 'About', icon: 'solar:user-bold-duotone' },
      work: { text: 'Work', icon: 'solar:case-round-bold-duotone' },
      resources: { text: 'Resources', icon: 'solar:bookmark-square-bold-duotone' },
    };

    const info = titles[pageName] || titles.home;
    titleText.textContent = info.text;
    if (titleIcon) {
      titleIcon.setAttribute('data-icon', info.icon);
      if (window.Iconify) window.Iconify.scan(titleIcon.parentElement);
    }
  }

  return { init, updateWindowTitle };
})();

// Shortcuts overlay function — defined inside the IIFE-adjacent scope
(function() {
  const _origInit = MacOSController.init;
  // initShortcutsOverlay is called from init() above
})();

function initShortcutsOverlay() {
  const overlay = document.getElementById('shortcuts-overlay');
  const btn = document.getElementById('shortcuts-btn');
  if (!overlay) return;

  function open() { overlay.classList.add('active'); }
  function close() { overlay.classList.remove('active'); }

  if (btn) btn.addEventListener('click', open);
  overlay.addEventListener('click', (e) => { if (e.target === overlay) close(); });

  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key === '/') {
      e.preventDefault();
      overlay.classList.contains('active') ? close() : open();
    }
    if (e.key === 'Escape' && overlay.classList.contains('active')) {
      close();
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  MacOSController.init();
});
