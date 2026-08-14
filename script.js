/**
 * Advanced Portfolio Features
 * - Theme toggle with system preference detection
 * - Local storage persistence
 * - Smooth transitions
 * - Accessibility-first implementation
 */

(() => {
  // ============ THEME MANAGEMENT ============
  const THEME_KEY = 'portfolio-theme-preference';
  const toggle = document.getElementById('theme-toggle');
  const root = document.documentElement;

  /**
   * Apply theme to document
   * Updates data-theme attribute and button state
   */
  function applyTheme(theme) {
    if (theme === 'dark') {
      root.setAttribute('data-theme', 'dark');
    } else {
      root.removeAttribute('data-theme');
    }

    if (toggle) {
      const isDark = theme === 'dark';
      toggle.setAttribute('aria-pressed', String(isDark));
      toggle.textContent = isDark ? '☀' : '☾'; // Show opposite icon
      toggle.style.transition = 'all var(--transition-base)';
    }
  }

  /**
   * Get user's theme preference
   * Priority: 1. Saved localStorage, 2. System preference, 3. Light (default)
   */
  function getPreferredTheme() {
    // Check saved preference
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'light' || saved === 'dark') return saved;

    // Check system preference
    if (window.matchMedia) {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      return prefersDark ? 'dark' : 'light';
    }

    return 'light'; // Fallback
  }

  /**
   * Initialize theme on page load
   */
  function initializeTheme() {
    const theme = getPreferredTheme();
    applyTheme(theme);
  }

  /**
   * Handle theme toggle
   */
  if (toggle) {
    toggle.addEventListener('click', () => {
      const current = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      const next = current === 'dark' ? 'light' : 'dark';
      
      // Apply theme with smooth transition
      applyTheme(next);
      
      // Persist preference
      localStorage.setItem(THEME_KEY, next);
      
      // Announce change to screen readers
      const announcement = document.createElement('div');
      announcement.className = 'sr-only';
      announcement.setAttribute('role', 'status');
      announcement.setAttribute('aria-live', 'polite');
      announcement.textContent = `Theme changed to ${next} mode`;
      document.body.appendChild(announcement);
      
      setTimeout(() => announcement.remove(), 1000);
    });

    // Listen for system theme changes
    if (window.matchMedia) {
      const darkModeQuery = window.matchMedia('(prefers-color-scheme: dark)');
      darkModeQuery.addListener((e) => {
        if (!localStorage.getItem(THEME_KEY)) {
          applyTheme(e.matches ? 'dark' : 'light');
        }
      });
    }
  }

  // Initialize theme on page load
  initializeTheme();

  // ============ UTILITIES ============

  /**
   * Update current year in footer
   */
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  /**
   * Add animation to elements as they enter viewport
   * (Intersection Observer pattern)
   */
  function initializeIntersectionObserver() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });

    // Observe all project cards and sections
    const elementsToObserve = document.querySelectorAll(
      '.project-card, .about, .skills, .projects, .contact'
    );
    
    elementsToObserve.forEach(el => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(20px)';
      el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
      observer.observe(el);
    });
  }

  // Initialize intersection observer if supported
  if ('IntersectionObserver' in window) {
    initializeIntersectionObserver();
  }

  /**
   * Add smooth scroll behavior to anchor links
   */
  function initializeSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        
        // Skip if it's just "#"
        if (href === '#') return;
        
        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      });
    });
  }

  // Initialize smooth scroll
  initializeSmoothScroll();

})();