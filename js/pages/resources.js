/* ============================================
   BAT24 — Resources Page Renderer
   ============================================ */

const ResourcesPage = (() => {
  const resourceCategories = [
    { name: 'AI', color: '#a855f7', icon: 'solar:magic-stick-3-bold-duotone' },
    { name: 'Asset', color: '#3b82f6', icon: 'solar:box-bold-duotone' },
    { name: 'Explore', color: '#10b981', icon: 'solar:compass-bold-duotone' },
    { name: 'Inspiration', color: '#eab308', icon: 'solar:lightbulb-bold-duotone' },
    { name: 'Learn', color: '#06b6d4', icon: 'solar:book-bookmark-bold-duotone' },
    { name: 'Team', color: '#0ea5e9', icon: 'solar:user-circle-bold-duotone' },
    { name: 'Tool', color: '#64748b', icon: 'solar:settings-bold-duotone' }
  ];

  const resources = [
    { title: 'Art of the Title', desc: 'The definitive resource for title sequence design, spanning the film, TV, and beyond.', type: 'Explore', tags: ['Video & Motion'], url: 'https://artofthetitle.com/', img: 'img/resources/art_of_the_title_0.jpg' },
    { title: 'Artstation', desc: 'ArtStation is the leading showcase platform for games, film, media & entertainment artists.', type: 'Explore', tags: ['Game & Cinematic'], url: 'https://www.artstation.com/', img: 'img/resources/artstation_1.jpg' },
    { title: 'Awwwards', desc: 'Recognizing and promoting the best in innovative web design through awards and inspiration.', type: 'Explore', tags: ['Web Design/Dev'], url: 'https://www.awwwards.com/', img: 'img/resources/awwwards_2.jpg' },
    { title: 'Behance', desc: 'Showcase and discover the latest work from top online portals...', type: 'Explore', tags: ['General'], url: 'https://www.behance.net/', img: 'img/resources/behance_3.jpg' },
    { title: 'bentogrids', desc: 'Bento Grids is a curated collection of tiles-based layouts that were popularized by Apple...', type: 'Explore', tags: ['Product Design', 'Web Design/Dev'], url: 'https://bentogrids.com/', img: 'img/resources/bentogrids_4.jpg' },
    { title: 'CSS Design Awards', desc: 'Showcasing and awarding the best websites for outstanding creativity and design innovation.', type: 'Explore', tags: ['Web Design/Dev'], url: 'https://www.cssdesignawards.com/', img: 'img/resources/css_design_awards_5.jpg' },
    { title: 'CSS Winner', desc: 'A web design award platform showcasing the best CSS-based websites...', type: 'Explore', tags: ['Web Design/Dev'], url: 'https://www.csswinner.com/', img: 'img/resources/css_winner_6.jpg' },
    { title: 'curated.design', desc: 'Web design inspiration catalog', type: 'Explore', tags: ['Web Design/Dev'], url: 'https://www.curated.design/', img: 'img/resources/curated_design_7.jpg' },
    { title: 'Design Systems', desc: 'Best-in-class Design Systems with components and foundations references...', type: 'Explore', tags: ['Product Design', 'Web Design/Dev'], url: 'https://designsystemsrepo.com/', img: 'img/resources/design_systems_8.jpg' },
    { title: 'Dribbble', desc: 'Discover the world’s top designers & creatives, and get hired for creative work.', type: 'Explore', tags: ['General'], url: 'https://dribbble.com/', img: 'img/resources/dribbble_9.jpg' },
    { title: 'FILMGRAB', desc: 'An archive of high-quality film stills for your inspiration and enjoyment.', type: 'Explore', tags: ['Game & Cinematic'], url: 'https://film-grab.com/', img: 'img/resources/filmgrab_10.jpg' },
    { title: 'Fonts In Use', desc: 'A comprehensive archive of typographic design, showcasing fonts used in real-world...', type: 'Explore', tags: ['Graphics'], url: 'https://fontsinuse.com/', img: 'img/resources/fonts_in_use_11.jpg' },
    { title: 'httpster', desc: 'Web design inspiration from all over the world', type: 'Explore', tags: ['Web Design/Dev'], url: 'https://httpster.net/', img: 'img/resources/httpster_12.jpg' },
    { title: 'Land-book', desc: 'Land-book - website design inspiration gallery', type: 'Explore', tags: ['Web Design/Dev'], url: 'https://land-book.com/', img: 'img/resources/land_book_13.jpg' },
    { title: 'Landing Love', desc: 'A curated gallery of the best landing page designs for inspiration...', type: 'Explore', tags: ['Web Design/Dev'], url: 'https://www.landing.love/', img: 'img/resources/landing_love_14.jpg' },
    { title: 'Lapa Ninja', desc: 'A gallery of the best landing page designs for inspiration and insights...', type: 'Explore', tags: ['Web Design/Dev'], url: 'https://www.lapa.ninja/', img: 'img/resources/lapa_ninja_15.jpg' },
    { title: 'Logo System', desc: 'Get inspired by exploring this library of real and fictional logos.', type: 'Explore', tags: ['Brand Identity', 'Typography'], url: 'https://logosystem.co/', img: 'img/resources/logo_system_16.jpg' },
    { title: 'MaxiBestOf', desc: 'Daily feed of websites & fonts inspiration', type: 'Explore', tags: ['Web Design/Dev'], url: 'https://maxibestof.one/', img: 'img/resources/maxibestof_17.jpg' },
    { title: 'Motionographer', desc: 'Inspiring the motion design community to create, share, and stay connected.', type: 'Explore', tags: ['Video & Motion'], url: 'https://motionographer.com/', img: 'img/resources/motionographer_18.jpg' },
    { title: 'Pinterest', desc: 'Pinterest is a visual discovery engine for finding ideas like recipes, home and style inspiration...', type: 'Explore', tags: ['General'], url: 'https://www.pinterest.com/', img: 'img/resources/pinterest_19.jpg' },
    
    // Additional Tech, PM & Learn additions
    { title: 'Notion', desc: 'The all-in-one workspace for your notes, tasks, wikis, and databases.', type: 'Tool,Team', tags: ['Tool', 'Team'], url: 'https://www.notion.so/', img: 'img/resources/notion_20.jpg' },
    { title: 'Linear', desc: 'A better way to build products. Meet the new standard for modern software development.', type: 'Tool', tags: ['Product Management', 'Productivity'], url: 'https://linear.app/', img: 'img/resources/linear_21.jpg' },
    { title: 'Figma', desc: 'The collaborative interface design tool. Figma connects everyone in the design process.', type: 'Tool', tags: ['Product Design', 'UI/UX'], url: 'https://www.figma.com/', img: 'img/resources/figma_22.jpg' },
    { title: 'Miro', desc: 'The visual collaboration platform for every team. Create your next big thing.', type: 'Tool', tags: ['Product Management', 'Whiteboard'], url: 'https://miro.com/', img: 'img/resources/miro_23.jpg' },
    { title: 'Product Hunt', desc: 'Product Hunt is a curation of the best new products, every day.', type: 'Explore', tags: ['Product Management', 'Discovery'], url: 'https://www.producthunt.com/', img: 'img/resources/product_hunt_24.jpg' },
    { title: 'Substack', desc: 'A platform for independent writers to publish their work and make money.', type: 'Learn', tags: ['Reading', 'Newsletters'], url: 'https://substack.com/', img: 'img/resources/substack_25.jpg' },
    { title: 'Medium', desc: 'Where good ideas find you. Read and share new perspectives on just about any topic.', type: 'Learn', tags: ['Reading', 'Articles'], url: 'https://medium.com/', img: 'img/resources/medium_26.jpg' },
    { title: 'Lenny\'s Newsletter', desc: 'A highly respected newsletter on building product, driving growth, and working with teams.', type: 'Learn', tags: ['Product Management', 'Newsletters'], url: 'https://www.lennysnewsletter.com/', img: 'img/resources/lenny_27.jpg' },
    { title: 'Reforge', desc: 'Master classes for experienced professionals in product management, marketing, and engineering.', type: 'Learn', tags: ['Product Management', 'Courses'], url: 'https://www.reforge.com/', img: 'img/resources/reforge_28.jpg' },
    { title: 'Excalidraw', desc: 'Virtual whiteboard for sketching hand-drawn like diagrams. Collaborative and end-to-end encrypted.', type: 'Tool', tags: ['Whiteboard', 'Wireframing'], url: 'https://excalidraw.com/', img: 'img/resources/excalidraw_29.jpg' },
    { title: 'Perplexity AI', desc: 'An AI-powered search engine that provides intelligent and well-researched answers.', type: 'AI', tags: ['Search', 'Research'], url: 'https://www.perplexity.ai/', img: 'img/resources/perplexity_ai_30.jpg' },
    { title: 'Anthropic Claude', desc: 'A next-generation AI assistant built for work and trained to be safe, accurate, and helpful.', type: 'AI', tags: ['LLM', 'Productivity'], url: 'https://claude.ai/', img: 'img/resources/anthropic_claude_31.jpg' },
    { title: 'Midjourney', desc: 'An independent research lab exploring new mediums of thought and expanding the imaginative powers of the human species.', type: 'AI', tags: ['Generative Art', 'Design'], url: 'https://www.midjourney.com/', img: 'img/resources/midjourney_32.jpg' },
    { title: 'Runway', desc: 'Advancing creativity with artificial intelligence. Offers generative AI tools for video and imagery.', type: 'AI', tags: ['Video', 'Generative AI'], url: 'https://runwayml.com/', img: 'img/resources/runway_33.jpg' },
    { title: 'Vercel', desc: 'Vercel is the platform for frontend developers, providing the speed and reliability innovators need.', type: 'Tool', tags: ['Web Design/Dev', 'Hosting'], url: 'https://vercel.com/', img: 'img/resources/vercel_34.jpg' },
    { title: 'Github', desc: 'GitHub is where over 100 million developers shape the future of software, together.', type: 'Tool', tags: ['Web Design/Dev', 'Collaboration'], url: 'https://github.com/', img: 'img/resources/github_35.jpg' },
    { title: 'Jira', desc: 'The #1 software development tool used by agile teams. Track issues and projects.', type: 'Tool', tags: ['Product Management', 'Agile'], url: 'https://www.atlassian.com/software/jira', img: 'img/resources/jira_36.jpg' },
    { title: 'Typeform', desc: 'People-friendly forms and surveys. Turn a list of questions into a friendly conversation.', type: 'Tool', tags: ['User Research', 'Forms'], url: 'https://www.typeform.com/', img: 'img/resources/typeform_37.jpg' },
    { title: 'Maze', desc: 'Continuous product discovery platform to collect user insights, unmoderated user testing, and surveys.', type: 'Tool', tags: ['User Research', 'Testing'], url: 'https://maze.co/', img: 'img/resources/maze_38.jpg' },
    { title: 'Hotjar', desc: 'Understand how users are really experiencing your site without drowning in numbers.', type: 'Tool', tags: ['Analytics', 'User Research'], url: 'https://www.hotjar.com/', img: 'img/resources/hotjar_39.jpg' },
    { title: 'Mixpanel', desc: 'Build better products with powerful, self-serve product analytics.', type: 'Tool', tags: ['Analytics', 'Product Management'], url: 'https://mixpanel.com/', img: 'img/resources/mixpanel_40.jpg' },
    { title: 'Amplitude', desc: 'A digital analytics platform that helps companies unlock the power of their products.', type: 'Tool', tags: ['Analytics', 'Product Management'], url: 'https://amplitude.com/', img: 'img/resources/amplitude_41.jpg' },
    { title: 'Asana', desc: 'Manage your team\'s work, projects, and tasks online.', type: 'Tool', tags: ['Productivity', 'Project Management'], url: 'https://asana.com/', img: 'img/resources/asana_42.jpg' },
    { title: 'ClickUp', desc: 'One app to replace them all. Tasks, docs, chat, goals, and more.', type: 'Tool', tags: ['Productivity', 'Project Management'], url: 'https://clickup.com/', img: 'img/resources/clickup_43.jpg' },
    { title: 'Coursera', desc: 'Build skills with courses, certificates, and degrees online from world-class universities.', type: 'Learn', tags: ['Courses', 'Education'], url: 'https://www.coursera.org/', img: 'img/resources/coursera_44.jpg' },
    { title: 'Udemy', desc: 'An online learning and teaching marketplace with over 213000 courses and 62 million students.', type: 'Learn', tags: ['Courses', 'Education'], url: 'https://www.udemy.com/', img: 'img/resources/udemy_45.jpg' },
    { title: 'O\'Reilly', desc: 'Gain technology and business knowledge and hone your skills with learning resources.', type: 'Learn', tags: ['Books', 'Education'], url: 'https://www.oreilly.com/', img: 'img/resources/o_46.jpg' },
    { title: 'Y Combinator Startup Library', desc: 'A collection of the most valuable resources for startup founders.', type: 'Learn', tags: ['Startups', 'Business'], url: 'https://www.ycombinator.com/library', img: 'img/resources/y_combinator_startup_library_47.jpg' },
    { title: 'First Round Review', desc: 'Tactical advice for startups and tech companies from First Round Capital.', type: 'Learn', tags: ['Startups', 'Articles'], url: 'https://review.firstround.com/', img: 'img/resources/first_round_review_48.jpg' },
    { title: 'Harvard Business Review', desc: 'Find new ideas and classic advice on strategy, innovation and leadership.', type: 'Learn', tags: ['Business', 'Reading'], url: 'https://hbr.org/', img: 'img/resources/harvard_business_review_49.jpg' },
    { title: 'Lumen5', desc: 'Lumen5 is a video creation platform designed for brands and businesses to produce engaging video content.', type: 'AI', tags: ['Video', 'Marketing'], url: 'https://lumen5.com/', img: 'img/resources/lumen5_50.jpg' },
    { title: 'Descript', desc: 'There’s a new way to make video and podcasts. A good way.', type: 'AI', tags: ['Video & Motion', 'Audio'], url: 'https://www.descript.com/', img: 'img/resources/descript_51.jpg' },
    { title: 'Copy.ai', desc: 'Write better copy, faster, with AI. Elevate your content creation.', type: 'AI', tags: ['Writing', 'Marketing'], url: 'https://www.copy.ai/', img: 'img/resources/copy_ai_52.jpg' },
    { title: 'Jasper', desc: 'Create amazing blog posts, art & images, marketing copy, sales emails, SEO content, and more.', type: 'AI', tags: ['Writing', 'Marketing'], url: 'https://www.jasper.ai/', img: 'img/resources/jasper_53.jpg' },
    { title: 'Gamma', desc: 'A new medium for presenting ideas, powered by AI. Create beautiful, engaging content.', type: 'AI', tags: ['Presentations', 'Design'], url: 'https://gamma.app/', img: 'img/resources/gamma_54.jpg' },
    { title: 'Otter.ai', desc: 'Get an AI meeting assistant that records audio, writes notes, automatically captures slides.', type: 'AI', tags: ['Productivity', 'Transcription'], url: 'https://otter.ai/', img: 'img/resources/otter_ai_55.jpg' },
    { title: 'Spline', desc: 'Spline is a free 3D design tool with real-time collaboration to create web interactive experiences.', type: 'Tool', tags: ['3D', 'Web Design/Dev'], url: 'https://spline.design/', img: 'img/resources/spline_56.jpg' },
    { title: 'Webflow', desc: 'Create custom, professional websites without writing code.', type: 'Tool', tags: ['Web Design/Dev', 'No-Code'], url: 'https://webflow.com/', img: 'img/resources/webflow_57.jpg' },
    { title: 'Framer', desc: 'The web builder for creative pros. Design and ship your dream site in minutes.', type: 'Tool', tags: ['Web Design/Dev', 'No-Code'], url: 'https://www.framer.com/', img: 'img/resources/framer_58.jpg' },
    { title: 'Stack Overflow', desc: 'Where developers learn, share, and build careers.', type: 'Learn', tags: ['Web Design/Dev', 'Community'], url: 'https://stackoverflow.com/', img: 'img/resources/stack_overflow_59.jpg' },
    { title: 'CodePen', desc: 'A social development environment for front-end designers and developers.', type: 'Tool', tags: ['Web Design/Dev', 'Community'], url: 'https://codepen.io/', img: 'img/resources/codepen_60.jpg' },
    { title: 'Replit', desc: 'The collaborative browser based IDE with AI support to build software faster.', type: 'Tool', tags: ['Web Design/Dev', 'IDE'], url: 'https://replit.com/', img: 'img/resources/replit_61.jpg' },
    { title: 'Little Alchemy 2', desc: 'A playful and relaxing game where you mix items to create the world from scratch.', type: 'Tool', tags: ['Fun', 'Games'], url: 'https://littlealchemy2.com/', img: 'img/resources/little_alchemy_2_62.jpg' },
    { title: 'Neal.fun', desc: 'A collection of fun, interactive web experiments and games.', type: 'Tool', tags: ['Fun', 'Experiments'], url: 'https://neal.fun/', img: 'img/resources/neal_fun_63.jpg' },
    { title: 'Window Swap', desc: 'Open a new window somewhere in the world to relax and look outside.', type: 'Tool', tags: ['Fun', 'Relaxation'], url: 'https://www.window-swap.com/', img: 'img/resources/window_swap_64.jpg' },
    { title: 'Drive & Listen', desc: 'Listen to local radio stations while driving through cities around the world.', type: 'Tool', tags: ['Fun', 'Relaxation'], url: 'https://driveandlisten.herokuapp.com/', img: 'img/resources/drive___listen_65.jpg' },
    { title: 'Radiooooo', desc: 'The musical time machine. Pick a country, pick a decade, and listen to the music of that era.', type: 'Tool', tags: ['Fun', 'Music'], url: 'https://radiooooo.com/', img: 'img/resources/radiooooo_66.jpg' },
    { title: 'Pointer Pointer', desc: 'Move your cursor and the site will find a photo of someone pointing exactly at it.', type: 'Tool', tags: ['Fun', 'Useless'], url: 'https://pointerpointer.com/', img: 'img/resources/pointer_pointer_67.jpg' },
    { title: 'The Useless Web', desc: 'A site that will take you to a random, usually pointless, website.', type: 'Tool', tags: ['Fun', 'Discovery'], url: 'https://theuselessweb.com/', img: 'img/resources/the_useless_web_68.jpg' },
    { title: 'freeCodeCamp', desc: 'Learn to code — for free. Build projects. Earn certifications.', type: 'Learn', tags: ['Web Design/Dev', 'Education'], url: 'https://www.freecodecamp.org/', img: 'img/resources/freecodecamp_69.jpg' }
  ];

  let activeFilterPill = 'All';

  const uniqueTags = Array.from(new Set(resources.flatMap(r => r.tags))).sort();

  function render() {

    return `
      <div class="resources-layout animate-in stagger-1">
        <aside class="res-sidebar">
          
          <div class="res-sidebar-section">
            <div class="res-sidebar-title">Favorites</div>
            <div class="res-sidebar-item ${activeFilterPill === 'All' ? 'active' : ''}" data-cat="All" onclick="window.setResourcePill('All', this)">
              <span class="iconify" data-icon="solar:folder-with-files-bold-duotone" style="margin-right: 12px; font-size: 16px; color: var(--accent-primary);"></span>
              All Resources
            </div>
          </div>

          <div class="res-sidebar-section">
            <div class="res-sidebar-title">Type</div>
            ${resourceCategories.map(cat => `
              <div class="res-sidebar-item ${activeFilterPill === cat.name ? 'active' : ''}" data-cat="${cat.name}" onclick="window.setResourcePill('${cat.name}', this)">
                <span class="iconify" data-icon="solar:folder-bold-duotone" style="margin-right: 12px; font-size: 16px; color: ${cat.color};"></span>
                ${cat.name}
              </div>
            `).join('')}
          </div>

          <div class="res-sidebar-section">
            <div class="res-sidebar-title">Tags</div>
            ${uniqueTags.map(tag => `
              <div class="res-tag-list-item">
                <div style="display: flex; align-items: center;">
                  <div class="res-tag-box"></div>
                  ${tag}
                </div>
                <span style="font-size: 10px; color: var(--text-tertiary);">${resources.filter(r => r.tags.includes(tag)).length}</span>
              </div>
            `).join('')}
          </div>

        </aside>

        <main class="res-main">
          <div class="ios-page-title">Resources</div>
          
          <div class="res-topbar">
            <!-- Search is now prominently featured inside the content area for better UX -->
            <div style="flex: 1;"></div>
            <div style="display: flex; gap: 8px; color: var(--text-muted);">
              <span class="iconify" data-icon="solar:widget-3-linear" style="cursor:pointer; color: var(--text-primary);"></span>
              <span class="iconify" data-icon="solar:list-linear" style="cursor:pointer;"></span>
            </div>
          </div>
          
          <div class="res-content-area" id="res-grid-container">
            
            <div class="resources-search-wrap animate-in stagger-2">
              <div class="resources-search-input-box">
                <span class="iconify" data-icon="solar:magnifer-linear"></span>
                <input type="text" id="res-search-input-main" placeholder="Search resources..." oninput="window.filterResourcesByDOM()">
              </div>
              <div class="resources-filter-pills">
                <button class="resource-pill active" data-cat="All" onclick="window.setResourcePill('All', this)">All</button>
                ${resourceCategories.map(cat => `
                  <button class="resource-pill" data-cat="${cat.name}" onclick="window.setResourcePill('${cat.name}', this)">${cat.name}</button>
                `).join('')}
              </div>
            </div>

            <div class="res-empty-state" id="res-empty-state" style="display: none;">
              <span class="iconify" data-icon="solar:inbox-bold-duotone"></span>
              <div id="res-empty-text">No resources found</div>
            </div>

            <div class="res-grid" id="res-cards-grid">
              ${resources.map(res => {
                const types = res.type.split(',');
                const typeColor = resourceCategories.find(c => c.name === types[0])?.color || 'var(--accent-primary)';
                return `
                  <a href="${res.url}" target="_blank" rel="noopener noreferrer" class="res-card live-filter-card animate-on-scroll" data-title="${res.title.replace(/"/g, '&quot;').toLowerCase()}" data-desc="${res.desc.replace(/"/g, '&quot;').toLowerCase()}" data-type="${res.type}" data-tags="${res.tags.join(' ').toLowerCase()}" style="transition: opacity 0.1s ease, transform 0.1s ease;">
                    <div class="res-card-img" style="background: url('${res.img}') center/cover no-repeat;" onerror="this.style.backgroundImage='url(https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=300&auto=format&fit=crop&grayscale)'"><img src="${res.img}" style="display:none" onerror="this.onerror=null; this.parentElement.style.backgroundImage='url(https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=300&auto=format&fit=crop&grayscale)'"></div>
                    <div class="res-card-body">
                      <div class="res-card-title">${res.title}</div>
                      <div class="res-card-desc">${res.desc}</div>
                      <div class="res-card-footer">
                        <div class="res-tags">
                          ${types.map(t => { const c = resourceCategories.find(cat => cat.name === t.trim())?.color || 'var(--accent-primary)'; return `<span class="res-tag res-tag-primary" style="background: ${c}20; color: ${c};">${t.trim()}</span>`; }).join('')}
                          ${res.tags.slice(0, 2).map(tag => `<span class="res-tag">${tag}</span>`).join('')}
                          ${res.tags.length > 2 ? `<span class="res-tag">+${res.tags.length - 2}</span>` : ''}
                        </div>
                        <span class="iconify res-link-icon" data-icon="solar:square-top-down-linear"></span>
                      </div>
                    </div>
                  </a>
                `;
              }).join('')}
            </div>
          </div>

        </main>
      </div>
    `;
  }

  function afterRender(container) {
    if (window.Iconify) {
      window.Iconify.scan(container);
    }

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

  window.setResourcePill = function(catName, btnEl) {
    document.querySelectorAll('.resource-pill').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.res-sidebar-item').forEach(b => b.classList.remove('active'));
    if (btnEl) btnEl.classList.add('active');
    
    // Sync active states across both sidebar and pills
    const matchingPill = document.querySelector(`.resource-pill[data-cat="${catName}"]`);
    if (matchingPill) matchingPill.classList.add('active');
    
    const matchingSidebar = document.querySelector(`.res-sidebar-item[data-cat="${catName}"]`);
    if (matchingSidebar) matchingSidebar.classList.add('active');

    activeFilterPill = catName;
    window.filterResourcesByDOM();
  };

  window.filterResourcesByDOM = function() {
    const inputEl = document.getElementById('res-search-input-main');
    const query = inputEl ? inputEl.value.toLowerCase().trim() : '';
    const cards = document.querySelectorAll('.live-filter-card');
    let visibleCount = 0;

    cards.forEach(card => {
      const title = card.getAttribute('data-title');
      const desc = card.getAttribute('data-desc');
      const type = card.getAttribute('data-type');
      const tags = card.getAttribute('data-tags');

      const matchesCat = activeFilterPill === 'All' || type.split(',').includes(activeFilterPill);
      const matchesSearch = query === '' || title.includes(query) || desc.includes(query) || type.toLowerCase().includes(query) || tags.includes(query);

      if (matchesCat && matchesSearch) {
        card.style.display = 'flex';
        // Need a tiny timeout to allow display:flex to apply before changing opacity for transition
        setTimeout(() => {
          card.style.opacity = '1';
          card.style.transform = 'scale(1)';
        }, 10);
        visibleCount++;
      } else {
        card.style.opacity = '0';
        card.style.transform = 'scale(0.95)';
        setTimeout(() => {
          if (card.style.opacity === '0') {
            card.style.display = 'none';
          }
        }, 100); // match transition duration
      }
    });

    const emptyState = document.getElementById('res-empty-state');
    const emptyText = document.getElementById('res-empty-text');
    if (visibleCount === 0) {
      setTimeout(() => {
         emptyState.style.display = 'flex';
         emptyText.innerText = query ? `No resources found for '${query}'` : 'No resources found';
      }, 100);
    } else {
      emptyState.style.display = 'none';
    }
  };

  return { render, afterRender, getResources: () => resources, getCategories: () => resourceCategories };
})();
