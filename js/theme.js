/* ============================================
   BAT24 — Theme Controller
   ============================================ */

const ThemeController = (() => {
  const STORAGE_KEY = "bat24-theme";
  const html = document.documentElement;

  function getPreferred() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return saved;
    return window.matchMedia("(prefers-color-scheme: light)").matches
      ? "light"
      : "dark";
  }

  function set(theme) {
    html.setAttribute("data-theme", theme);
    localStorage.setItem(STORAGE_KEY, theme);

    // Update meta theme-color
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute(
        "content",
        theme === "dark" ? "#000000" : "#fafafa",
      );
    }
  }

  function toggle() {
    const current = html.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";

    // Add transition class for smooth switch
    html.classList.add("theme-transitioning");
    set(next);

    setTimeout(() => {
      html.classList.remove("theme-transitioning");
    }, 500);

    return next;
  }

  function updateAccentGlow(hex) {
    if (!hex || hex.length < 7) return;
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    document.documentElement.style.setProperty('--accent-glow', `rgba(${r}, ${g}, ${b}, 0.15)`);
    document.documentElement.style.setProperty('--accent-glow-soft', `rgba(${r}, ${g}, ${b}, 0.05)`);
  }

  function init() {
    set(getPreferred());
    
    // Initialize accent glow
    const savedAccent = localStorage.getItem('bat24-accent') || '#a78bfa';
    updateAccentGlow(savedAccent);

    // Listen for system preference changes
    window
      .matchMedia("(prefers-color-scheme: dark)")
      .addEventListener("change", (e) => {
        if (!localStorage.getItem(STORAGE_KEY)) {
          set(e.matches ? "dark" : "light");
        }
      });
  }

  return { init, toggle, set, getPreferred, updateAccentGlow };
})();

// Initialize theme immediately
ThemeController.init();
