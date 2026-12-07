/**
 * Mark Angelo Tolentino — Portfolio Interactive Script
 * Pure Vanilla JavaScript (ES Module, zero external frameworks)
 */

document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  initActiveNavigation();
  initScrollReveal();
  initArchitectureInspector();
  initSkillFilters();
  initProjectFilters();
  initProjectModal();
  initCopyEmail();
  initContactForm();
});

/* --------------------------------------------------------------------------
   1. Mobile Hamburger Menu
   -------------------------------------------------------------------------- */
function initMobileMenu() {
  const toggleBtn = document.getElementById('mobile-menu-toggle');
  const drawer = document.getElementById('mobile-drawer');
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
    if (window.innerWidth >= 768) {
      closeMenu();
    }
  });
}

/* --------------------------------------------------------------------------
   2. Active Navigation Highlighting on Scroll
   -------------------------------------------------------------------------- */
function initActiveNavigation() {
  const navLinks = document.querySelectorAll('.nav-link[data-nav]');
  const sections = document.querySelectorAll('main section[id]');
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
   5. Skills Category Filter
   -------------------------------------------------------------------------- */
function initSkillFilters() {
  const tabs = document.querySelectorAll('[data-skill-filter]');
  const cards = document.querySelectorAll('.skill-card[data-category]');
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
}

/* --------------------------------------------------------------------------
   6. Project Domain Filter
   -------------------------------------------------------------------------- */
function initProjectFilters() {
  const tabs = document.querySelectorAll('[data-project-filter]');
  const cards = document.querySelectorAll('.project-card[data-project-category]');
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
        const cat = card.getAttribute('data-project-category');
        const show = filter === 'all' || cat === filter;
        card.classList.toggle('is-hidden', !show);
      });
    });
  });
}

/* --------------------------------------------------------------------------
   7. Project Architecture Inspection Modal
   -------------------------------------------------------------------------- */
function initProjectModal() {
  const modal = document.getElementById('project-modal');
  const closeBtn = document.getElementById('modal-close');
  const contactCta = document.getElementById('modal-contact-cta');
  const titleEl = document.getElementById('modal-title');
  const metaEl = document.getElementById('modal-meta');
  const summaryEl = document.getElementById('modal-summary');
  const listEl = document.getElementById('modal-list');
  const triggers = document.querySelectorAll('[data-modal-project]');

  if (!modal || !closeBtn || !titleEl || !metaEl || !summaryEl || !listEl || !triggers.length) {
    return;
  }

  let lastFocusedElement = null;

  const projectDetails = {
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
  const copyBtn = document.getElementById('copy-email-btn');
  if (!copyBtn) return;

  copyBtn.addEventListener('click', async () => {
    const email = copyBtn.getAttribute('data-email') || 'mark.07tolentino@gmail.com';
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
}

/* --------------------------------------------------------------------------
   9. Contact Form (Mailto Composer with Validation)
   -------------------------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById('contact-form');
  const feedback = document.getElementById('form-feedback');
  if (!form || !feedback) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const nameInput = document.getElementById('sender-name');
    const emailInput = document.getElementById('sender-email');
    const messageInput = document.getElementById('project-message');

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
}
