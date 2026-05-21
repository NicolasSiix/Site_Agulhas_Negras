/* ============================================================
   AGULHAS NEGRAS — SQUAD ITU
   members.js — Renderização da página de equipe
   ============================================================ */

const MEMBERS = (() => {

  function init() {}

  function render() {
    const grid = document.getElementById('members-grid');
    grid.innerHTML = '';

    members.forEach(m => {
      // Iniciais das duas primeiras palavras do nome
      const parts    = m.name.trim().split(' ');
      const initials = parts.length >= 2
        ? parts[0][0] + parts[1][0]
        : parts[0].substring(0, 2);

      const card = document.createElement('div');
      card.className = 'member-card';
      card.innerHTML = `
        <div class="member-avatar">${initials.toUpperCase()}</div>
        <div class="name">${m.name}</div>
        <div class="role">${m.role}</div>`;

      grid.appendChild(card);
    });

    document.getElementById('stat-members').textContent = members.length;
  }

  return { init, render };

})();
