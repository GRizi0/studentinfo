/* ── PAGE LOADER ── */
(function () {
  // Inject loader as first thing in body
  const loader = document.createElement('div');
  loader.id = 'page-loader';
  loader.innerHTML = `
    <div class="loader-inner">
      <div class="loader-logo"><span>Student</span>Info</div>
      <div class="loader-bar"></div>
    </div>`;
  document.documentElement.appendChild(loader);
})();

document.addEventListener('DOMContentLoaded', function () {

  /* ── Hide loader once page is ready ── */
  const loader = document.getElementById('page-loader');
  if (loader) {
    requestAnimationFrame(() => {
      loader.classList.add('hidden');
      setTimeout(() => loader.remove(), 280);
    });
  }

  /* ── Smooth page transitions on link clicks ── */
  document.addEventListener('click', function (e) {
    const link = e.target.closest('a[href]');
    if (!link) return;

    const href = link.getAttribute('href');

    // Skip: external, hash-only, javascript:, target=_blank, modal triggers
    if (
      !href ||
      href.startsWith('#') ||
      href.startsWith('javascript') ||
      href.startsWith('http') ||
      href.startsWith('mailto') ||
      link.target === '_blank' ||
      link.hasAttribute('data-no-transition') ||
      e.ctrlKey || e.metaKey || e.shiftKey
    ) return;

    // Skip delete confirm links — let confirm() run first
    if (href.includes('delete=')) {
      if (!confirm('Are you sure you want to delete this record?')) {
        e.preventDefault();
      }
      return;
    }

    e.preventDefault();
    document.body.classList.add('page-leaving');

    setTimeout(() => {
      window.location.href = href;
    }, 180);
  });

  /* ── Smooth form submit (show loader on submit) ── */
  document.addEventListener('submit', function (e) {
    const form = e.target;
    // Don't intercept modal forms that post to same page — just show loader
    const loader = document.createElement('div');
    loader.id = 'page-loader';
    loader.innerHTML = `
      <div class="loader-inner">
        <div class="loader-logo"><span>Student</span>Info</div>
        <div class="loader-bar"></div>
      </div>`;
    document.body.appendChild(loader);
  });

  /* ── Auto-dismiss alerts ── */
  document.querySelectorAll('.alert').forEach(alert => {
    setTimeout(() => {
      alert.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
      alert.style.opacity = '0';
      alert.style.transform = 'translateY(-6px)';
      setTimeout(() => alert.remove(), 400);
    }, 3500);
  });

});

/* ── Sidebar toggle ── */
function toggleSidebar() {
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebarOverlay');
  if (sidebar) sidebar.classList.toggle('open');
  if (overlay) overlay.classList.toggle('active');
}

/* ── Modal open/close ── */
function openModal(id) {
  const el = document.getElementById(id);
  if (el) {
    el.classList.add('active');
    // Prevent body scroll
    document.body.style.overflow = 'hidden';
  }
}

function closeModal(id) {
  const el = document.getElementById(id);
  if (el) {
    el.classList.remove('active');
    document.body.style.overflow = '';
  }
}

// Close modal on overlay click
document.addEventListener('click', function (e) {
  if (e.target.classList.contains('modal-overlay')) {
    e.target.classList.remove('active');
    document.body.style.overflow = '';
  }
});

// Close modal on Escape
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal-overlay.active').forEach(m => {
      m.classList.remove('active');
    });
    document.body.style.overflow = '';
  }
});
