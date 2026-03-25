/* ============================================
   BAT24 — Main App Controller
   ============================================ */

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
      
      // Exit animation
      contentEl.classList.remove('page-active');
      contentEl.classList.add('page-exit');
      
      setTimeout(() => {
        // Scroll to top
        contentEl.scrollTop = 0;
        
        // Render new content
        contentEl.innerHTML = pages[page].render();
        currentPage = page;

        // Enter animation
        contentEl.classList.remove('page-exit');
        contentEl.classList.add('page-enter');
        
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            contentEl.classList.remove('page-enter');
            contentEl.classList.add('page-active');
            
            // After render callback
            if (pages[page].afterRender) {
              pages[page].afterRender(contentEl);
            }
            
            isTransitioning = false;
          });
        });
      }, 350);
    } else {
      contentEl.scrollTop = 0;
      contentEl.innerHTML = pages[page].render();
      contentEl.classList.add('page-active');
      currentPage = page;

      if (pages[page].afterRender) {
        pages[page].afterRender(contentEl);
      }
    }
  }

  return { init, navigateTo };
})();

// Boot the app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  AppController.init();
});
