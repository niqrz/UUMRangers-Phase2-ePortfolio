document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Navigation Toggle
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });

    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => navLinks.classList.remove('open'));
    });
  }

  // 2. Reading Progress Bar
  const progressBar = document.getElementById('progressBar');
  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    if (progressBar) {
      progressBar.style.width = `${progress}%`;
    }
  });

  // 3. Quick Jump Command Palette (Ctrl+K / Cmd+K or Button Click)
  const cmdModal = document.getElementById('cmdModal');
  const cmdSearch = document.getElementById('cmdSearch');
  const openCmdPalette = document.getElementById('openCmdPalette');
  const dockPaletteBtn = document.getElementById('dockPaletteBtn');
  const closeCmdModal = document.getElementById('closeCmdModal');
  const cmdItems = document.querySelectorAll('.cmd-item');

  function togglePalette(show) {
    if (!cmdModal) return;
    if (show) {
      cmdModal.classList.add('open');
      if (cmdSearch) {
        cmdSearch.value = '';
        cmdSearch.focus();
      }
      cmdItems.forEach(item => (item.style.display = 'flex'));
    } else {
      cmdModal.classList.remove('open');
    }
  }

  if (openCmdPalette) openCmdPalette.addEventListener('click', () => togglePalette(true));
  if (dockPaletteBtn) dockPaletteBtn.addEventListener('click', () => togglePalette(true));
  if (closeCmdModal) closeCmdModal.addEventListener('click', () => togglePalette(false));
  if (cmdModal) {
    cmdModal.addEventListener('click', (e) => {
      if (e.target === cmdModal) togglePalette(false);
    });
  }

  if (cmdSearch) {
    cmdSearch.addEventListener('input', (e) => {
      const q = e.target.value.toLowerCase().trim();
      cmdItems.forEach(item => {
        const text = (item.textContent + ' ' + item.getAttribute('data-keywords')).toLowerCase();
        item.style.display = text.includes(q) ? 'flex' : 'none';
      });
    });
  }

  // 4. Keyboard Shortcuts (Ctrl+K for Palette, Left/Right Arrows for Page Navigation)
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      togglePalette(!cmdModal.classList.contains('open'));
    }
    if (e.key === 'Escape') {
      togglePalette(false);
      const lb = document.getElementById('lightbox');
      if (lb) lb.classList.remove('open');
    }
    // Arrow navigation when not typing in input
    if (document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA') {
      if (e.key === 'ArrowRight') {
        const nextBtn = document.getElementById('nextPageBtn');
        if (nextBtn) window.location.href = nextBtn.href;
      } else if (e.key === 'ArrowLeft') {
        const prevBtn = document.getElementById('prevPageBtn');
        if (prevBtn) window.location.href = prevBtn.href;
      }
    }
  });

  // 5. Floating Back to Top
  const backToTop = document.getElementById('backToTop');
  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // 6. Section 01 Member Filter Pills
  const filterPills = document.querySelectorAll('.filter-pill');
  const memberCards = document.querySelectorAll('#lspGrid .member-card');
  filterPills.forEach(pill => {
    pill.addEventListener('click', () => {
      const filter = pill.getAttribute('data-filter');
      filterPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      memberCards.forEach(card => {
        if (filter === 'all' || card.getAttribute('data-member') === filter) {
          card.style.display = 'block';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // 7. Crazy 8s Member Tabs & "Winners Only" Toggle
  const tabButtons = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');
  const onlyWinnersToggle = document.getElementById('onlyWinnersToggle');

  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-tab');
      tabButtons.forEach(b => b.classList.remove('active'));
      tabPanels.forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      const targetPanel = document.getElementById(target);
      if (targetPanel) targetPanel.classList.add('active');
    });
  });

  if (onlyWinnersToggle) {
    onlyWinnersToggle.addEventListener('change', (e) => {
      const showOnlyWinners = e.target.checked;
      document.querySelectorAll('.placeholder-box, .media-placeholder img, .flow-diagram img, .sketch-card img').forEach(el => {
        card.classList.toggle('dimmed', showOnlyWinners);
        
      });
    });
  }

  // 8. Lightbox Preview for Placeholders / Images
  const lightbox = document.getElementById('lightbox');
  const lightboxContent = document.getElementById('lightboxContent');
  const lightboxClose = document.getElementById('lightboxClose');

  document.querySelectorAll('.placeholder-box, .media-placeholder img, .flow-diagram img').forEach(el => {
    el.addEventListener('click', () => {
      if (!lightbox || !lightboxContent) return;
      if (el.tagName === 'IMG') {
        lightboxContent.innerHTML = `<img src="${el.src}" alt="${el.alt}" style="max-width:100%; max-height:80vh; border-radius:8px;" />`;
      } else {
        lightboxContent.innerHTML = `<h3>myPlanner Artefact Placeholder</h3><p style="margin-top:8px; color:#475569;">Replace this placeholder box in the HTML file with an <code>&lt;img src="..."&gt;</code> tag pointing to your image inside <code>assets/images/</code>.</p>`;
      }
      lightbox.classList.add('open');
    });
  });

  if (lightboxClose && lightbox) {
    lightboxClose.addEventListener('click', () => lightbox.classList.remove('open'));
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) lightbox.classList.remove('open');
    });
  }
});
