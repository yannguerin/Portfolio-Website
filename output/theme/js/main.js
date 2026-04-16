/* ═══════════════════════════════════════════════════════
   LIBRARIAN THEME — main.js
   Handles: expandable section cards, active nav state
   ═══════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── Expandable section cards ─────────────────────────── */
  document.querySelectorAll('.card-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('aria-controls');
      const excerpt  = document.getElementById(targetId);
      if (!excerpt) return;

      const isExpanded = btn.getAttribute('aria-expanded') === 'true';

      if (isExpanded) {
        // Collapse
        btn.setAttribute('aria-expanded', 'false');
        excerpt.hidden = true;
      } else {
        // Expand
        btn.setAttribute('aria-expanded', 'true');
        excerpt.hidden = false;
        // Smooth scroll card into view if partly off-screen
        const card = btn.closest('.section-card');
        if (card) {
          const rect = card.getBoundingClientRect();
          if (rect.bottom > window.innerHeight) {
            card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          }
        }
      }
    });
  });

  /* ── Highlight active nav link ────────────────────────── */
  const currentPath = window.location.pathname.replace(/\/$/, '') || '/';
  document.querySelectorAll('.main-nav a').forEach(link => {
    const linkPath = new URL(link.href).pathname.replace(/\/$/, '') || '/';
    if (linkPath === currentPath) {
      link.classList.add('active');
    }
  });

  /* ── Keyboard: Escape closes open cards ──────────────── */
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    document.querySelectorAll('.card-toggle[aria-expanded="true"]').forEach(btn => {
      btn.click();
      btn.focus();
    });
  });

});


/* ── Tag filter (category pages) ─────────────────────────── */
(function () {
  const pills      = document.querySelectorAll('.tag-filter-pill');
  const cards      = document.querySelectorAll('.listing-card');
  const clearBtn   = document.querySelector('.tag-filter-clear');
  const countEl    = document.querySelector('.js-visible-count');
  const emptyMsg   = document.querySelector('.listing-empty-msg');
 
  if (!pills.length) return;   // not a category page
 
  const activeTags = new Set();
 
  function applyFilter() {
    let visible = 0;
 
    cards.forEach(card => {
      if (activeTags.size === 0) {
        // No filter active — show everything
        delete card.dataset.hidden;
        visible++;
        return;
      }
      const cardTags = (card.dataset.tags || '')
        .split('|')
        .map(t => t.trim())
        .filter(Boolean);
 
      // Card must have ALL active tags (AND logic)
      const matches = [...activeTags].every(t => cardTags.includes(t));
      if (matches) {
        delete card.dataset.hidden;
        visible++;
      } else {
        card.dataset.hidden = '';
      }
    });
 
    if (countEl) countEl.textContent = visible;
    if (emptyMsg) emptyMsg.hidden = (visible > 0);
    if (clearBtn) clearBtn.hidden = (activeTags.size === 0);
  }
 
  pills.forEach(pill => {
    pill.addEventListener('click', () => {
      const tag = pill.dataset.tag;
      if (activeTags.has(tag)) {
        activeTags.delete(tag);
        pill.setAttribute('aria-pressed', 'false');
      } else {
        activeTags.add(tag);
        pill.setAttribute('aria-pressed', 'true');
      }
      applyFilter();
    });
  });
 
  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      activeTags.clear();
      pills.forEach(p => p.setAttribute('aria-pressed', 'false'));
      applyFilter();
    });
  }
})();