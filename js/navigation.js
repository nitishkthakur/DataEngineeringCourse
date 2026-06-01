/* ============================================
   Cloud Data Engineering Course - Navigation
   Mobile-optimized with progress, bottom nav, back-to-top
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  // --- Mobile sidebar toggle ---
  const sidebar = document.querySelector('.sidebar');
  const toggle = document.querySelector('.sidebar-toggle');
  const overlay = document.querySelector('.sidebar-overlay');

  if (toggle) {
    toggle.addEventListener('click', () => {
      sidebar.classList.toggle('open');
      overlay.classList.toggle('visible');
    });
  }

  if (overlay) {
    overlay.addEventListener('click', () => {
      sidebar.classList.remove('open');
      overlay.classList.remove('visible');
    });
  }

  // --- Highlight active sidebar link ---
  const currentPath = window.location.pathname;
  const sidebarLinks = document.querySelectorAll('.sidebar-link');
  sidebarLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href && currentPath.endsWith(href.replace(/^\.\./, ''))) {
      link.classList.add('active');
    }
  });

  // --- Code copy button ---
  document.querySelectorAll('pre').forEach(pre => {
    if (pre.closest('.arch-diagram')) return;

    const codeBlock = pre.querySelector('code');
    if (!codeBlock) return;

    if (!pre.querySelector('.code-header')) {
      const header = document.createElement('div');
      header.className = 'code-header';

      const lang = codeBlock.className.replace('language-', '').replace('lang-', '') || 'code';
      const langLabel = document.createElement('span');
      langLabel.className = 'code-header-lang';
      langLabel.textContent = lang.toUpperCase();

      const copyBtn = document.createElement('button');
      copyBtn.className = 'code-copy-btn';
      copyBtn.textContent = 'Copy';
      copyBtn.setAttribute('aria-label', 'Copy code to clipboard');

      header.appendChild(langLabel);
      header.appendChild(copyBtn);
      pre.insertBefore(header, codeBlock);

      copyBtn.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(codeBlock.textContent);
          copyBtn.textContent = 'Copied!';
          setTimeout(() => { copyBtn.textContent = 'Copy'; }, 2000);
        } catch {
          copyBtn.textContent = 'Failed';
          setTimeout(() => { copyBtn.textContent = 'Copy'; }, 2000);
        }
      });
    }
  });

  // --- Scroll progress (sidebar + mobile top bar) ---
  const sidebarFill = document.querySelector('.sidebar-progress-fill');
  const mobileFill = document.querySelector('.mobile-progress-fill');

  function updateProgress() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    const pct = `${Math.min(progress, 100)}%`;
    if (sidebarFill) sidebarFill.style.width = pct;
    if (mobileFill) mobileFill.style.width = pct;
  }

  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();

  // --- Back to top button (mobile) ---
  const backToTop = document.querySelector('.back-to-top');
  if (backToTop) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 600) {
        backToTop.classList.add('visible');
      } else {
        backToTop.classList.remove('visible');
      }
    }, { passive: true });

    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // --- Smooth scroll for anchor links ---
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // --- Term reference click ---
  document.querySelectorAll('.term-ref').forEach(termRef => {
    termRef.addEventListener('click', () => {
      const termName = termRef.textContent.trim().toLowerCase();
      const defBox = document.querySelector(`.term-def[data-term="${termName}"]`);
      if (defBox) {
        defBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
        defBox.style.transition = 'box-shadow 0.3s ease';
        defBox.style.boxShadow = '0 0 0 3px var(--accent)';
        setTimeout(() => { defBox.style.boxShadow = ''; }, 1500);
      }
    });
  });

  // --- Table scroll hint (mobile) ---
  document.querySelectorAll('.table-wrapper').forEach(wrapper => {
    if (wrapper.scrollWidth > wrapper.clientWidth) {
      wrapper.setAttribute('data-scrollable', 'true');
    }
  });
});