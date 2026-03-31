/* ============================================
   BAT24 — Home Page Renderer
   ============================================ */

const HomePage = (() => {
  let _dragCleanupFns = [];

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
    const _now = new Date();
    const _hh = _now.getHours().toString().padStart(2, '0');
    const _mm = _now.getMinutes().toString().padStart(2, '0');
    const _ss = _now.getSeconds().toString().padStart(2, '0');
    const _days = ['SUN','MON','TUE','WED','THU','FRI','SAT'];
    const _day = _days[_now.getDay()];
    const _date = `${(_now.getMonth()+1).toString().padStart(2,'0')}/${_now.getDate().toString().padStart(2,'0')}`;

    return `
      <div class="home-bento animate-in stagger-1" id="home-bento-grid">
        <div class="ios-page-title">Home</div>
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
                <button class="btn-chat" onclick="haptic(8); AppController.navigateTo('about'); setTimeout(() => { document.querySelector('.contact-section')?.scrollIntoView({ behavior: 'smooth' }); }, 400);">
                  <span class="iconify" data-icon="solar:chat-round-dots-bold"></span> Let's chat
                </button>
                <a href="https://www.linkedin.com/in/yash2443/" target="_blank" class="btn-linkedin">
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

              </div>
            </div>
          </div>
          
          <div class="desktop-apps-wrap animate-on-scroll" data-widget-id="desktop-apps">
            <div class="drag-handle"><span class="iconify" data-icon="solar:hamburger-menu-linear" data-width="16"></span></div>
            <div class="desktop-apps">
              <div class="desktop-app" onclick="haptic(8); AppController.navigateTo('settings')">
                <div class="app-icon" style="background: rgba(255,255,255,0.1); color: #fff;"><span class="iconify" data-icon="solar:settings-bold"></span></div>
                <span>Settings</span>
              </div>
              <div class="desktop-app" onclick="haptic(8); AppController.navigateTo('work')">
                <div class="app-icon" style="background: #f59e0b; color: #fff;"><span class="iconify" data-icon="solar:folder-with-files-bold"></span></div>
                <span>Library</span>
              </div>
              <div class="desktop-app" onclick="haptic(8); AppController.navigateTo('about')">
                <div class="app-icon" style="background: #34d399; color: #fff;"><span class="iconify" data-icon="solar:gallery-bold"></span></div>
                <span>Portfolio</span>
              </div>
              <div class="desktop-app" onclick="haptic(8); if(window.nextWallpaper) window.nextWallpaper()">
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
                <span class="day">${_day}</span>
                <span class="date">${_date}</span>
              </div>
              <div class="time-clock" id="bento-clock">
                ${_hh}<span class="colon">:</span>${_mm}<span class="colon">:</span>${_ss}
              </div>
            </div>
          </div>
          
          <div class="bento-row">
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

      const onMouseMove = (e) => {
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
      };

      const onMouseUp = () => {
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
      };

      document.addEventListener('mousemove', onMouseMove);
      document.addEventListener('mouseup', onMouseUp);
      _dragCleanupFns.push(
        () => document.removeEventListener('mousemove', onMouseMove),
        () => document.removeEventListener('mouseup', onMouseUp)
      );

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

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const menubarH = 32; // height of macOS menu bar

    let tries = 0;
    const maxTries = 20;
    let hasCollision = true;

    while (hasCollision && tries < maxTries) {
      hasCollision = false;
      tries++;

      const rect1 = widget.getBoundingClientRect();
      const wLeft = parseFloat(widget.style.left);
      const wTop = parseFloat(widget.style.top);

      for (const other of widgets) {
        if (other === widget || !other.classList.contains('widget-free-placed')) continue;

        const rect2 = other.getBoundingClientRect();
        const gap = 12;

        const overlapX = rect1.right + gap > rect2.left && rect1.left - gap < rect2.right;
        const overlapY = rect1.bottom + gap > rect2.top && rect1.top - gap < rect2.bottom;

        if (overlapX && overlapY) {
          hasCollision = true;

          // Calculate push distances in each direction
          const pushDown  = rect2.bottom + gap - rect1.top;
          const pushRight = rect2.right + gap - rect1.left;
          const pushUp    = rect1.bottom + gap - rect2.top;
          const pushLeft  = rect1.right + gap - rect2.left;

          // Pick the smallest push distance (least disruptive)
          const min = Math.min(pushDown, pushRight, pushUp, pushLeft);

          if (min === pushDown)       widget.style.top  = (wTop  + pushDown)  + 'px';
          else if (min === pushRight) widget.style.left = (wLeft + pushRight) + 'px';
          else if (min === pushUp)    widget.style.top  = (wTop  - pushUp)    + 'px';
          else                        widget.style.left = (wLeft - pushLeft)  + 'px';

          break; // Re-evaluate from scratch after each push
        }
      }
    }

    // Final clamp: ensure widget is always within viewport bounds
    const finalRect = widget.getBoundingClientRect();
    let finalLeft = parseFloat(widget.style.left);
    let finalTop  = parseFloat(widget.style.top);

    if (finalRect.left < 0)           finalLeft -= finalRect.left;
    if (finalRect.top < menubarH)     finalTop  += (menubarH - finalRect.top);
    if (finalRect.right > vw)         finalLeft -= (finalRect.right - vw);
    if (finalRect.bottom > vh - 80)   finalTop  -= (finalRect.bottom - (vh - 80)); // 80 = dock height

    widget.style.left = finalLeft + 'px';
    widget.style.top  = finalTop  + 'px';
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

    // Drag is desktop-only: touch devices get a static stacked layout
    if (window.innerWidth > 768) {
      initFreeFormDrag();
    }

    window.toggleHomeYTPlay = function(e, btn, videoId, start) {
      e.stopPropagation();
      const card = btn.closest('.listening-content');
      const playIcon = btn.querySelector('.play-icon');
      const pauseIcon = btn.querySelector('.pause-icon');
      const btnText = btn.querySelector('.btn-text');
      
      if (card.classList.contains('playing')) {
          if (window.YTPlayerManager) window.YTPlayerManager.pause();
          card.classList.remove('playing');
          playIcon.style.display = 'inline-block';
          pauseIcon.style.display = 'none';
          if(btnText) btnText.innerText = 'Listen';
          if (window.DockController) window.DockController.setNowPlaying(false);
      } else {
          if (window.YTPlayerManager) window.YTPlayerManager.play(videoId, start);
          card.classList.add('playing');
          playIcon.style.display = 'none';
          pauseIcon.style.display = 'inline-block';
          if(btnText) btnText.innerText = 'Playing';
          if (window.DockController) window.DockController.setNowPlaying(true);
      }
    };

    if (window.AnimationController && AnimationController.observeElements) {
      AnimationController.observeElements(container);
    }

    // iOS large title scroll behavior (mobile only)
    if (window.innerWidth <= 768) {
      const scrollEl = container.querySelector('.page-content') || container;
      const title = container.querySelector('.ios-page-title');
      if (scrollEl && title) {
        scrollEl.addEventListener('scroll', () => {
          title.classList.toggle('scrolled', scrollEl.scrollTop > 40);
        }, { passive: true });
      }
    }
  }

  function cleanup() {
    _dragCleanupFns.forEach(fn => fn());
    _dragCleanupFns = [];
    if (window.bentoClockInterval) {
      clearInterval(window.bentoClockInterval);
      window.bentoClockInterval = null;
    }
  }

  return { render, afterRender, cleanup };
})();
