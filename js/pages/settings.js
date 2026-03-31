/* ============================================
   BAT24 — Settings Page Renderer
   ============================================ */

const SettingsPage = (() => {
  const wallpapers = [
    'Windows_11_Light.jpg',
    'Windows_11_Dark.jpg',
    'Monterey_Light.jpg',
    'BigSur_Dark.jpg'
  ];

  function render() {
    const currentTheme = localStorage.getItem('bat24-theme') || 'dark';
    const autoWallpaper = localStorage.getItem('bat24-wallpaper-auto') !== 'false';
    const currentWallpaper = localStorage.getItem('bat24-wallpaper') || wallpapers[0];
    const currentAccent = localStorage.getItem('bat24-accent') || '#a78bfa';
    const currentFontSize = localStorage.getItem('bat24-fontsize') || '16px';

    return `
      <div class="settings-page animate-in stagger-1" style="max-width: 800px; margin: 0 auto; padding: 40px; font-family: var(--font-primary);">
        
        <div class="settings-header" style="text-align: center; margin-bottom: 40px;">
          <h1 style="font-size: 24px; font-weight: 600;">Settings</h1>
          <div style="display: flex; justify-content: center; gap: 8px; margin-top: 16px;">
            <button class="settings-tab active" data-tab="appearance" onclick="window.switchSettingsTab('appearance', this)" style="padding: 6px 16px; border-radius: 20px; background: var(--bg-glass); border: 1px solid var(--border-color); color: var(--text-primary); cursor: pointer; transition: all 0.2s;">Appearance</button>
            <button class="settings-tab" data-tab="system" onclick="window.switchSettingsTab('system', this)" style="padding: 6px 16px; border-radius: 20px; background: transparent; border: 1px solid transparent; color: var(--text-muted); cursor: pointer; transition: all 0.2s;">System</button>
            <button class="settings-tab" data-tab="about" onclick="window.switchSettingsTab('about', this)" style="padding: 6px 16px; border-radius: 20px; background: transparent; border: 1px solid transparent; color: var(--text-muted); cursor: pointer; transition: all 0.2s;">About</button>
          </div>
        </div>

        <div id="settings-tab-appearance" class="settings-tab-content active-tab" style="display:block;">
            <div class="settings-section" style="margin-bottom: 40px;">
            <h3 style="font-size: 16px; font-weight: 600; margin-bottom: 4px;">Appearance</h3>
            <p style="color: var(--text-muted); font-size: 12px; margin-bottom: 16px;">Choose your preferred theme mode</p>
            <div style="background: var(--bg-glass); border: 1px solid var(--border-color); border-radius: 12px; padding: 16px; display: flex; justify-content: space-between; align-items: center;">
                <span style="font-size: 14px;">Theme Mode</span>
                <div style="display: flex; background: rgba(0,0,0,0.1); border-radius: 8px; border: 1px solid var(--border-color); overflow: hidden;">
                <button onclick="window.setTheme('light')" class="theme-btn ${currentTheme === 'light' ? 'active-theme' : ''}" style="padding: 6px 12px; border: none; background: ${currentTheme === 'light' ? 'var(--bg-glass)' : 'transparent'}; cursor: pointer; color: ${currentTheme === 'light' ? 'var(--text-primary)' : 'var(--text-muted)'};">
                    <span class="iconify" data-icon="solar:sun-bold"></span>
                </button>
                <button onclick="window.setTheme('dark')" class="theme-btn ${currentTheme === 'dark' ? 'active-theme' : ''}" style="padding: 6px 12px; border: none; background: ${currentTheme === 'dark' ? 'var(--bg-glass)' : 'transparent'}; cursor: pointer; color: ${currentTheme === 'dark' ? 'var(--text-primary)' : 'var(--text-muted)'};">
                    <span class="iconify" data-icon="solar:moon-bold"></span>
                </button>
                </div>
            </div>
            </div>

            <div class="settings-section" style="margin-bottom: 40px;">
            <h3 style="font-size: 16px; font-weight: 600; margin-bottom: 16px;">Accent Color</h3>
            <div style="background: var(--bg-glass); border: 1px solid var(--border-color); border-radius: 12px; padding: 16px;">
                <div style="display: flex; gap: 12px; flex-wrap: wrap;">
                ${['#f59e0b', '#ef4444', '#3b82f6', '#10b981', '#8b5cf6', '#ec4899', '#14b8a6'].map(color => `
                    <button onclick="window.setAccentColor('${color}')" style="width: 32px; height: 32px; border-radius: 50%; background: ${color}; border: 2px solid ${currentAccent === color ? '#ffffff' : 'transparent'}; cursor: pointer; transform: scale(${currentAccent === color ? '1.1' : '1'}); transition: all 0.2s;"></button>
                `).join('')}
                <input type="color" id="custom-accent" value="${currentAccent}" onchange="window.setAccentColor(this.value)" style="width: 32px; height: 32px; border: none; background: transparent; cursor: pointer;" title="Custom Color">
                </div>
            </div>
            </div>

            <div class="settings-section" style="margin-bottom: 40px;">
            <h3 style="font-size: 16px; font-weight: 600; margin-bottom: 16px;">Typography & Layout</h3>
            <div style="background: var(--bg-glass); border: 1px solid var(--border-color); border-radius: 12px; overflow: hidden;">
                <div style="padding: 16px; display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--border-color);">
                <span style="font-size: 14px;">Font Size</span>
                <select onchange="window.setFontSize(this.value)" style="background: var(--bg-surface); color: var(--text-primary); border: 1px solid var(--border-color); border-radius: 6px; padding: 4px 8px; outline: none; cursor: pointer;">
                    <option value="12px" ${currentFontSize === '12px' ? 'selected' : ''}>Compact (12px)</option>
                    <option value="14px" ${currentFontSize === '14px' ? 'selected' : ''}>Normal (14px)</option>
                    <option value="16px" ${currentFontSize === '16px' ? 'selected' : ''}>Comfortable (16px)</option>
                    <option value="18px" ${currentFontSize === '18px' ? 'selected' : ''}>Large (18px)</option>
                </select>
                </div>
            </div>
            </div>

            <div class="settings-section" style="margin-bottom: 40px;">
            <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 16px;">
                <h3 style="font-size: 16px; font-weight: 600;">Wallpaper</h3>
                <span style="font-size: 10px; background: rgba(255,255,255,0.1); padding: 2px 6px; border-radius: 4px;">Desktop</span>
            </div>
            
            <div style="background: var(--bg-glass); border: 1px solid var(--border-color); border-radius: 12px; padding: 16px;">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;">
                <span style="font-size: 14px;">Auto-rotate every 30s</span>
                <label style="position: relative; display: inline-block; width: 44px; height: 24px;">
                    <input type="checkbox" id="auto-wallpaper-toggle" onchange="window.toggleAutoWallpaper(this.checked)" ${autoWallpaper ? 'checked' : ''} style="opacity: 0; width: 0; height: 0;">
                    <span class="slider" style="position: absolute; cursor: pointer; top: 0; left: 0; right: 0; bottom: 0; background-color: ${autoWallpaper ? 'var(--accent-primary)' : 'rgba(255,255,255,0.1)'}; transition: .4s; border-radius: 34px;">
                    <span style="position: absolute; content: ''; height: 18px; width: 18px; left: 3px; bottom: 3px; background-color: white; transition: .4s; border-radius: 50%; transform: ${autoWallpaper ? 'translateX(20px)' : 'translateX(0)'};"></span>
                    </span>
                </label>
                </div>
                
                <div style="display: flex; gap: 12px; overflow-x: auto; padding-bottom: 8px; align-items: center;">
                ${wallpapers.map(wp => `
                    <div onclick="window.setWallpaper('${wp}')" style="min-width: 80px; width: 80px; height: 50px; border-radius: 8px; background: url('public/Wallpaper/${encodeURIComponent(wp).replace(/'/g, "%27")}') center/cover; cursor: pointer; border: 2px solid ${(!autoWallpaper && currentWallpaper === wp) ? 'var(--accent-primary)' : 'transparent'}; flex-shrink: 0; opacity: ${(!autoWallpaper && currentWallpaper === wp) ? '1' : '0.6'}; transition: all 0.2s;"></div>
                `).join('')}
                </div>
            </div>
            </div>
        </div> <!-- End appearance tab -->

        <div id="settings-tab-system" class="settings-tab-content" style="display:none;">
          <div class="settings-section" style="margin-bottom: 40px; text-align: center; padding: 60px 40px; background: var(--bg-glass); border: 1px solid var(--border-color); border-radius: 12px;">
            <span class="iconify" data-icon="solar:cpu-bolt-bold-duotone" data-width="48" style="color: var(--text-muted); margin-bottom: 24px;"></span>
            <h3 style="font-size: 18px; font-weight: 600; margin-bottom: 12px;">System Configuration</h3>
            <p style="color: var(--text-muted); font-size: 14px; max-width: 400px; margin: 0 auto;">Advanced system parameters are automated via the BAT24 kernel. No manual overrides are mapped at this time.</p>
          </div>
        </div>

        <div id="settings-tab-about" class="settings-tab-content" style="display:none;">
          <div class="settings-section" style="margin-bottom: 40px; text-align: center; padding: 60px 40px; background: var(--bg-glass); border: 1px solid var(--border-color); border-radius: 12px;">
            <div style="width: 80px; height: 80px; border-radius: 20px; background: rgba(255,255,255,0.05); border: 1px solid var(--border-color); display: flex; align-items: center; justify-content: center; margin: 0 auto 24px;">
              <span class="iconify" data-icon="solar:apple-bold" data-width="40" style="color: var(--text-primary)"></span>
            </div>
            <h3 style="font-size: 24px; font-weight: 600; margin-bottom: 8px;">BAT24 OS</h3>
            <p style="color: var(--text-muted); font-size: 14px; margin-bottom: 24px;">Version 1.0 (Build 2026)</p>
            <p style="color: var(--text-secondary); font-size: 14px; max-width: 400px; margin: 0 auto; line-height: 1.6;">
              A custom unified environment explicitly built for bridging product execution with technical automation.
            </p>
          </div>
        </div>

      </div>
    `;
  }

  function afterRender(container) {
    if (window.Iconify) {
      window.Iconify.scan(container);
    }
  }

  // Define tab switching globally
  window.switchSettingsTab = function(tabId, btnElement) {
    document.querySelectorAll('.settings-tab').forEach(b => {
      b.style.background = 'transparent';
      b.style.borderColor = 'transparent';
      b.style.color = 'var(--text-muted)';
      b.classList.remove('active');
    });
    btnElement.style.background = 'var(--bg-glass)';
    btnElement.style.borderColor = 'var(--border-color)';
    btnElement.style.color = 'var(--text-primary)';
    btnElement.classList.add('active');
    
    document.querySelectorAll('.settings-tab-content').forEach(c => {
      c.style.display = 'none';
      c.classList.remove('active-tab');
    });
    
    const target = document.getElementById('settings-tab-' + tabId);
    if(target) {
      target.style.display = 'block';
      target.classList.add('active-tab');
    }
  };

  function refreshUI() {
    const container = document.getElementById('page-content');
    if (container) {
      container.innerHTML = SettingsPage.render();
      SettingsPage.afterRender(container);
    }
  }

  // Exposed functions for inline event handlers directly mapped to window
  window.setTheme = function(theme) {
    if(typeof ThemeController !== 'undefined') {
      if(ThemeController.getPreferred() !== theme && (theme === 'light' || theme === 'dark')) {
        ThemeController.set(theme);
        refreshUI();
      }
    }
  };

  window.setAccentColor = function(color) {
    document.documentElement.style.setProperty('--accent-primary', color);
    localStorage.setItem('bat24-accent', color);
    if (typeof ThemeController !== 'undefined' && ThemeController.updateAccentGlow) {
      ThemeController.updateAccentGlow(color);
    }
    refreshUI();
  };

  window.setFontSize = function(size) {
    document.documentElement.style.setProperty('--fs-md', size);
    // Relative scale calculations
    const numSize = parseInt(size);
    document.documentElement.style.setProperty('--fs-sm', (numSize - 2) + 'px');
    document.documentElement.style.setProperty('--fs-lg', (numSize + 2) + 'px');
    document.documentElement.style.setProperty('--fs-xl', (numSize + 4) + 'px');
    localStorage.setItem('bat24-fontsize', size);
    refreshUI();
  };

  window.toggleAutoWallpaper = function(isEnabled) {
    localStorage.setItem('bat24-wallpaper-auto', isEnabled);
    if (isEnabled && window.startWallpaperRotation) {
      window.startWallpaperRotation();
    } else if (!isEnabled && window.stopWallpaperRotation) {
      window.stopWallpaperRotation();
    }
    refreshUI();
  };

  window.setWallpaper = function(wp) {
    localStorage.setItem('bat24-wallpaper', wp);
    localStorage.setItem('bat24-wallpaper-auto', 'false'); // Disable auto specifically when manually choosing
    if(window.stopWallpaperRotation) window.stopWallpaperRotation();
    if(window.applyWallpaper) window.applyWallpaper(wp);
    refreshUI();
  };

  return { render, afterRender };
})();
