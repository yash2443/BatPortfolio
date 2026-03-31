/* ============================================
   BAT24 — About Page Renderer
   ============================================ */

const AboutPage = (() => {
  function render() {
    return `
      <div class="about-page">
        <div class="ios-page-title">About</div>
        <div class="about-header animate-in stagger-1">
          <p class="section-label">// About Me</p>
          <h1>Building the bridge between strategy and execution.</h1>
          <p class="about-intro-text">
            I am a Product Operations specialist with a unique edge: <strong>I don't just define strategy; I build the tools to execute it.</strong> With a background in Business Administration, I bridge the gap between engineering, design, and business teams. Currently leading end-to-end operations at Times Internet, turning manual chaos into automated flows.
          </p>
        </div>

        <div class="about-tabs animate-in stagger-1" style="display:flex; justify-content:center; gap:16px; margin: 32px 0;">
          <button class="about-tab active" data-tab="professional" onclick="window.switchAboutTab('professional', this)" style="padding: 8px 16px; border-radius: 8px; border: 1px solid var(--border-color); background: var(--bg-glass); color: var(--text-primary); cursor: pointer; font-family: var(--font-primary); transition: all 0.2s;">Professional</button>
          <button class="about-tab" data-tab="personal" onclick="window.switchAboutTab('personal', this)" style="padding: 8px 16px; border-radius: 8px; border: 1px solid transparent; background: transparent; color: var(--text-secondary); cursor: pointer; font-family: var(--font-primary); transition: all 0.2s;">Personal</button>
        </div>

        <div id="tab-professional" class="about-tab-content active-tab" style="display:block;">

        <div class="about-metrics animate-in stagger-2">
          <div class="metric-card">
            <div class="metric-value">4x</div>
            <div class="metric-label">Conversion Growth</div>
          </div>
          <div class="metric-card">
            <div class="metric-value">10+</div>
            <div class="metric-label">Product Lines Managed</div>
          </div>
          <div class="metric-card">
            <div class="metric-value">₹1L+</div>
            <div class="metric-label">Weekly Revenue Driven</div>
          </div>
        </div>

        <!-- Experience Section -->
        <div class="about-section animate-in stagger-3">
          <h2>Experience</h2>
          <div class="timeline">
            <div class="timeline-item animate-on-scroll">
              <div class="timeline-dot"></div>
              <div class="timeline-year">Dec 2024 — PRESENT</div>
              <div class="timeline-role">Senior Officer, Product Operations</div>
              <div class="timeline-company">Times Internet Limited — The Economic Times</div>
              <div class="timeline-desc">
                Leading end-to-end product operations for premium learning verticals, driving growth through strategic thinking and hands-on technical execution.
                <ul class="timeline-bullets">
                  <li><strong>Commercial Impact:</strong> Achieved a 4x increase in conversion rates by re-engineering newsletter sequences from static images to narrative-led storytelling.</li>
                  <li><strong>Operational Efficiency:</strong> Personally developed Google Apps Script automations to handle high-volume fulfillment, reducing manual errors and streamlining internal ops.</li>
                  <li><strong>Product Leadership:</strong> Managed the technical architecture for 10+ premium Masterclass product lines, ensuring 100% alignment between editorial, marketing, and engineering for high-stakes launches.</li>
                  <li><strong>User Retention:</strong> Designed automated onboarding flows that improved the post-payment user experience and increased retention metrics.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <!-- Projects Section -->
        <div class="about-section animate-in stagger-4">
          <h2>Select Projects</h2>
          <div class="projects-list">
            
            <div class="project-list-item animate-on-scroll">
              <div class="project-list-header">
                <h3>Learn N Grow Discovery Hub</h3>
                <span class="project-tag">Product Architecture</span>
              </div>
              <p class="project-list-desc">Architected a centralized aggregation page to simplify user navigation for The Economic Times' learning vertical.</p>
              <div class="project-meta">
                <span class="tag-label">Stack:</span> GA4, GTM, A/B Testing
              </div>
              <div class="project-impact">
                <strong>Impact:</strong> Secured L1 navigation placement and homepage widgets; increased unique user discoverability by 30%; built a redirection layer driving 13% of total vertical revenue.
              </div>
            </div>

            <div class="project-list-item animate-on-scroll" onclick="window.open('https://swift-qr-app.web.app/', '_blank')" style="cursor:pointer;">
              <div class="project-list-header">
                <h3>SwiftQR App</h3>
                <span class="project-tag" style="background:var(--bg-glass); border:1px solid var(--border-color); padding: 4px 8px; border-radius:4px; font-size:10px;">Full-Stack Web App</span>
              </div>
              <p class="project-list-desc">A custom web application for generating QR codes demonstrating user-centric design and privacy.</p>
              <div class="project-meta">
                <span class="tag-label">Stack:</span> React, Firebase
              </div>
              <div class="project-impact">
                <strong>Features:</strong> Engineered a bulk engine for 1,000 QR codes simultaneously; zero server-side data retention.
              </div>
            </div>

            <div class="project-list-item animate-on-scroll" onclick="window.open('https://etfirecalculator.web.app/', '_blank')" style="cursor:pointer;">
              <div class="project-list-header">
                <h3>FIRE Calculator</h3>
                <span class="project-tag" style="background:var(--bg-glass); border:1px solid var(--border-color); padding: 4px 8px; border-radius:4px; font-size:10px;">Financial Tech</span>
              </div>
              <p class="project-list-desc">Developed calculators used as lead-generation engines for wealth-creation webinars.</p>
              <div class="project-meta">
                <span class="tag-label">Stack:</span> React, Antigravity IDE
              </div>
            </div>

            <div class="project-list-item animate-on-scroll" onclick="window.open('https://etfibrecalculator.web.app/', '_blank')" style="cursor:pointer;">
              <div class="project-list-header">
                <h3>FIBRE Planner</h3>
                <span class="project-tag" style="background:var(--bg-glass); border:1px solid var(--border-color); padding: 4px 8px; border-radius:4px; font-size:10px;">Financial Tech</span>
              </div>
              <p class="project-list-desc">A visually engaging web tool designed to help users calculate and plan for early financial independence.</p>
              <div class="project-meta">
                <span class="tag-label">Stack:</span> React, Tailwind CSS
              </div>
            </div>

          </div>
        </div>

        <!-- Services Section -->
        <div class="about-section animate-in stagger-5">
          <h2>Services</h2>
          <div class="skills-grid">
            <div class="skill-card animate-on-scroll">
              <span class="iconify" data-icon="solar:rocket-bold-duotone" data-width="28"></span>
              <h3>Technical Product Management</h3>
              <p>Bridging the gap between business requirements and technical execution. Prototyping tools and leveraging AI-assisted workflows to ship faster.</p>
            </div>
            <div class="skill-card animate-on-scroll">
              <span class="iconify" data-icon="solar:structure-bold-duotone" data-width="28"></span>
              <h3>Product Architecture</h3>
              <p>Designing logic and flows for new features—from wireframes to technical specs to shipped products.</p>
            </div>
            <div class="skill-card animate-on-scroll">
              <span class="iconify" data-icon="solar:graph-up-bold-duotone" data-width="28"></span>
              <h3>Data-Driven Growth</h3>
              <p>Analyzing conversion funnels to find and fix revenue leaks, turning data into actionable strategies.</p>
            </div>
          </div>
        </div>

        <!-- Technical Toolkit Section -->
        <div class="about-section animate-in stagger-6">
          <h2>Technical Toolkit</h2>
          <div class="toolkit-grid">
            <div class="toolkit-category">
              <h4>Product Operations</h4>
              <div class="toolkit-tags">
                <span class="tag">GTM Strategy</span>
                <span class="tag">Automated Fulfillment</span>
                <span class="tag">User Onboarding</span>
                <span class="tag">Operational Logic</span>
                <span class="tag">Team Leadership</span>
              </div>
            </div>
            <div class="toolkit-category">
              <h4>Technical Stack</h4>
              <div class="toolkit-tags">
                <span class="tag">React</span>
                <span class="tag">Firebase</span>
                <span class="tag">Google Apps Script</span>
                <span class="tag">Python</span>
                <span class="tag">Cursor/Antigravity</span>
              </div>
            </div>
            <div class="toolkit-category">
              <h4>Business & Analytics</h4>
              <div class="toolkit-tags">
                <span class="tag">GA4</span>
                <span class="tag">GTM</span>
                <span class="tag">CRO</span>
                <span class="tag">A/B Testing</span>
                <span class="tag">Financial Modeling</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Contact Section -->
        <div class="about-section contact-section animate-in stagger-9">
          <h2>Get in Touch</h2>
          <p class="about-intro-text" style="font-size: var(--fs-md); margin-top: -12px; margin-bottom: 24px; text-align: left;">
            Open to product ops roles, collaborations, and interesting conversations.
          </p>
          <div class="contact-cards-container">
            <a href="mailto:yashgupta2443@gmail.com" class="contact-method-card">
              <span class="iconify" data-icon="solar:letter-bold-duotone" data-width="28"></span>
              <div class="contact-method-info">
                <span class="contact-method-label">Email</span>
              </div>
              <span class="iconify contact-method-arrow" data-icon="solar:arrow-right-outline" data-width="20"></span>
            </a>
            <a href="https://www.linkedin.com/in/yash2443/" target="_blank" rel="noopener noreferrer" class="contact-method-card">
              <span class="iconify" data-icon="solar:linkedin-bold-duotone" data-width="28"></span>
              <div class="contact-method-info">
                <span class="contact-method-label">LinkedIn</span>
              </div>
              <span class="iconify contact-method-arrow" data-icon="solar:arrow-right-outline" data-width="20"></span>
            </a>
            <a href="https://drive.google.com/uc?export=download&id=1AKXLPGYN2buN0F1iNOJc_2KvqRKjVwhZ" target="_blank" rel="noopener noreferrer" class="contact-method-card">
              <span class="iconify" data-icon="solar:document-text-bold-duotone" data-width="28"></span>
              <div class="contact-method-info">
                <span class="contact-method-label">Resume</span>
              </div>
              <span class="iconify contact-method-arrow" data-icon="solar:arrow-right-outline" data-width="20"></span>
            </a>
          </div>
        </div>

        </div> <!-- End Professional Tab -->

        <div id="tab-personal" class="about-tab-content" style="display:none;">

        <!-- Off-Duty / Media Sections -->
        <div class="about-section animate-in stagger-7">
          <h2>Off-Duty: The Screening Room</h2>
          <div class="media-grid poster-grid">
            
            <div class="media-card flip-card">
              <div class="flip-card-inner">
                <div class="flip-card-front">
                  <div class="media-img-wrap poster-wrap">
                    <img src="public/posters/one-piece.jpg" alt="One Piece" />
                  </div>
                </div>
                <div class="flip-card-back">
                  <h4>One Piece</h4>
                  <p>A masterpiece about freedom, dreams, and the greatest adventure on the high seas.</p>
                </div>
              </div>
            </div>

            <div class="media-card flip-card">
              <div class="flip-card-inner">
                <div class="flip-card-front">
                  <div class="media-img-wrap poster-wrap">
                    <img src="public/posters/dragon-ball-super.jpg" alt="Dragon Ball Super" />
                  </div>
                </div>
                <div class="flip-card-back">
                  <h4>Dragon Ball Super</h4>
                  <p>The ultimate hype. Breaking limits and pushing boundaries when everything is on the line.</p>
                </div>
              </div>
            </div>

            <div class="media-card flip-card">
              <div class="flip-card-inner">
                <div class="flip-card-front">
                  <div class="media-img-wrap poster-wrap">
                    <img src="public/posters/the-batman.jpg" alt="The Batman" />
                  </div>
                </div>
                <div class="flip-card-back">
                  <h4>The Batman</h4>
                  <p>Dark, gritty, and brilliantly atmospheric. A detective story that relies on pure execution.</p>
                </div>
              </div>
            </div>

            <div class="media-card flip-card">
              <div class="flip-card-inner">
                <div class="flip-card-front">
                  <div class="media-img-wrap poster-wrap">
                    <img src="public/posters/the-boys.jpg" alt="The Boys" />
                  </div>
                </div>
                <div class="flip-card-back">
                  <h4>The Boys</h4>
                  <p>A brutal reality check wrapped in satire. It completely reinvents modern storytelling.</p>
                </div>
              </div>
            </div>

            <div class="media-card flip-card">
              <div class="flip-card-inner">
                <div class="flip-card-front">
                  <div class="media-img-wrap poster-wrap">
                    <img src="public/posters/gangs-of-wasseypur.jpg" alt="Gangs of Wasseypur" />
                  </div>
                </div>
                <div class="flip-card-back">
                  <h4>Gangs of Wasseypur</h4>
                  <p>Legendary cinema. Deeply rooted characters, raw dialogues, and unadulterated passion.</p>
                </div>
              </div>
            </div>

          </div>
        </div>

        <div class="about-section animate-in stagger-8">
          <h2>On Repeat: Music</h2>
          <p class="about-intro-text" style="font-size: var(--fs-md); margin-top: -12px; margin-bottom: 24px; text-align: left;">
            The frequency of focus.
          </p>
          <div class="yt-music-grid">
            ${[
              { id: 1, track: 'After Hours', artist: 'The Weeknd', vibeTag: '// LATE NIGHT DEPLOY', youtubeId: 'ygTZZpVkmKg', startTime: 120, coverArt: 'public/Song Covers/The Weeknd - After Hours.jpg' },
              { id: 2, track: 'Just the Two of Us', artist: 'Grover Washington Jr. / Bill Withers', vibeTag: '// PAIR PROGRAMMING', youtubeId: 'PJ0u5c9EF1E', startTime: 38, coverArt: 'public/Song Covers/Just the two of us.jpg' },
              { id: 3, track: 'Right Now (Na Na Na)', artist: 'Akon', vibeTag: '// HIGH VELOCITY SPRINT', youtubeId: 'vIaH35-MLsk', startTime: 71, coverArt: 'public/Song Covers/Akon - Unreleased.jpg' },
              { id: 4, track: 'Sajni', artist: 'Strings', vibeTag: '// DEEP FOCUS', youtubeId: 'enV1lDLyvN8', startTime: 45, coverArt: 'public/Song Covers/Sajni - Strings.jpg' },
              { id: 5, track: 'Aadat Se Majboor', artist: 'Benny Dayal', vibeTag: '// GROWTH HACKING', youtubeId: 'CuNN_5950yc', startTime: 94, coverArt: 'public/Song Covers/Aadat se Majboor.avif' },
              { id: 6, track: 'Wat Wat Wat', artist: 'Arijit Singh', vibeTag: '// CHAOS TO ORDER', youtubeId: 'EB9ugJ4ICgU', startTime: 148, coverArt: 'public/Song Covers/Arijit singh - wat wat wat.jpg' },
              { id: 7, track: 'Tu Hai', artist: 'A. R. Rahman', vibeTag: '// SYSTEM ARCHITECTURE', youtubeId: 'Dvxkhavk3ls', startTime: 21, coverArt: 'public/Song Covers/Tu hai.jpg' },
              { id: 8, track: 'Smooth Operator', artist: 'Sade', vibeTag: '// SEAMLESS OPS', youtubeId: '4TYv2PhG89A', startTime: 0, coverArt: 'public/Song Covers/Smooth operator.jpg' },
              { id: 9, track: 'Haawa Haawa', artist: 'Mohit Chauhan', vibeTag: '// GTM LAUNCH', youtubeId: '14dpi6xfV7E', startTime: 38, coverArt: 'public/Song Covers/Haawa Haawa.jpg' },
              { id: 10, track: 'Iss Tarah', artist: 'Chaar Diwaari', vibeTag: '// DISRUPTIVE BUILD', youtubeId: '6m7qsjGkSBk', startTime: 170, coverArt: 'public/Song Covers/Iss Tarah.jpg' },
              { id: 11, track: 'Banda Kaam Ka', artist: 'Chaar Diwaari', vibeTag: '// RESOURCE OPTIMIZATION', youtubeId: 'waMU7xElYXc', startTime: 88, coverArt: 'public/Song Covers/Chaar Diwari.jpg' },
            ].map(song => `
              <div class="yt-music-card">
                <div class="yt-music-thumb-wrapper">
                  <img src="${song.coverArt}" alt="${song.track} Cover Art" onerror="this.src='https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?auto=format&fit=crop&w=400&q=80'"/>
                  <div class="yt-play-overlay">
                    <span class="iconify" data-icon="solar:music-note-bold" data-width="24"></span>
                  </div>
                </div>
                <div class="yt-music-info">
                  <h4>${song.track}</h4>
                  <p>${song.artist}</p>
                  <span class="yt-music-tag">${song.vibeTag}</span>
                </div>
                <button class="yt-toggle-btn" onclick="window.toggleYTPlay(event, this, '${song.youtubeId}', ${song.startTime})">
                  <span class="iconify play-icon" data-icon="solar:play-bold" data-width="20"></span>
                  <span class="iconify pause-icon" data-icon="solar:pause-bold" data-width="20" style="display:none;"></span>
                </button>

              </div>
            `).join('')}
          </div>
        </div>

        </div> <!-- End Personal Tab -->

        <div class="about-footer animate-in stagger-9">
          <div class="about-copyright">
            © 2026 Yash Gupta. Crafted with code & conviction.
          </div>
        </div>

      </div>
    `;
  }

  function afterRender(container) {
    if (window.Iconify) {
      window.Iconify.scan(container);
    }

    // Animate Metrics
    const metrics = container.querySelectorAll('.metric-value');
    if (metrics.length >= 3 && window.AnimationController) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            AnimationController.countUp(metrics[0], 4, 1800);
            setTimeout(() => { metrics[0].textContent = '4x'; }, 1850);
            
            AnimationController.countUp(metrics[1], 10, 1600);
            setTimeout(() => { metrics[1].textContent = '10+'; }, 1650);
            
            AnimationController.typewriter(metrics[2], "₹1L+", 60);
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.5 });
      metrics.forEach(m => observer.observe(m));
    }

    // Stagger timeline items
    const timelineItems = container.querySelectorAll('.timeline-item');
    AnimationController.staggerIn(timelineItems, 100, 100);

    // Stagger project items
    const projectItems = container.querySelectorAll('.project-list-item');
    AnimationController.staggerIn(projectItems, 100, 100);

    // Stagger skill cards
    const skillCards = container.querySelectorAll('.skill-card');
    AnimationController.staggerIn(skillCards, 100, 100);
    
    // Stagger toolkit tags
    const tags = container.querySelectorAll('.tag');
    AnimationController.staggerIn(tags, 50, 20);

    // Stagger media cards
    const mediaCards = container.querySelectorAll('.media-card, .yt-music-card');
    AnimationController.staggerIn(mediaCards, 100, 100);

    // Tab Switch Logic
    window.switchAboutTab = function(tabId, btnElement) {
      document.querySelectorAll('.about-tab').forEach(b => {
        b.style.background = 'transparent';
        b.style.borderColor = 'transparent';
        b.style.color = 'var(--text-secondary)';
      });
      btnElement.style.background = 'var(--bg-glass)';
      btnElement.style.borderColor = 'var(--border-color)';
      btnElement.style.color = 'var(--text-primary)';
      
      document.querySelectorAll('.about-tab-content').forEach(c => {
        c.style.display = 'none';
        c.style.opacity = '0';
        c.classList.remove('active-tab');
      });
      
      const target = document.getElementById('tab-' + tabId);
      target.style.display = 'block';
      setTimeout(() => {
        target.style.opacity = '1';
        target.style.transition = 'opacity 0.3s';
        target.classList.add('active-tab');
      }, 50);
    };

    // Global YT Play logic
    window.toggleYTPlay = function(e, btn, videoId, start) {
      e.stopPropagation();
      const card = btn.closest('.yt-music-card');
      const playIcon = btn.querySelector('.play-icon');
      const pauseIcon = btn.querySelector('.pause-icon');
      
      if (card.classList.contains('playing')) {
          // Pause
          if (window.YTPlayerManager) window.YTPlayerManager.pause();
          card.classList.remove('playing');
          playIcon.style.display = 'block';
          pauseIcon.style.display = 'none';
          // Remove dock indicator
          if (window.DockController) window.DockController.setNowPlaying(false);
      } else {
          // Stop all other cards
          document.querySelectorAll('.yt-music-card.playing').forEach(c => {
              c.classList.remove('playing');
              const cPlay = c.querySelector('.play-icon');
              const cPause = c.querySelector('.pause-icon');
              if(cPlay) cPlay.style.display = 'block';
              if(cPause) cPause.style.display = 'none';
          });
          
          // Play current video
          if (window.YTPlayerManager) window.YTPlayerManager.play(videoId, start);
          card.classList.add('playing');
          playIcon.style.display = 'none';
          pauseIcon.style.display = 'block';
          // Add dock indicator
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

  return { render, afterRender };
})();
