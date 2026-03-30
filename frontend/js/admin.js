/* ── FR SIGNATURE AUTO - Admin JavaScript ─────────────────────────────── */

document.addEventListener('DOMContentLoaded', loadReservations);

async function loadReservations() {
  const container = document.getElementById('table-container');
  container.innerHTML = `<div class="text-center py-12 text-gray-400"><i class="fas fa-spinner fa-spin text-3xl"></i><p class="mt-2">Chargement...</p></div>`;

  try {
    const res  = await fetch('/api/reservations');
    const data = await res.json();

    if (!data.success) throw new Error(data.message);

    const reservations = data.reservations;

    // Update stats
    document.getElementById('stat-total').textContent     = reservations.length;
    document.getElementById('stat-pending').textContent   = reservations.filter(r => r.status === 'pending').length;
    document.getElementById('stat-confirmed').textContent = reservations.filter(r => r.status === 'confirmed').length;

    if (reservations.length === 0) {
      container.innerHTML = `<div class="text-center py-16 text-gray-400"><i class="fas fa-inbox text-5xl mb-4"></i><p class="text-lg">Aucune réservation pour l'instant.</p></div>`;
      return;
    }

    const eventLabels = {
      racing:    '🏎 Course',
      'car-show':'🚗 Salon auto',
      brand:     '📸 Marque',
      private:   '🔒 Privé',
      other:     '📋 Autre'
    };

    const rows = reservations.map(r => `
      <tr class="border-b hover:bg-gray-50 transition-colors">
        <td class="px-6 py-4">
          <div class="font-medium text-gray-900">${escHtml(r.name)}</div>
          <div class="text-sm text-gray-500">${escHtml(r.email)}</div>
          ${r.phone ? `<div class="text-sm text-gray-400">${escHtml(r.phone)}</div>` : ''}
        </td>
        <td class="px-6 py-4 text-sm text-gray-700">${eventLabels[r.eventType] || r.eventType}</td>
        <td class="px-6 py-4 text-sm text-gray-500">${r.eventDate || '—'}</td>
        <td class="px-6 py-4 text-sm text-gray-500">${r.location || '—'}</td>
        <td class="px-6 py-4">
          <span class="status-badge status-${r.status}">
            ${{ pending: '⏳ En attente', confirmed: '✅ Confirmée', cancelled: '❌ Annulée' }[r.status]}
          </span>
        </td>
        <td class="px-6 py-4 text-sm text-gray-500">${formatDate(r.createdAt)}</td>
        <td class="px-6 py-4">
          <div class="flex items-center gap-2">
            ${r.status !== 'confirmed' ? `
              <button onclick="updateStatus('${r.id}', 'confirmed')"
                class="text-xs bg-green-100 text-green-700 hover:bg-green-200 px-3 py-1 rounded-full transition-colors">
                Confirmer
              </button>` : ''}
            ${r.status !== 'cancelled' ? `
              <button onclick="updateStatus('${r.id}', 'cancelled')"
                class="text-xs bg-red-100 text-red-700 hover:bg-red-200 px-3 py-1 rounded-full transition-colors">
                Annuler
              </button>` : ''}
            <button onclick="deleteReservation('${r.id}', '${escHtml(r.name)}')"
              class="text-xs bg-gray-100 text-gray-500 hover:bg-gray-200 px-3 py-1 rounded-full transition-colors">
              <i class="fas fa-trash"></i>
            </button>
          </div>
        </td>
      </tr>
    `).join('');

    container.innerHTML = `
      <table class="w-full text-left">
        <thead class="bg-gray-50 text-xs uppercase text-gray-500 tracking-wider">
          <tr>
            <th class="px-6 py-3">Client</th>
            <th class="px-6 py-3">Type</th>
            <th class="px-6 py-3">Date événement</th>
            <th class="px-6 py-3">Lieu</th>
            <th class="px-6 py-3">Statut</th>
            <th class="px-6 py-3">Reçu le</th>
            <th class="px-6 py-3">Actions</th>
          </tr>
        </thead>
        <tbody class="text-sm">${rows}</tbody>
      </table>`;

  } catch (err) {
    container.innerHTML = `<div class="text-center py-12 text-red-400"><i class="fas fa-exclamation-circle text-3xl mb-2"></i><p>${err.message}</p></div>`;
  }
}

async function updateStatus(id, status) {
  try {
    const res  = await fetch(`/api/reservations/${id}/status`, {
      method:  'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify({ status })
    });
    const data = await res.json();
    if (data.success) loadReservations();
    else alert(data.message);
  } catch (err) {
    alert('Erreur réseau');
  }
}

async function deleteReservation(id, name) {
  if (!confirm(`Supprimer la réservation de "${name}" ?`)) return;
  try {
    const res  = await fetch(`/api/reservations/${id}`, { method: 'DELETE' });
    const data = await res.json();
    if (data.success) loadReservations();
    else alert(data.message);
  } catch (err) {
    alert('Erreur réseau');
  }
}

// ── Helpers ───────────────────────────────────────────────────────────────────
function escHtml(str) {
  return String(str)
    .replace(/&/g,'&amp;').replace(/</g,'&lt;')
    .replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

function formatDate(iso) {
  if (!iso) return '—';
  return new Date(iso).toLocaleDateString('fr-FR', {
    day: '2-digit', month: 'short', year: 'numeric',
    hour: '2-digit', minute: '2-digit'
  });
}
