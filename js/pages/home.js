/* ============================================
   BAT24 — Home Page Renderer
   ============================================ */

const HomePage = (() => {
  // Load saved notes from localStorage
  function getSavedNotes() {
    try {
      return localStorage.getItem('bat24-sticky-notes') || '';
    } catch (_) {
      return '';
    }
  }

  // Load/save free-form widget positions
  function getSavedPositions() {
    try {
      const saved = localStorage.getItem('bat24-widget-positions');
      return saved ? JSON.parse(saved) : null;
    } catch (_) {
      return null;
    }
  }

  function savePositions(positions) {
    try {
      localStorage.setItem('bat24-widget-positions', JSON.stringify(positions));
    } catch (_) { }
  }

  function render() {
    return `
      <div class="home-bento animate-in stagger-1" id="home-bento-grid">
        <div class="bento-col bento-col-main">
          
          <div class="bento-widget profile-widget" data-widget-id="profile-widget">
            <div class="drag-handle"><span class="iconify" data-icon="solar:hamburger-menu-linear" data-width="16"></span></div>
            <div class="profile-header"></div>
            <div class="profile-content">
              <div class="profile-avatar-wrap">
                <img src="https://api.dicebear.com/7.x/notionists-neutral/svg?seed=yash&backgroundColor=f59e0b&radius=50" alt="Yash Gupta" class="profile-avatar" />
              </div>
              <div class="profile-info">
                <div class="profile-name">
                  Yash Gupta <span class="profile-badge">BAT24</span>
                </div>
                <div class="profile-title">Product Operations & Technical Strategist</div>
                <div class="profile-desc">
                  Blending product execution with technical automation. I build seamless post-payment user journeys and automated operational systems that are scalable, systematic, and user-centric.
                </div>
                <div class="profile-meta">
                  <span><span class="iconify" data-icon="solar:map-point-bold"></span> Delhi NCR</span>
                  <span><span class="iconify" data-icon="solar:case-bold"></span> Times Internet</span>
                </div>
              </div>
              <div class="profile-actions">
                <button class="btn-chat" onclick="AppController.navigateTo('about')">
                  <span class="iconify" data-icon="solar:chat-round-dots-bold"></span> Let's chat
                </button>
                <a href="https://linkedin.com" target="_blank" class="btn-linkedin">
                  in LinkedIn
                </a>
              </div>
            </div>
          </div>
          
          <div class="bento-row">
            <div class="bento-widget portfolio-widget" data-widget-id="portfolio-widget" data-nav-target="work">
              <div class="drag-handle"><span class="iconify" data-icon="solar:hamburger-menu-linear" data-width="16"></span></div>
              <div class="portfolio-image">
                <img src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=300&auto=format&fit=crop" />
              </div>
              <div class="portfolio-action">
                View Portfolio <span class="iconify" data-icon="solar:arrow-right-outline"></span>
              </div>
            </div>
            <div class="bento-widget listening-widget" data-widget-id="listening-widget">
              <div class="drag-handle"><span class="iconify" data-icon="solar:hamburger-menu-linear" data-width="16"></span></div>
              <div class="widget-header">
                <span class="widget-label"><span class="iconify" data-icon="solar:headphones-round-bold"></span> LISTENING</span>
                <span class="iconify close-icon" data-icon="solar:close-circle-outline"></span>
              </div>
              <div class="listening-content" id="home-listening">
                 <div class="album-art" style="background: url('public/Song Covers/The Weeknd - After Hours.jpg') center/cover;"></div>
                 <div class="track-info">
                   <div class="track-name">After Hours</div>
                   <div class="track-artist">The Weeknd</div>
                   <button class="btn-listen" onclick="window.toggleHomeYTPlay(event, this, 'ygTZZpVkmKg', 120)">
                     <span class="btn-text">Listen</span> 
                     <span class="iconify play-icon" data-icon="solar:play-circle-bold"></span>
                     <span class="iconify pause-icon" data-icon="solar:pause-circle-bold" style="display:none;"></span>
                   </button>
                 </div>
                 <div class="home-yt-iframe-container" style="display:none;"></div>
              </div>
            </div>
          </div>
          
          <div class="desktop-apps-wrap" data-widget-id="desktop-apps">
            <div class="drag-handle"><span class="iconify" data-icon="solar:hamburger-menu-linear" data-width="16"></span></div>
            <div class="desktop-apps">
              <div class="desktop-app" onclick="AppController.navigateTo('settings')">
                <div class="app-icon" style="background: rgba(255,255,255,0.1); color: #fff;"><span class="iconify" data-icon="solar:settings-bold"></span></div>
                <span>Settings</span>
              </div>
              <div class="desktop-app" onclick="AppController.navigateTo('work')">
                <div class="app-icon" style="background: #f59e0b; color: #fff;"><span class="iconify" data-icon="solar:folder-with-files-bold"></span></div>
                <span>Library</span>
              </div>
              <div class="desktop-app" onclick="AppController.navigateTo('about')">
                <div class="app-icon" style="background: #34d399; color: #fff;"><span class="iconify" data-icon="solar:gallery-bold"></span></div>
                <span>Portfolio</span>
              </div>
              <div class="desktop-app" onclick="if(window.nextWallpaper) window.nextWallpaper()">
                <div class="app-icon" style="background: #8b5cf6; color: #fff;"><span class="iconify" data-icon="solar:wallpaper-bold"></span></div>
                <span>Wallpaper</span>
              </div>
            </div>
          </div>
          
        </div>
        <div class="bento-col bento-col-side">
          
          <div class="bento-widget time-widget" data-widget-id="time-widget">
            <div class="drag-handle"><span class="iconify" data-icon="solar:hamburger-menu-linear" data-width="16"></span></div>
            <div class="widget-header">
              <span class="widget-label"><span class="iconify" data-icon="solar:clock-circle-outline"></span> LOCAL TIME</span>
              <span class="widget-badge" style="background:rgba(255,255,255,0.06);">Delhi NCR</span>
            </div>
            <div class="time-body">
              <div class="time-date">
                <span class="day">MON</span>
                <span class="date">02/23</span>
              </div>
              <div class="time-clock" id="bento-clock">
                22<span class="colon">:</span>56<span class="colon">:</span>10
              </div>
            </div>
          </div>
          
          <div class="bento-row">
            <div class="bento-widget github-widget" data-widget-id="github-widget">
              <div class="drag-handle"><span class="iconify" data-icon="solar:hamburger-menu-linear" data-width="16"></span></div>
              <div class="widget-header">
                <span class="widget-label"><span class="iconify" data-icon="mdi:github"></span> GITHUB</span>
                <span class="widget-badge" style="background:rgba(255,255,255,0.06);">6 Mo</span>
              </div>
              <div class="github-stats">
                <div class="github-count">1038</div>
                <div class="github-label">contributions</div>
                <div class="github-streak"><span class="iconify" data-icon="solar:fire-bold" style="color: #f59e0b;"></span> 8 day streak</div>
              </div>
            </div>
            <div class="bento-widget sticky-widget" data-widget-id="sticky-widget">
              <div class="drag-handle sticky-drag-handle"><span class="iconify" data-icon="solar:hamburger-menu-linear" data-width="16"></span></div>
              <div class="sticky-header">
                <span class="sticky-title">📝 Quick Notes</span>
                <button class="sticky-clear-btn" id="sticky-clear-btn" title="Clear notes">
                  <span class="iconify" data-icon="solar:trash-bin-trash-linear" data-width="14"></span>
                </button>
              </div>
              <textarea
                class="sticky-textarea"
                id="sticky-notes-input"
                placeholder="Type your notes here..."
                spellcheck="false"
              >${getSavedNotes()}</textarea>
            </div>
          </div>
          
        </div>
      </div>

      <button class="reset-widgets-btn" id="reset-widgets-btn" title="Reset widget positions">
        <span class="iconify" data-icon="solar:restart-bold" data-width="14"></span> Reset Layout
      </button>
    `;
  }

  function updateClock() {
    const clock = document.getElementById('bento-clock');
    if (!clock) return;
    const now = new Date();
    const hc = now.getHours().toString().padStart(2, '0');
    const mc = now.getMinutes().toString().padStart(2, '0');
    const sc = now.getSeconds().toString().padStart(2, '0');
    clock.innerHTML = `${hc}<span class="colon">:</span>${mc}<span class="colon">:</span>${sc}`;

    const dayEl = document.querySelector('.time-date .day');
    const dateEl = document.querySelector('.time-date .date');
    if (dayEl && dateEl) {
      const days = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
      dayEl.textContent = days[now.getDay()];
      dateEl.textContent = `${(now.getMonth() + 1).toString().padStart(2, '0')}/${now.getDate().toString().padStart(2, '0')}`;
    }
  }

  function initStickyNotes() {
    const textarea = document.getElementById('sticky-notes-input');
    const clearBtn = document.getElementById('sticky-clear-btn');
    if (!textarea) return;

    textarea.addEventListener('input', () => {
      try {
        localStorage.setItem('bat24-sticky-notes', textarea.value);
      } catch (_) { }
    });

    if (clearBtn) {
      clearBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        textarea.value = '';
        try { localStorage.setItem('bat24-sticky-notes', ''); } catch (_) { }
        textarea.focus();
      });
    }
  }

  function initFreeFormDrag() {
    const grid = document.getElementById('home-bento-grid');
    if (!grid) return;

    const widgets = grid.querySelectorAll('[data-widget-id]');
    const savedPositions = getSavedPositions();

    // Apply saved positions if they exist
    if (savedPositions) {
      widgets.forEach(widget => {
        const id = widget.dataset.widgetId;
        if (savedPositions[id]) {
          applyFreePosition(widget, savedPositions[id]);
        }
      });
    }

    // Reset button
    const resetBtn = document.getElementById('reset-widgets-btn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        try { localStorage.removeItem('bat24-widget-positions'); } catch (_) { }
        // Remove all placeholders
        grid.querySelectorAll('.widget-placeholder').forEach(p => p.remove());
        widgets.forEach(widget => {
          widget.style.position = '';
          widget.style.left = '';
          widget.style.top = '';
          widget.style.zIndex = '';
          widget.style.width = '';
          widget.classList.remove('widget-free-placed');
        });
      });
    }

    // Mouse drag
    widgets.forEach(widget => {
      const handle = widget.querySelector('.drag-handle');
      if (!handle) return;

      let isDragging = false;
      let hasMoved = false;
      let startX, startY, origLeft, origTop, widgetRect;
      let placeholder = null;

      // Prevent clicks on draggable widgets from firing during/after drag
      widget.addEventListener('click', (e) => {
        if (hasMoved) {
          e.preventDefault();
          e.stopPropagation();
          e.stopImmediatePropagation();
          return false;
        }
        // Handle navigation for portfolio and other nav widgets
        const navTarget = widget.dataset.navTarget;
        if (navTarget && typeof AppController !== 'undefined') {
          AppController.navigateTo(navTarget);
        }
      }, true);

      function insertPlaceholder() {
        // Create a placeholder to hold the widget's space in the layout
        if (placeholder) return;
        placeholder = document.createElement('div');
        placeholder.className = 'widget-placeholder';
        const rect = widget.getBoundingClientRect();
        placeholder.style.width = rect.width + 'px';
        placeholder.style.height = rect.height + 'px';
        placeholder.style.visibility = 'hidden';
        widget.parentNode.insertBefore(placeholder, widget);
      }

      function removePlaceholder() {
        if (placeholder && placeholder.parentNode) {
          placeholder.parentNode.removeChild(placeholder);
        }
        placeholder = null;
      }

      handle.addEventListener('mousedown', (e) => {
        if (e.target.closest('.sticky-textarea') || e.target.closest('#sticky-notes-input')) return;
        e.preventDefault();
        e.stopPropagation();

        isDragging = true;
        hasMoved = false;
        widgetRect = widget.getBoundingClientRect();

        // Insert placeholder before converting to fixed
        if (!widget.classList.contains('widget-free-placed')) {
          insertPlaceholder();
          widget.style.width = widgetRect.width + 'px';
          widget.style.height = widgetRect.height + 'px';
          widget.style.position = 'fixed';
          widget.style.left = widgetRect.left + 'px';
          widget.style.top = widgetRect.top + 'px';
          widget.classList.add('widget-free-placed');
        }

        startX = e.clientX;
        startY = e.clientY;
        origLeft = parseFloat(widget.style.left);
        origTop = parseFloat(widget.style.top);

        widget.style.zIndex = '999';
        widget.classList.add('widget-dragging-active');
        document.body.style.cursor = 'grabbing';
        document.body.style.userSelect = 'none';
      });

      document.addEventListener('mousemove', (e) => {
        if (!isDragging) return;

        const dx = e.clientX - startX;
        const dy = e.clientY - startY;

        // Mark as moved if dragged more than 5px (distinguishes click from drag)
        if (Math.abs(dx) > 5 || Math.abs(dy) > 5) {
          hasMoved = true;
        }

        let newLeft = origLeft + dx;
        let newTop = origTop + dy;

        // Boundary clamping to prevent widget from getting stuck off-screen or under menu
        const minTop = 40; // Avoid going under macOS top menu bar
        const maxLeft = window.innerWidth - (widgetRect ? widgetRect.width : 200);
        const maxTop = window.innerHeight - (widgetRect ? widgetRect.height : 200);

        newLeft = Math.max(0, Math.min(newLeft, maxLeft));
        newTop = Math.max(minTop, Math.min(newTop, maxTop));

        widget.style.left = newLeft + 'px';
        widget.style.top = newTop + 'px';
      });

      document.addEventListener('mouseup', () => {
        if (!isDragging) return;
        isDragging = false;

        widget.style.zIndex = '';
        widget.classList.remove('widget-dragging-active');
        document.body.style.cursor = '';
        document.body.style.userSelect = '';

        handleCollision(widget, widgets);
        saveAllPositions(widgets);

        // Reset hasMoved after a tick so the click event can check it
        setTimeout(() => { hasMoved = false; }, 50);
      });

      // Touch drag
      handle.addEventListener('touchstart', (e) => {
        if (e.target.closest('.sticky-textarea') || e.target.closest('#sticky-notes-input')) return;
        e.stopPropagation();

        const touch = e.touches[0];
        isDragging = true;
        hasMoved = false;
        widgetRect = widget.getBoundingClientRect();

        if (!widget.classList.contains('widget-free-placed')) {
          insertPlaceholder();
          widget.style.width = widgetRect.width + 'px';
          widget.style.height = widgetRect.height + 'px';
          widget.style.position = 'fixed';
          widget.style.left = widgetRect.left + 'px';
          widget.style.top = widgetRect.top + 'px';
          widget.classList.add('widget-free-placed');
        }

        startX = touch.clientX;
        startY = touch.clientY;
        origLeft = parseFloat(widget.style.left);
        origTop = parseFloat(widget.style.top);

        widget.style.zIndex = '999';
        widget.classList.add('widget-dragging-active');
      }, { passive: true });

      handle.addEventListener('touchmove', (e) => {
        if (!isDragging) return;
        e.preventDefault();

        const touch = e.touches[0];
        const dx = touch.clientX - startX;
        const dy = touch.clientY - startY;

        if (Math.abs(dx) > 5 || Math.abs(dy) > 5) {
          hasMoved = true;
        }

        let newLeft = origLeft + dx;
        let newTop = origTop + dy;

        // Boundary clamping
        const minTop = 40;
        const maxLeft = window.innerWidth - (widgetRect ? widgetRect.width : 200);
        const maxTop = window.innerHeight - (widgetRect ? widgetRect.height : 200);

        newLeft = Math.max(0, Math.min(newLeft, maxLeft));
        newTop = Math.max(minTop, Math.min(newTop, maxTop));

        widget.style.left = newLeft + 'px';
        widget.style.top = newTop + 'px';
      }, { passive: false });

      handle.addEventListener('touchend', () => {
        if (!isDragging) return;
        isDragging = false;

        widget.style.zIndex = '';
        widget.classList.remove('widget-dragging-active');
        handleCollision(widget, widgets);
        saveAllPositions(widgets);
        setTimeout(() => { hasMoved = false; }, 50);
      }, { passive: true });
    });
  }

  function handleCollision(widget, widgets) {
      if (!widget.classList.contains('widget-free-placed')) return;
      let collision = true;
      let maxTries = 10;
      while(collision && maxTries > 0) {
          collision = false;
          const rect1 = widget.getBoundingClientRect();
          widgets.forEach(other => {
              if(other === widget || !other.classList.contains('widget-free-placed')) return;
              const rect2 = other.getBoundingClientRect();
              // Check overlap with a 10px spacing buffer
              if (!(rect1.right + 10 < rect2.left || 
                    rect1.left - 10 > rect2.right || 
                    rect1.bottom + 10 < rect2.top || 
                    rect1.top - 10 > rect2.bottom)) {
                  // Push the dragged widget down
                  widget.style.top = (rect2.bottom + 15) + 'px';
                  collision = true;
              }
          });
          maxTries--;
      }
  }

  function applyFreePosition(widget, pos) {
    widget.style.position = 'fixed';
    widget.style.left = pos.left + 'px';
    widget.style.top = pos.top + 'px';
    if (pos.width) widget.style.width = pos.width + 'px';
    if (pos.height) widget.style.height = pos.height + 'px';
    widget.classList.add('widget-free-placed');
  }

  function saveAllPositions(widgets) {
    const positions = {};
    widgets.forEach(w => {
      if (w.classList.contains('widget-free-placed')) {
        const rect = w.getBoundingClientRect();
        positions[w.dataset.widgetId] = {
          left: parseFloat(w.style.left),
          top: parseFloat(w.style.top),
          width: parseFloat(w.style.width) || rect.width,
          height: parseFloat(w.style.height) || rect.height
        };
      }
    });
    savePositions(positions);
  }

  function afterRender(container) {
    if (window.Iconify) {
      window.Iconify.scan(container);
    }
    updateClock();
    if (window.bentoClockInterval) clearInterval(window.bentoClockInterval);
    window.bentoClockInterval = setInterval(updateClock, 1000);

    initStickyNotes();
    initFreeFormDrag();

    window.toggleHomeYTPlay = function(e, btn, videoId, start) {
      e.stopPropagation();
      const card = btn.closest('.listening-content');
      const iframeContainer = card.querySelector('.home-yt-iframe-container');
      const playIcon = btn.querySelector('.play-icon');
      const pauseIcon = btn.querySelector('.pause-icon');
      const btnText = btn.querySelector('.btn-text');
      
      if (card.classList.contains('playing')) {
          iframeContainer.innerHTML = '';
          card.classList.remove('playing');
          playIcon.style.display = 'inline-block';
          pauseIcon.style.display = 'none';
          if(btnText) btnText.innerText = 'Listen';
      } else {
          // Changed src to use specific start, autoplay, and origin so script starts much faster.
          iframeContainer.innerHTML = `<iframe width="10" height="10" src="https://www.youtube-nocookie.com/embed/${videoId}?start=${start}&autoplay=1&enablejsapi=1" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
          card.classList.add('playing');
          playIcon.style.display = 'none';
          pauseIcon.style.display = 'inline-block';
          if(btnText) btnText.innerText = 'Playing';
      }
    };
  }

  return { render, afterRender };
})();
