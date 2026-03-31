/* ============================================
   BAT24 — Playground Page Renderer
   ============================================ */

const PlaygroundPage = (() => {
  const experiments = [
    {
      id: 'particle-system',
      title: 'Interactive Particle System',
      description: 'A 3D interactive particle system built to respond dynamically to hand-gesture inputs.',
      icon: 'solar:atom-bold-duotone',
      color: '#60a5fa',
      tags: ['Three.js', 'WebGL', 'Interactive'],
      link: '#'
    },
    {
      id: 'workspace-automations',
      title: 'Workspace Automations',
      description: 'Custom Google Apps Scripts that compile and format data from Google Sheets directly into automated Google Docs.',
      icon: 'solar:document-add-bold-duotone',
      color: '#34d399',
      tags: ['Google Workspace', 'Automation'],
      link: '#'
    },
    {
      id: 'narrative-funnels',
      title: 'Narrative Conversion Funnels',
      description: 'Experimental curiosity-driven newsletter sequences that successfully achieved a 4x increase in user conversion.',
      icon: 'solar:mailbox-bold-duotone',
      color: '#f472b6',
      tags: ['Copywriting', 'Funnel Optimization'],
      link: '#'
    },
    {
      id: 'retro-snake',
      title: 'Retro Snake',
      description: 'A classic, browser-based snake game built from scratch using vanilla web technologies.',
      icon: 'solar:gamepad-bold-duotone',
      color: '#a78bfa',
      tags: ['HTML5 Canvas', 'Game Dev'],
      link: '#'
    }
  ];

  function render() {
    return `
      <div class="playground-page">
        <div class="playground-header animate-in stagger-1">
          <p class="section-label">// Playground</p>
          <h1>Sandbox & Experiments</h1>
          <p>A space for creative exploration. Code sketches, visual experiments, and interactive prototypes.</p>
        </div>

        <div class="playground-grid">
          ${experiments.map((exp, i) => `
            <div class="experiment-card" style="animation-delay: ${(i + 1) * 100}ms" data-experiment="${exp.id}">
              <div class="experiment-card-icon">
                <span class="iconify" data-icon="${exp.icon}" data-width="24"></span>
              </div>
              <h3>${exp.title}</h3>
              <p>${exp.description}</p>
              <div class="experiment-card-footer">
                <div class="experiment-card-tech">
                  ${exp.tags.map(t => `<span class="tag">${t}</span>`).join('')}
                </div>
                <button onclick="if(window.BAT24Toast) window.BAT24Toast.show('${exp.title} \u2014 coming soon', { icon: 'solar:hourglass-bold' })" class="experiment-card-link" style="background:transparent; border:none; color:var(--text-secondary); cursor:pointer; font-family:var(--font-primary); font-size:var(--fs-sm); display:flex; align-items:center; gap:4px; padding:0;">
                  <span>Explore</span>
                  <span class="iconify" data-icon="solar:arrow-right-up-linear" data-width="14"></span>
                </button>
              </div>
            </div>
          `).join('')}
        </div>

        <div class="playground-footer animate-in stagger-8" style="text-align:center;padding:var(--space-8) 0;">
          <p style="font-family:var(--font-mono);font-size:var(--fs-xs);color:var(--text-muted);letter-spacing:var(--ls-wider);">
            More experiments coming soon. Stay tuned.
          </p>
        </div>
      </div>
    `;
  }

  function afterRender(container) {
    if (window.Iconify) {
      window.Iconify.scan(container);
    }

    // Add click interaction to cards
    const cards = container.querySelectorAll('.experiment-card');
    cards.forEach(card => {
      card.addEventListener('mouseenter', () => {
        // Subtle rotation on hover for 3D feel
        card.style.transition = 'all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)';
      });
    });
  }

  return { render, afterRender };
})();
