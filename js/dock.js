/* ============================================
   BAT24 — Dock Navigation Controller
   ============================================ */

const DockController = (() => {
  let dockItems = [];
  let onNavigate = null;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function init(navigateCallback) {
    onNavigate = navigateCallback;
    const dock = document.getElementById('app-dock');
    dockItems = dock.querySelectorAll('.dock-item[data-page]');
    const themeToggle = document.getElementById('theme-toggle');

    // Page navigation clicks with bounce animation
    dockItems.forEach(item => {
      item.addEventListener('click', () => {
        const page = item.getAttribute('data-page');
        if (page && onNavigate) {
          if (typeof haptic === 'function') haptic(8);
          // Bounce only on desktop — iOS uses opacity flash (handled by :active CSS)
          if (window.innerWidth > 768 && !prefersReducedMotion) {
            item.classList.add('bouncing');
            setTimeout(() => item.classList.remove('bouncing'), 700);
          }
          setActive(page);
          onNavigate(page);
        }
      });
    });

    // Theme toggle with bounce
    if (themeToggle) {
      themeToggle.addEventListener('click', () => {
        if (window.innerWidth > 768 && !prefersReducedMotion) {
          themeToggle.classList.add('bouncing');
          setTimeout(() => themeToggle.classList.remove('bouncing'), 700);
        }
        ThemeController.toggle();
        
        // Sync Control Center dark mode tile
        const ccTile = document.getElementById('cc-dark-mode');
        if (ccTile) {
          const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
          ccTile.classList.toggle('cc-tile-active', isDark);
        }
      });
    }

    // Hover magnification effect — desktop only
    const dockContainer = dock.querySelector('.dock-items');
    const allItems = dockContainer.querySelectorAll('.dock-item');

    if (window.innerWidth > 768) {
      dockContainer.addEventListener('mousemove', (e) => {
        allItems.forEach((item) => {
          const rect = item.getBoundingClientRect();
          const center = rect.left + rect.width / 2;
          const distance = Math.abs(e.clientX - center);
          const maxDist = 100;
          // Smooth falloff: 1.0 at cursor center, 1.0 at maxDist edge
          const proximity = Math.max(0, 1 - distance / maxDist);
          // Ease the curve with a power function for a natural feel
          const scale = 1 + 0.55 * Math.pow(proximity, 1.8);
          const translateY = -10 * Math.pow(proximity, 1.8);
          item.style.setProperty('--dock-scale', scale);
          item.style.setProperty('--dock-ty', `${translateY}px`);
        });
      });

      dockContainer.addEventListener('mouseleave', () => {
        allItems.forEach(item => {
          item.style.setProperty('--dock-scale', 1);
          item.style.setProperty('--dock-ty', '0px');
        });
      });
    }
  }

  function setActive(page) {
    dockItems.forEach(item => {
      const itemPage = item.getAttribute('data-page');
      item.classList.toggle('active', itemPage === page);
    });
  }

  function setNowPlaying(isPlaying) {
    const aboutBtn = document.querySelector('.dock-item[data-page="about"]');
    if (!aboutBtn) return;
    if (isPlaying) {
      aboutBtn.classList.add('now-playing');
    } else {
      aboutBtn.classList.remove('now-playing');
    }
  }

  return { init, setActive, setNowPlaying };
})();
