/* ============================================
   BAT24 — Main App Controller
   ============================================ */

// Haptic feedback helper — gracefully no-ops where not supported
function haptic(pattern = 10) {
  if (navigator.vibrate && window.innerWidth <= 768) {
    navigator.vibrate(pattern);
  }
}
window.haptic = haptic;

const AppController = (() => {
  const pages = {
    home: HomePage,
    about: AboutPage,
    work: WorkPage,
    resources: (typeof ResourcesPage !== 'undefined' ? ResourcesPage : undefined),
    settings: (typeof SettingsPage !== 'undefined' ? SettingsPage : undefined)
  };

  let currentPage = 'home';
  let contentEl = null;
  let isTransitioning = false;

  function init() {
    contentEl = document.getElementById('page-content');

    // Initialize dock with navigation callback
    DockController.init(navigateTo);

    // Handle browser back/forward
    window.addEventListener('popstate', (e) => {
      const page = e.state?.page || 'home';
      _renderPage(page, false);
      DockController.setActive(page);
    });

    // Handle keyboard navigation
    document.addEventListener('keydown', (e) => {
      // Escape to close modals
      if (e.key === 'Escape') {
        const modal = document.querySelector('.project-modal-backdrop.active');
        if (modal) modal.classList.remove('active');
      }

      // Number keys for quick navigation
      const pageMap = { '1': 'home', '2': 'about', '3': 'work', '4': 'resources', '5': 'settings' };
      if (pageMap[e.key] && !e.ctrlKey && !e.metaKey && !e.altKey) {
        const activeEl = document.activeElement;
        if (activeEl.tagName === 'INPUT' || activeEl.tagName === 'TEXTAREA') return;
        navigateTo(pageMap[e.key]);
      }
    });

    // Check URL hash for deep linking
    const hash = window.location.hash.replace('#', '');
    const initialPage = hash && pages[hash] ? hash : 'home';
    
    // Set initial page in history
    history.replaceState({ page: initialPage }, '', `#${initialPage}`);
    
    // Render initial page
    _renderPage(initialPage, false);
    DockController.setActive(initialPage);

    // Update macOS window title
    if (typeof MacOSController !== 'undefined') {
      MacOSController.updateWindowTitle(initialPage);
    }
  }

  function navigateTo(page) {
    if (page === currentPage || isTransitioning) return;
    if (!pages[page]) return;

    // Update URL
    history.pushState({ page }, '', `#${page}`);
    DockController.setActive(page);
    _renderPage(page, true);

    // Update macOS window title
    if (typeof MacOSController !== 'undefined') {
      MacOSController.updateWindowTitle(page);
    }
  }

  function _renderPage(page, animate = true) {
    if (!pages[page] || !contentEl) return;

    if (animate) {
      isTransitioning = true;

      // Cleanup outgoing page
      if (pages[currentPage] && typeof pages[currentPage].cleanup === 'function') {
        try { pages[currentPage].cleanup(); } catch(e) {}
      }
      // Stop any playing audio
      if (window.YTPlayerManager) {
        try { window.YTPlayerManager.stop(); } catch(e) {}
      }

      // Progressive enhancement: use View Transition API if available
      if (document.startViewTransition) {
        contentEl.classList.remove('page-active');
        const transition = document.startViewTransition(() => {
          contentEl.scrollTop = 0;
          contentEl.innerHTML = pages[page].render();
          currentPage = page;
        });
        transition.finished.then(() => {
          contentEl.classList.add('page-active');
          try {
            if (pages[page].afterRender) pages[page].afterRender(contentEl);
          } catch(e) {
            console.warn('BAT24: afterRender error', e);
          } finally {
            isTransitioning = false;
          }
        });
      } else {
        // Fallback: existing animation
        contentEl.classList.remove('page-active');
        contentEl.classList.add('page-exit');

        setTimeout(() => {
          contentEl.scrollTop = 0;
          contentEl.innerHTML = pages[page].render();
          currentPage = page;

          contentEl.classList.remove('page-exit');
          contentEl.classList.add('page-enter');

          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              contentEl.classList.remove('page-enter');
              contentEl.classList.add('page-active');
              try {
                if (pages[page].afterRender) pages[page].afterRender(contentEl);
              } catch(e) {
                console.warn('BAT24: afterRender error', e);
              } finally {
                isTransitioning = false;
              }
            });
          });
        }, 350);
      }
    } else {
      // Cleanup outgoing page
      if (pages[currentPage] && typeof pages[currentPage].cleanup === 'function') {
        try { pages[currentPage].cleanup(); } catch(e) {}
      }
      // Stop any playing audio
      if (window.YTPlayerManager) {
        try { window.YTPlayerManager.stop(); } catch(e) {}
      }

      contentEl.scrollTop = 0;
      contentEl.innerHTML = pages[page].render();
      contentEl.classList.add('page-active');
      currentPage = page;

      try {
        if (pages[page].afterRender) {
          pages[page].afterRender(contentEl);
        }
      } catch(e) {
        console.warn('BAT24: afterRender error', e);
      }
    }
  }

  return { init, navigateTo };
})();

// Boot the app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  AppController.init();
});

/* ============================================
   BAT24 — Toast Notification Manager
   ============================================ */
window.BAT24Toast = (() => {
  let container = null;

  function getContainer() {
    if (!container) {
      container = document.createElement('div');
      container.id = 'bat24-toast-container';
      container.style.cssText = `
        position: fixed;
        bottom: 90px;
        left: 50%;
        transform: translateX(-50%);
        z-index: 9999;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 8px;
        pointer-events: none;
      `;
      document.body.appendChild(container);
    }
    return container;
  }

  function show(message, options = {}) {
    const { duration = 2800, icon = null } = options;
    const c = getContainer();

    const toast = document.createElement('div');
    toast.style.cssText = `
      background: var(--bg-tertiary);
      color: var(--text-primary);
      border: 1px solid var(--border-color);
      border-radius: 20px;
      padding: 10px 18px;
      font-family: var(--font-primary);
      font-size: 13px;
      font-weight: 500;
      display: flex;
      align-items: center;
      gap: 8px;
      box-shadow: 0 8px 24px rgba(0,0,0,0.4);
      opacity: 0;
      transform: translateY(8px) scale(0.96);
      transition: opacity 0.2s ease, transform 0.2s ease;
      pointer-events: none;
      white-space: nowrap;
      backdrop-filter: blur(20px);
      -webkit-backdrop-filter: blur(20px);
    `;

    if (icon) {
      const iconEl = document.createElement('span');
      iconEl.className = 'iconify';
      iconEl.setAttribute('data-icon', icon);
      iconEl.setAttribute('data-width', '16');
      toast.appendChild(iconEl);
      if (window.Iconify) window.Iconify.scan(toast);
    }

    const text = document.createElement('span');
    text.textContent = message;
    toast.appendChild(text);
    c.appendChild(toast);

    // Animate in
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        toast.style.opacity = '1';
        toast.style.transform = 'translateY(0) scale(1)';
      });
    });

    // Animate out
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(4px) scale(0.97)';
      setTimeout(() => {
        if (toast.parentNode) toast.parentNode.removeChild(toast);
      }, 220);
    }, duration);
  }

  return { show };
})();
