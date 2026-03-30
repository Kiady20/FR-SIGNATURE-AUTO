/* ── FR SIGNATURE AUTO - Main JavaScript ─────────────────────────────── */

document.addEventListener('DOMContentLoaded', function () {
  document.getElementById('current-year').textContent = new Date().getFullYear();

  initMobileMenu();
  initSmoothScrolling();
  initPortfolioFilter();
  loadPortfolio('all');
  initContactForm();
});

/* ── 1. Mobile Menu ───────────────────────────────────────────────────── */
function initMobileMenu() {
  const btn  = document.getElementById('mobile-menu-btn');
  const menu = document.getElementById('mobile-menu');

  btn.addEventListener('click', () => {
    menu.classList.toggle('hidden');
    const icon = btn.querySelector('i');
    icon.className = menu.classList.contains('hidden')
      ? 'fas fa-bars text-xl'
      : 'fas fa-times text-xl';
  });

  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      menu.classList.add('hidden');
      btn.querySelector('i').className = 'fas fa-bars text-xl';
    });
  });
}

/* ── 2. Smooth Scrolling ─────────────────────────────────────────────── */
function initSmoothScrolling() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        window.scrollTo({ top: target.offsetTop - 80, behavior: 'smooth' });
      }
    });
  });
}

/* ── 3. Portfolio – Load from API ────────────────────────────────────── */
async function loadPortfolio(filter) {
  const grid = document.getElementById('portfolio-grid');
  grid.innerHTML = `
    <div class="col-span-3 text-center py-12 text-gray-400">
      <i class="fas fa-spinner fa-spin text-3xl mb-4"></i>
      <p>Chargement...</p>
    </div>`;

  try {
    const url = filter === 'all'
      ? '/api/portfolio'
      : `/api/portfolio?category=${filter}`;

    const res  = await fetch(url);
    const data = await res.json();

    if (!data.success || data.portfolio.length === 0) {
      grid.innerHTML = `<div class="col-span-3 text-center py-12 text-gray-400"><p>Aucune photo dans cette catégorie.</p></div>`;
      return;
    }

    grid.innerHTML = '';
    data.portfolio.forEach(item => {
      const categoryLabel = {
        racing: 'Course', cars: 'Voitures',
        events: 'Événements', details: 'Détails'
      }[item.category] || item.category;

      const card = document.createElement('div');
      card.className = 'portfolio-item';
      card.innerHTML = `
        <div class="bg-white rounded-lg overflow-hidden shadow-md image-hover">
          <div class="relative overflow-hidden">
            <img src="${item.image}" alt="${item.title}"
                 class="w-full h-64 object-cover" loading="lazy">
            <div class="absolute top-4 right-4">
              <span class="bg-red-600 text-white text-xs font-medium px-3 py-1 rounded-full">
                ${categoryLabel}
              </span>
            </div>
          </div>
          <div class="p-6">
            <h3 class="text-xl font-bold mb-2 text-gray-900">${item.title}</h3>
            <p class="text-gray-600">${item.description}</p>
          </div>
        </div>`;
      grid.appendChild(card);
    });
  } catch (err) {
    grid.innerHTML = `<div class="col-span-3 text-center py-12 text-red-400"><p>Erreur de chargement du portfolio.</p></div>`;
    console.error('Portfolio error:', err);
  }
}

/* ── 4. Portfolio Filter Buttons ─────────────────────────────────────── */
function initPortfolioFilter() {
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', function () {
      document.querySelectorAll('.filter-btn').forEach(b => {
        b.classList.remove('active', 'bg-primary', 'text-white');
        b.classList.add('bg-gray-100', 'text-gray-700');
      });
      this.classList.remove('bg-gray-100', 'text-gray-700');
      this.classList.add('active', 'bg-primary', 'text-white');

      loadPortfolio(this.getAttribute('data-filter'));
    });
  });
}

/* ── 5. Contact / Booking Form → POST to API ─────────────────────────── */
function initContactForm() {
  const form       = document.getElementById('contact-form');
  const notif      = document.getElementById('form-notification');
  const submitBtn  = document.getElementById('submit-btn');
  const btnText    = document.getElementById('btn-text');
  const btnLoading = document.getElementById('btn-loading');

  form.addEventListener('submit', async function (e) {
    e.preventDefault();

    // Show loading state
    btnText.classList.add('hidden');
    btnLoading.classList.remove('hidden');
    submitBtn.disabled = true;
    notif.classList.add('hidden');

    const payload = {
      name:      document.getElementById('name').value,
      email:     document.getElementById('email').value,
      phone:     document.getElementById('phone').value,
      eventType: document.getElementById('event-type').value,
      eventDate: document.getElementById('event-date').value,
      location:  document.getElementById('location').value,
      message:   document.getElementById('message').value
    };

    try {
      const res  = await fetch('/api/reservations', {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify(payload)
      });
      const data = await res.json();

      // Show notification
      notif.textContent = data.message;
      notif.classList.remove('hidden');

      if (data.success) {
        notif.className = 'mb-4 p-4 rounded-lg text-sm font-medium notif-success';
        form.reset();
      } else {
        notif.className = 'mb-4 p-4 rounded-lg text-sm font-medium notif-error';
      }
    } catch (err) {
      notif.textContent = 'Erreur réseau. Veuillez réessayer.';
      notif.className   = 'mb-4 p-4 rounded-lg text-sm font-medium notif-error';
      notif.classList.remove('hidden');
    }

    // Restore button
    btnText.classList.remove('hidden');
    btnLoading.classList.add('hidden');
    submitBtn.disabled = false;

    // Auto-scroll to notification
    notif.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });
}
