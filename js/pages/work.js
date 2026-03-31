/* ============================================
   BAT24 — Work Page Renderer (Finder Layout)
   ============================================ */

const WorkPage = (() => {
  const projects = [
    {
      id: 'learn-n-grow',
      title: 'Learn N Grow (ET Masterclass)',
      description: 'Join ET Masterclass to learn investing, personal finance, AI, and leadership from industry experts. Architected a centralized discovery hub that significantly increased unique user discoverability for masterclass operations.',
      category: 'product-ops',
      tags: ['Product Ops', 'UI/UX', 'Growth'],
      year: '2024-2025',
      color: '#34d399',
      icon: 'solar:suitcase-bold-duotone',
      link: 'https://economictimes.indiatimes.com/masterclass',
      img: 'public/posters/learn-n-grow.png'
    },
    {
      id: 'fire-calc',
      title: 'FIRE Calculator',
      description: 'Estimate the corpus required to achieve Financial Independence and Retire Early. Built with The Economic Times Wealth Planner to calculate lean, standard, and fat FIRE targets based on personal lifestyle.',
      category: 'saas',
      tags: ['SaaS', 'Finance', 'Wealth Planner'],
      year: '2024',
      color: '#f87171',
      icon: 'solar:calculator-bold-duotone',
      link: 'https://etfirecalculator.web.app/',
      img: 'public/posters/fire-calc.png'
    },
    {
      id: 'fibre-calc',
      title: 'FIBRE Calculator',
      description: 'Find out exactly what it takes to become Financially Independent Before Retirement to Enjoy. A comprehensive web tool empowering users to map their journey to early financial independence.',
      category: 'saas',
      tags: ['SaaS', 'Finance', 'Vibe Coding'],
      year: '2024',
      color: '#a78bfa',
      icon: 'solar:chart-square-bold-duotone',
      link: 'https://etfibrecalculator.web.app/',
      img: 'public/posters/fibre-calc.png'
    },
    {
      id: 'swift-qr',
      title: 'SwiftQR',
      description: 'A streamlined, fast, and feature-rich QR code generator application focused on high utility and minimal friction.',
      category: 'saas',
      tags: ['Web App', 'Utility', 'Quick Build'],
      year: '2024',
      color: '#60a5fa',
      icon: 'solar:qr-code-bold-duotone',
      link: 'https://swift-qr-app.web.app/',
      img: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=800'
    }
  ];

  let activeFilter = 'all';
  let activeProject = null;

  function render() {
    return `
      <div class="work-page animate-in">
        <div class="work-sidebar">
          <div class="sidebar-section">
            <div class="sidebar-title">Favorites</div>
            <div class="sidebar-nav">
              <button class="sidebar-item active" data-filter="all">
                <span class="iconify" data-icon="solar:card-2-bold"></span> All Projects
              </button>
            </div>
          </div>
          
          <div class="sidebar-section">
            <div class="sidebar-title">Categories</div>
            <div class="sidebar-nav">
              <button class="sidebar-item" data-filter="product-ops">
                <span class="iconify" data-icon="solar:folder-with-files-bold"></span> Product Ops
              </button>
              <button class="sidebar-item" data-filter="saas">
                <span class="iconify" data-icon="solar:folder-with-files-bold"></span> SaaS
              </button>
              <button class="sidebar-item" data-filter="growth">
                <span class="iconify" data-icon="solar:folder-with-files-bold"></span> Growth
              </button>
            </div>
          </div>
        </div>

        <div class="work-content-area">
          <div class="ios-page-title">Work</div>
          <div class="work-toolbar">
            <div class="toolbar-controls">
              <button class="toolbar-btn" id="btn-back">
                <span class="iconify" data-icon="solar:alt-arrow-left-line-duotone"></span>
              </button>
              <button class="toolbar-btn" disabled>
                <span class="iconify" data-icon="solar:alt-arrow-right-line-duotone"></span>
              </button>
              <button class="toolbar-btn" onclick="WorkPage.resetView()">
                <span class="iconify" data-icon="solar:arrow-up-line-duotone"></span>
              </button>
            </div>
            <div class="toolbar-path" id="toolbar-path">/Portfolio</div>
          </div>
          
          <div class="work-scroll-container" id="work-container">
            <!-- Content injected here depending on state -->
          </div>
        </div>
      </div>
    `;
  }

  function renderGrid(filter = 'all') {
    const filtered = filter === 'all' 
      ? projects 
      : projects.filter(p => p.category === filter);

    if (filtered.length === 0) {
      return `<div style="text-align: center; color: var(--text-muted); margin-top: 40px;">No projects found.</div>`;
    }

    return `
      <div class="work-grid" style="grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));">
        ${filtered.map((project, i) => `
          <div class="project-card animate-on-scroll" onclick="WorkPage.openProject('${project.id}')" style="animation-delay: ${i * 50}ms">
            <div class="project-card-image" style="height: 140px;">
              <img src="${project.img}" alt="${project.title}">
              <div class="project-card-overlay" style="padding: 12px; align-items: flex-start; justify-content: flex-end;">
                <button class="view-btn">View <span class="iconify" data-icon="solar:arrow-right-outline"></span></button>
              </div>
            </div>
            <div class="project-card-info" style="padding: 16px;">
              <h3 style="font-size: 14px;">${project.title}</h3>
              <p style="font-size: 12px; margin-bottom: 0;">${project.description.substring(0, 60)}...</p>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }

  function renderDetail(project) {
    return `
      <div class="project-detail-view">
        <div class="project-detail-meta">
          <span>${project.year}</span>
          <span>${project.tags.join(', ')}</span>
        </div>
        
        <h2 class="project-detail-title">${project.title}</h2>
        ${project.link ? `<button onclick="window.open('${project.link}', '_blank')" style="margin-bottom:24px; padding:10px 20px; border-radius:8px; background:var(--bg-glass); color:var(--text-primary); border:1px solid var(--border-color); cursor:pointer; font-family:var(--font-primary);">Launch Project <span class="iconify" data-icon="solar:arrow-right-up-outline"></span></button>` : ''}
        
        <div class="project-detail-grid">
          <div class="project-detail-section">
            <h4>Overview</h4>
            <p>${project.description}</p>
            <p style="margin-top: 12px;">This project demonstrates application of ${project.tags[0]} strategies to drive meaningful outcomes, focusing heavily on execution, tracking, and scaling the operational groundwork necessary for success.</p>
          </div>
          <div class="project-detail-section">
            <h4>Type</h4>
            <p>${project.category.replace('-', ' ').toUpperCase()}</p>
          </div>
        </div>
        
        <div class="project-detail-hero">
          <img src="${project.img}" alt="${project.title}">
        </div>
      </div>
    `;
  }

  function openProject(id) {
    activeProject = projects.find(p => p.id === id);
    if (!activeProject) return;

    const container = document.getElementById('work-container');
    const path = document.getElementById('toolbar-path');
    
    container.style.opacity = '0';
    setTimeout(() => {
      container.innerHTML = renderDetail(activeProject);
      if (window.Iconify) window.Iconify.scan(container);
      path.innerText = `/Portfolio/${activeProject.title}`;
      container.scrollTop = 0;
      container.style.opacity = '1';
    }, 150);
  }

  function resetView() {
    activeProject = null;
    const container = document.getElementById('work-container');
    const path = document.getElementById('toolbar-path');
    
    container.style.opacity = '0';
    setTimeout(() => {
      container.innerHTML = renderGrid(activeFilter);
      if (window.Iconify) window.Iconify.scan(container);
      path.innerText = activeFilter === 'all' ? '/Portfolio' : `/Portfolio/${activeFilter}`;
      container.scrollTop = 0;
      container.style.opacity = '1';
    }, 150);
  }

  function afterRender(container) {
    if (window.Iconify) {
      window.Iconify.scan(container);
    }

    // Sidebar filtering
    const sidebarItems = container.querySelectorAll('.sidebar-item');
    sidebarItems.forEach(btn => {
      btn.addEventListener('click', () => {
        sidebarItems.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        activeFilter = btn.getAttribute('data-filter');
        resetView();
      });
    });
    
    // Back button
    const backBtn = container.querySelector('#btn-back');
    if (backBtn) {
      backBtn.addEventListener('click', () => {
        if (activeProject) {
          resetView();
        }
      });
    }

    // Initial render
    resetView();
    const workContainer = container.querySelector('#work-container');
    if (workContainer) {
      workContainer.style.transition = 'opacity 0.15s ease';
    }

    if (window.AnimationController && AnimationController.observeElements) {
      AnimationController.observeElements(container);
    }

    // Fix 9: iOS-style back button on mobile
    const backBtnEl = container.querySelector('#btn-back');
    if (backBtnEl && window.innerWidth <= 768) {
      backBtnEl.classList.add('back-btn');
      backBtnEl.textContent = 'Work';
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

  // Expose methods for inline onclick handlers
  return { render, afterRender, openProject, resetView, getProjects: () => projects };
})();
