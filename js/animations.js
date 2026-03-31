/* ============================================
   BAT24 — Animation Controller
   ============================================ */

const AnimationController = (() => {
  let observer = null;

  function init() {
    // Create intersection observer for scroll-triggered animations
    observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });
  }

  function observeElements(container) {
    if (!observer) init();
    
    const elements = container.querySelectorAll('.animate-on-scroll');
    elements.forEach(el => {
      observer.observe(el);
    });
  }

  // Stagger animations for a group of elements
  function staggerIn(elements, baseDelay = 0, increment = 100) {
    elements.forEach((el, i) => {
      el.style.animationDelay = `${baseDelay + (i * increment)}ms`;
    });
  }

  // Typewriter effect
  function typewriter(element, text, speed = 50) {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      element.textContent = text;
      element.style.visibility = 'visible';
      return Promise.resolve();
    }
    return new Promise(resolve => {
      let i = 0;
      element.textContent = '';
      element.style.visibility = 'visible';
      
      function type() {
        if (i < text.length) {
          element.textContent += text.charAt(i);
          i++;
          setTimeout(type, speed);
        } else {
          resolve();
        }
      }
      type();
    });
  }

  // Counter animation
  function countUp(element, target, duration = 2000) {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      element.textContent = target;
      return;
    }
    let start = 0;
    const startTime = performance.now();
    
    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
      const current = Math.floor(eased * target);
      
      element.textContent = current;
      
      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        element.textContent = target;
      }
    }
    
    requestAnimationFrame(update);
  }

  return { init, observeElements, staggerIn, typewriter, countUp };
})();

AnimationController.init();
