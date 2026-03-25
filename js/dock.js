/* ============================================
   BAT24 — Dock Navigation Controller
   ============================================ */

const DockController = (() => {
  let dockItems = [];
  let onNavigate = null;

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
          // macOS dock bounce
          item.classList.add('bouncing');
          setTimeout(() => item.classList.remove('bouncing'), 700);
          
          setActive(page);
          onNavigate(page);
        }
      });
    });

    // Theme toggle with bounce
    if (themeToggle) {
      themeToggle.addEventListener('click', () => {
        themeToggle.classList.add('bouncing');
        setTimeout(() => themeToggle.classList.remove('bouncing'), 700);
        ThemeController.toggle();
        
        // Sync Control Center dark mode tile
        const ccTile = document.getElementById('cc-dark-mode');
        if (ccTile) {
          const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
          ccTile.classList.toggle('cc-tile-active', isDark);
        }
      });
    }

    // Hover magnification effect
    const dockContainer = dock.querySelector('.dock-items');
    const allItems = dockContainer.querySelectorAll('.dock-item');

    dockContainer.addEventListener('mousemove', (e) => {
      allItems.forEach((item, index) => {
        const rect = item.getBoundingClientRect();
        const center = rect.left + rect.width / 2;
        const distance = Math.abs(e.clientX - center);
        const maxDist = 120;

        // Remove all magnify classes
        item.classList.remove('dock-magnify-0', 'dock-magnify-1', 'dock-magnify-2');

        if (distance < 30) {
          item.classList.add('dock-magnify-2');
        } else if (distance < 60) {
          item.classList.add('dock-magnify-1');
        } else if (distance < maxDist) {
          item.classList.add('dock-magnify-0');
        }
      });
    });

    dockContainer.addEventListener('mouseleave', () => {
      allItems.forEach(item => {
        item.classList.remove('dock-magnify-0', 'dock-magnify-1', 'dock-magnify-2');
      });
    });
  }

  function setActive(page) {
    dockItems.forEach(item => {
      const itemPage = item.getAttribute('data-page');
      item.classList.toggle('active', itemPage === page);
    });
  }

  return { init, setActive };
})();
