/**
 * Mark Angelo Tolentino — Portfolio Interactive Script
 * Pure Vanilla JavaScript (ES Module, zero external frameworks)
 */

function initApp() {
  initThemeToggle();
  initDesignToggle();
  initMobileMenu('mobile-menu-toggle', 'mobile-drawer', 768);
  initMobileMenu('bento-mobile-toggle', 'bento-mobile-drawer', 1024);
  initActiveNavigation();
  initBentoNavigation();
  initScrollReveal();
  initArchitectureInspector();
  initSkillFilters();
  initProjectFilters();
  initClientGallerySwitchers();
  initProjectModal();
  initCopyEmail();
  initContactForm();
  initToolsCarousel();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}

/* --------------------------------------------------------------------------
   0. Theme Switcher (Light / Dark)
   -------------------------------------------------------------------------- */
function initThemeToggle() {
  const toggleBtns = document.querySelectorAll('[data-theme-toggle]');
  const labelEls = document.querySelectorAll('[data-theme-label]');
  const themeColorMeta = document.querySelector('meta[name="theme-color"]');
  if (!toggleBtns.length) return;

  const applyTheme = (theme) => {
    const isLight = theme === 'light';
    document.documentElement.setAttribute('data-theme', theme);
    toggleBtns.forEach((btn) => {
      btn.setAttribute('aria-pressed', String(isLight));
      btn.setAttribute(
        'aria-label',
        isLight ? 'Switch to dark theme' : 'Switch to light theme'
      );
    });
    labelEls.forEach((el) => {
      el.textContent = isLight ? 'Dark' : 'Light';
    });
    if (themeColorMeta) {
      themeColorMeta.setAttribute('content', isLight ? '#f8fafc' : '#060a14');
    }
  };

  let initialTheme = document.documentElement.getAttribute('data-theme');
  if (initialTheme !== 'light' && initialTheme !== 'dark') {
    initialTheme = 'dark';
  }
  applyTheme(initialTheme);

  toggleBtns.forEach((btn) => {
    if (!btn.hasAttribute('onclick')) {
      btn.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme');
        const next = current === 'light' ? 'dark' : 'light';
        applyTheme(next);
        try {
          localStorage.setItem('mat-theme', next);
        } catch {
          // Ignore storage errors in restricted contexts
        }
      });
    }
  });
}

/* --------------------------------------------------------------------------
   0b. Design Switcher (Classic / Bento)
   -------------------------------------------------------------------------- */
function initDesignToggle() {
  const designBtns = document.querySelectorAll('[data-design-toggle]');
  if (!designBtns.length) return;

  const applyDesign = (design) => {
    const isBento = design === 'bento';
    document.documentElement.setAttribute('data-design', design);
    designBtns.forEach((btn) => {
      btn.setAttribute('aria-pressed', String(isBento));
      btn.setAttribute(
        'aria-label',
        isBento ? 'Change design to classic layout' : 'Change design to bento layout'
      );
      btn.setAttribute(
        'title',
        isBento ? 'Switch back to Classic layout' : 'Switch to Bento layout'
      );
    });
  };

  let initialDesign = document.documentElement.getAttribute('data-design');
  if (initialDesign !== 'bento' && initialDesign !== 'classic') {
    initialDesign = 'classic';
  }
  applyDesign(initialDesign);

  designBtns.forEach((btn) => {
    if (!btn.hasAttribute('onclick')) {
      btn.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-design');
        const next = current === 'bento' ? 'classic' : 'bento';
        applyDesign(next);
        try {
          localStorage.setItem('mat-design', next);
        } catch {
          // Ignore storage errors in restricted contexts
        }
        window.scrollTo({ top: 0, behavior: 'auto' });
      });
    }
  });
}

/* --------------------------------------------------------------------------
   1. Mobile Hamburger Menu
   -------------------------------------------------------------------------- */
function initMobileMenu(toggleId, drawerId, desktopBreakpoint) {
  const toggleBtn = document.getElementById(toggleId);
  const drawer = document.getElementById(drawerId);
  if (!toggleBtn || !drawer) return;

  const links = drawer.querySelectorAll('a');

  const closeMenu = () => {
    toggleBtn.setAttribute('aria-expanded', 'false');
    drawer.hidden = true;
  };

  toggleBtn.addEventListener('click', () => {
    const isExpanded = toggleBtn.getAttribute('aria-expanded') === 'true';
    toggleBtn.setAttribute('aria-expanded', String(!isExpanded));
    drawer.hidden = isExpanded;
  });

  links.forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && toggleBtn.getAttribute('aria-expanded') === 'true') {
      closeMenu();
      toggleBtn.focus();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth >= desktopBreakpoint) {
      closeMenu();
    }
  });
}

/* --------------------------------------------------------------------------
   2. Active Navigation Highlighting on Scroll (Classic & Bento)
   -------------------------------------------------------------------------- */
function initActiveNavigation() {
  const navLinks = document.querySelectorAll('.nav-link[data-nav]');
  const sections = document.querySelectorAll('#main-content section[id]');
  if (!navLinks.length || !sections.length) return;

  const setActive = (id) => {
    navLinks.forEach((link) => {
      const target = link.getAttribute('data-nav');
      link.classList.toggle('active', target === id);
    });
  };

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-35% 0px -55% 0px',
        threshold: 0,
      }
    );

    sections.forEach((section) => observer.observe(section));
  }
}

function initBentoNavigation() {
  const navLinks = document.querySelectorAll('.bento-nav-link[data-bento-nav]');
  const sections = document.querySelectorAll('#bento-main section[id]');
  if (!navLinks.length || !sections.length) return;

  const setActive = (id) => {
    navLinks.forEach((link) => {
      const target = link.getAttribute('data-bento-nav');
      link.classList.toggle('active', target === id);
    });
  };

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      const target = link.getAttribute('data-bento-nav');
      if (target) setActive(target);
    });
  });

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        if (document.documentElement.getAttribute('data-design') !== 'bento') return;
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-25% 0px -60% 0px',
        threshold: 0,
      }
    );

    sections.forEach((section) => observer.observe(section));
  }
}

/* --------------------------------------------------------------------------
   3. Scroll Reveal Animations
   -------------------------------------------------------------------------- */
function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal');
  if (!elements.length) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.08,
      rootMargin: '0px 0px -40px 0px',
    }
  );

  elements.forEach((el) => observer.observe(el));
}

/* --------------------------------------------------------------------------
   4. Hero Cloud Architecture Interactive Node Inspector
   -------------------------------------------------------------------------- */
function initArchitectureInspector() {
  const nodes = document.querySelectorAll('.arch-node[data-arch-node]');
  const titleEl = document.getElementById('arch-inspector-title');
  const descEl = document.getElementById('arch-inspector-desc');
  if (!nodes.length || !titleEl || !descEl) return;

  const nodeDetails = {
    cloudflare: {
      title: 'Edge DNS, CDN & SSL Layer',
      desc: 'Cloudflare DNS management, SSL/TLS encryption, and edge caching protecting web endpoints before traffic reaches AWS.',
    },
    waf: {
      title: 'Perimeter Security & Load Balancing',
      desc: 'AWS WAF filtering malicious requests ahead of Elastic Load Balancing (ELB) for resilient traffic distribution.',
    },
    compute: {
      title: 'Compute & Hosting Layer',
      desc: 'Ubuntu Linux servers and containerized workloads serving Laravel REST APIs behind Apache and Elastic Load Balancing.',
    },
    frontend: {
      title: 'Frontend & Object Storage',
      desc: 'Responsive Vue.js and React.js web applications paired with Amazon S3 for static assets and media storage.',
    },
    data: {
      title: 'Database, Cache & Queuing',
      desc: 'Amazon RDS (MySQL) for relational persistence, Amazon ElastiCache for fast lookups, and Amazon SQS for background jobs.',
    },
    automation: {
      title: 'AI & Workflow Automation',
      desc: 'n8n orchestration connecting OpenAI API, webhooks, Google Sheets, Telegram, and third-party APIs to automate operations.',
    },
  };

  nodes.forEach((node) => {
    node.addEventListener('click', () => {
      const key = node.getAttribute('data-arch-node');
      const info = key ? nodeDetails[key] : null;
      if (!info) return;

      nodes.forEach((item) => item.classList.remove('active'));
      node.classList.add('active');
      titleEl.textContent = info.title;
      descEl.textContent = info.desc;
    });
  });
}

/* --------------------------------------------------------------------------
   5. Skills Category Filter (Scoped per Shell)
   -------------------------------------------------------------------------- */
function initSkillFilters() {
  const scopes = document.querySelectorAll('[data-skill-scope]');
  if (!scopes.length) return;

  scopes.forEach((scope) => {
    const tabs = scope.querySelectorAll('[data-skill-filter]');
    const cards = scope.querySelectorAll('.skill-card[data-category]');
    if (!tabs.length || !cards.length) return;

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const filter = tab.getAttribute('data-skill-filter');

        tabs.forEach((btn) => {
          const isActive = btn === tab;
          btn.classList.toggle('active', isActive);
          btn.setAttribute('aria-selected', String(isActive));
        });

        cards.forEach((card) => {
          const cat = card.getAttribute('data-category');
          const show = filter === 'all' || cat === filter;
          card.classList.toggle('is-hidden', !show);
        });
      });
    });
  });
}

/* --------------------------------------------------------------------------
   6. Project Domain Filter (Scoped per Shell)
   -------------------------------------------------------------------------- */
function initProjectFilters() {
  const scopes = document.querySelectorAll('[data-project-scope]');
  if (!scopes.length) return;

  scopes.forEach((scope) => {
    const tabs = scope.querySelectorAll('[data-project-filter]');
    const cards = scope.querySelectorAll('.project-card[data-project-category]');
    if (!tabs.length || !cards.length) return;

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const filter = tab.getAttribute('data-project-filter');

        tabs.forEach((btn) => {
          const isActive = btn === tab;
          btn.classList.toggle('active', isActive);
          btn.setAttribute('aria-selected', String(isActive));
        });

        cards.forEach((card) => {
          const rawCats = card.getAttribute('data-project-category') || '';
          const categories = rawCats.split(/\s+/).filter(Boolean);
          const show = filter === 'all' || (filter !== null && categories.includes(filter));
          card.classList.toggle('is-hidden', !show);
        });
      });
    });
  });
}

/* --------------------------------------------------------------------------
   6b. Client Card Screenshot Switcher
   -------------------------------------------------------------------------- */
function initClientGallerySwitchers() {
  const thumbButtons = document.querySelectorAll('.client-shot-thumb[data-shot-target]');
  if (!thumbButtons.length) return;

  thumbButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-shot-target');
      const src = btn.getAttribute('data-shot-src');
      const alt = btn.getAttribute('data-shot-alt');
      const caption = btn.getAttribute('data-shot-caption');
      if (!targetId || !src) return;

      const mainImg = document.getElementById(`${targetId}-active-img`);
      const mainCaption = document.getElementById(`${targetId}-active-caption`);
      if (mainImg) {
        mainImg.setAttribute('src', src);
        if (alt) mainImg.setAttribute('alt', alt);
      }
      if (mainCaption && caption) {
        mainCaption.textContent = caption;
      }

      document
        .querySelectorAll(`.client-shot-thumb[data-shot-target="${targetId}"]`)
        .forEach((item) => item.classList.remove('active'));
      btn.classList.add('active');
    });
  });
}

/* --------------------------------------------------------------------------
   7. Project Architecture Inspection Modal
   -------------------------------------------------------------------------- */
function initProjectModal() {
  const modal = document.getElementById('project-modal');
  const dialog = document.getElementById('modal-dialog');
  const closeBtn = document.getElementById('modal-close');
  const contactCta = document.getElementById('modal-contact-cta');
  const titleEl = document.getElementById('modal-title');
  const metaEl = document.getElementById('modal-meta');
  const summaryEl = document.getElementById('modal-summary');
  const listEl = document.getElementById('modal-list');
  const galleryEl = document.getElementById('modal-gallery');
  const galleryImgEl = document.getElementById('modal-gallery-img');
  const galleryCaptionEl = document.getElementById('modal-gallery-caption');
  const galleryTabsEl = document.getElementById('modal-gallery-tabs');
  const triggers = document.querySelectorAll('[data-modal-project]');

  if (!modal || !closeBtn || !titleEl || !metaEl || !summaryEl || !listEl || !triggers.length) {
    return;
  }

  let lastFocusedElement = null;

  const projectDetails = {
    'client-1': {
      meta: 'Client #1 · Community Web Platform · Full-Stack',
      title: 'Facebook Page Project',
      summary:
        'A dark-themed community platform modeled after a Facebook Group experience, featuring a social feed, admin governance tools, integrated Messenger chat, and group notifications.',
      items: [
        'Community Feed & Group Landing Page with multi-image post layouts, likes, comments, nested replies, group shortcuts, and member roles.',
        'Admin Workspace with overview stats, pending member approvals, member & role controls, auto-emails, audit logs, and customizable group identity/branding.',
        'Real-Time Messenger interface supporting member search, conversation list, message timestamps, and Seller/Admin role badges.',
        'Group Notifications center displaying pending member registrations, post likes, and direct navigation links.',
      ],
      screenshots: [
        {
          label: 'Feed',
          src: './assets/aistudio/Landing_page_5346c548.png',
          caption: 'Community Feed & Group Landing Page',
        },
        {
          label: 'Admin Tools',
          src: './assets/aistudio/admin_tools_b579fc26.png',
          caption: 'Admin Workspace & Group Settings',
        },
        {
          label: 'Messenger',
          src: './assets/aistudio/messenger_5bbebd66.png',
          caption: 'Real-Time Group Messenger',
        },
        {
          label: 'Notifications',
          src: './assets/aistudio/Notification_ed0c4f28.png',
          caption: 'Group Notifications Center',
        },
      ],
    },
    cloud: {
      meta: 'AWS Cloud · Security · High Availability',
      title: 'AWS Cloud Infrastructure',
      summary:
        'Designing, provisioning, and maintaining production cloud environments on AWS with layered edge protection, load balancing, and managed database services.',
      items: [
        'Cloud server deployment and management across Amazon EC2 and Amazon ECS.',
        'Managed relational database infrastructure using Amazon RDS.',
        'Perimeter cloud security using AWS WAF and Cloudflare DNS, CDN & Security.',
        'Traffic distribution and application hosting with Elastic Load Balancing (ELB), Amazon ElastiCache, Amazon SQS, and Amazon S3.',
      ],
    },
    web: {
      meta: 'Laravel · Vue.js · React.js · MySQL',
      title: 'Web Application Development',
      summary:
        'Developing maintainable backend APIs and responsive frontend interfaces tailored for database-driven business applications.',
      items: [
        'REST API architecture and backend services built with PHP and Laravel.',
        'Interactive, responsive frontend applications developed with Vue.js, React.js, JavaScript, HTML5, and CSS3.',
        'Structured MySQL schema design and third-party API integrations.',
        'End-to-end full-stack application deployment and post-launch maintenance.',
      ],
    },
    server: {
      meta: 'Ubuntu Linux · Apache · DNS · SSL',
      title: 'Server Administration',
      summary:
        'Configuring, securing, and troubleshooting Linux-based web servers to ensure reliable production application hosting.',
      items: [
        'Ubuntu / Linux server configuration, hardening, and routine maintenance.',
        'Apache Web Server setup and virtual host configuration for multi-app hosting.',
        'DNS configuration and SSL certificate management across Cloudflare and origin hosts.',
        'Production deployment workflows, log inspection, and server troubleshooting.',
      ],
    },
    ai: {
      meta: 'n8n · OpenAI API · Webhooks · APIs',
      title: 'AI Workflow Automation',
      summary:
        'Connecting APIs, webhooks, and AI models inside n8n to eliminate repetitive manual operations and streamline notifications.',
      items: [
        'Custom n8n workflow development with webhook triggers and conditional routing.',
        'AI-powered workflow integrations leveraging the OpenAI API.',
        'Automated social media publishing pipelines and scheduled content tasks.',
        'Reliable integrations across Google Sheets, Telegram notifications, and third-party REST APIs.',
      ],
    },
  };

  const renderModalShot = (shot) => {
    if (!galleryImgEl || !galleryCaptionEl) return;
    galleryImgEl.setAttribute('src', shot.src);
    galleryImgEl.setAttribute('alt', shot.caption);
    galleryCaptionEl.textContent = shot.caption;
  };

  const openModal = (key) => {
    const data = projectDetails[key];
    if (!data) return;

    lastFocusedElement = document.activeElement;
    metaEl.textContent = data.meta;
    titleEl.textContent = data.title;
    summaryEl.textContent = data.summary;
    listEl.innerHTML = '';

    data.items.forEach((text) => {
      const li = document.createElement('li');
      li.textContent = text;
      listEl.appendChild(li);
    });

    if (galleryEl && galleryTabsEl && dialog) {
      galleryTabsEl.innerHTML = '';
      if (Array.isArray(data.screenshots) && data.screenshots.length > 0) {
        dialog.classList.add('has-gallery');
        galleryEl.hidden = false;

        const isBento = document.documentElement.getAttribute('data-design') === 'bento';
        const activeImgEl =
          document.getElementById(isBento ? `bento-${key}-active-img` : `${key}-active-img`) ||
          document.getElementById(`${key}-active-img`);
        const activeSrc = activeImgEl ? activeImgEl.getAttribute('src') : null;
        let initialIndex = data.screenshots.findIndex((s) => s.src === activeSrc);
        if (initialIndex < 0) initialIndex = 0;

        renderModalShot(data.screenshots[initialIndex]);

        data.screenshots.forEach((shot, index) => {
          const tabBtn = document.createElement('button');
          tabBtn.type = 'button';
          tabBtn.className = `modal-gallery-tab${index === initialIndex ? ' active' : ''}`;
          tabBtn.textContent = shot.label;
          tabBtn.addEventListener('click', () => {
            renderModalShot(shot);
            galleryTabsEl
              .querySelectorAll('.modal-gallery-tab')
              .forEach((btn) => btn.classList.remove('active'));
            tabBtn.classList.add('active');
          });
          galleryTabsEl.appendChild(tabBtn);
        });
      } else {
        dialog.classList.remove('has-gallery');
        galleryEl.hidden = true;
      }
    }

    if (contactCta) {
      const isBento = document.documentElement.getAttribute('data-design') === 'bento';
      contactCta.setAttribute('href', isBento ? '#bento-contact' : '#contact');
    }

    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  };

  const closeModal = () => {
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
    }
  };

  triggers.forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-modal-project');
      if (key) openModal(key);
    });
  });

  closeBtn.addEventListener('click', closeModal);

  if (contactCta) {
    contactCta.addEventListener('click', () => {
      modal.hidden = true;
      document.body.style.overflow = '';
    });
  }

  modal.addEventListener('click', (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !modal.hidden) {
      closeModal();
    }
  });
}

/* --------------------------------------------------------------------------
   8. Copy Email Action
   -------------------------------------------------------------------------- */
function initCopyEmail() {
  const copyBtns = document.querySelectorAll('[data-copy-email]');
  if (!copyBtns.length) return;

  copyBtns.forEach((copyBtn) => {
    copyBtn.addEventListener('click', async () => {
      const email =
        copyBtn.getAttribute('data-copy-email') ||
        copyBtn.getAttribute('data-email') ||
        'mark.07tolentino@gmail.com';
      try {
        await navigator.clipboard.writeText(email);
        copyBtn.textContent = 'Copied';
        setTimeout(() => {
          copyBtn.textContent = 'Copy';
        }, 2000);
      } catch {
        copyBtn.textContent = 'Use mailto';
        setTimeout(() => {
          copyBtn.textContent = 'Copy';
        }, 2000);
      }
    });
  });
}

/* --------------------------------------------------------------------------
   9. Contact Form (Mailto Composer with Validation)
   -------------------------------------------------------------------------- */
function initContactForm() {
  const forms = document.querySelectorAll('[data-contact-form]');
  if (!forms.length) return;

  forms.forEach((form) => {
    const feedback = form.querySelector('[data-form-feedback]');
    if (!feedback) return;

    form.addEventListener('submit', (event) => {
      event.preventDefault();

      const nameInput = form.querySelector('input[name="name"]');
      const emailInput = form.querySelector('input[name="email"]');
      const messageInput = form.querySelector('textarea[name="message"]');

      const name = nameInput ? nameInput.value.trim() : '';
      const email = emailInput ? emailInput.value.trim() : '';
      const message = messageInput ? messageInput.value.trim() : '';

      if (!name || !email || !message) {
        feedback.textContent = 'Please complete your name, email address, and project details.';
        feedback.classList.add('error');
        return;
      }

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(email)) {
        feedback.textContent = 'Please enter a valid email address.';
        feedback.classList.add('error');
        return;
      }

      feedback.classList.remove('error');
      const subject = encodeURIComponent(`Portfolio Inquiry — ${name}`);
      const body = encodeURIComponent(
        `Name: ${name}\nReply Email: ${email}\n\nProject Details:\n${message}`
      );

      feedback.textContent = 'Opening your email client with the prepared inquiry...';
      window.location.href = `mailto:mark.07tolentino@gmail.com?subject=${subject}&body=${body}`;
    });
  });
}

/* --------------------------------------------------------------------------
   10. Bento Daily Stack Horizontal Sliding Carousel
   -------------------------------------------------------------------------- */
function initToolsCarousel() {
  const carousel = document.querySelector('[data-tools-carousel]');
  if (!carousel) return;

  const viewport = carousel.querySelector('[data-carousel-viewport]');
  const track = carousel.querySelector('[data-carousel-track]');
  if (!viewport || !track) return;

  const originalItems = Array.from(track.children);
  const totalItems = originalItems.length;
  if (!totalItems) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const slideTransition = 'transform 620ms cubic-bezier(0.22, 1, 0.36, 1)';

  if (track.dataset.cloned !== 'true') {
    originalItems.forEach((item) => {
      const clone = item.cloneNode(true);
      clone.setAttribute('aria-hidden', 'true');
      track.appendChild(clone);
    });
    track.dataset.cloned = 'true';
  }

  let currentIndex = 0;
  let isTransitioning = false;
  let safetyTimer = null;

  const getOffsetForIndex = (index) => {
    const first = track.children[0];
    const target = track.children[index];
    if (!first || !target) return 0;
    return target.offsetLeft - first.offsetLeft;
  };

  const applyTransform = (index, animate) => {
    const offset = getOffsetForIndex(index);
    track.style.transition = animate && !prefersReducedMotion ? slideTransition : 'none';
    track.style.transform = `translate3d(-${offset}px, 0, 0)`;
    if (!animate || prefersReducedMotion) {
      void track.offsetWidth;
    }
  };

  const normalizeIndex = () => {
    isTransitioning = false;
    if (safetyTimer) {
      window.clearTimeout(safetyTimer);
      safetyTimer = null;
    }
    if (currentIndex >= totalItems) {
      currentIndex = currentIndex % totalItems;
      applyTransform(currentIndex, false);
    }
  };

  track.addEventListener('transitionend', (event) => {
    if (event.target === track && event.propertyName === 'transform') {
      normalizeIndex();
    }
  });

  const slideNext = (step = 1) => {
    if (document.documentElement.getAttribute('data-design') !== 'bento') return;
    if (isTransitioning) {
      normalizeIndex();
    }
    currentIndex += step;
    if (currentIndex >= totalItems * 2) {
      currentIndex = currentIndex % totalItems;
      applyTransform(currentIndex, false);
      return;
    }
    if (!prefersReducedMotion) {
      isTransitioning = true;
      if (safetyTimer) window.clearTimeout(safetyTimer);
      safetyTimer = window.setTimeout(normalizeIndex, 680);
    }
    applyTransform(currentIndex, true);
  };

  window.addEventListener('resize', () => {
    applyTransform(currentIndex, false);
  });

  if ('MutationObserver' in window) {
    const observer = new MutationObserver(() => {
      if (document.documentElement.getAttribute('data-design') === 'bento') {
        applyTransform(currentIndex, false);
      }
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-design'],
    });
  }

  if (!prefersReducedMotion) {
    window.setInterval(() => {
      if (!document.hidden) {
        slideNext(1);
      }
    }, 1900);
  }
}

