/* ============================================================
   AGULHAS NEGRAS — SQUAD ITU
   games.js — Lista de missões, detalhes e check-in
   ============================================================ */

const GAMES = (() => {

  const MONTHS_SHORT = ['Jan','Fev','Mar','Abr','Mai','Jun','Jul','Ago','Set','Out','Nov','Dez'];
  const MONTHS_FULL  = ['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'];

  let activeGameId = null;

  function init() {
    // Fechar modal de detalhes
    document.getElementById('modal-close-detail').addEventListener('click', () => closeModal('modal-detail'));
    document.getElementById('modal-detail').addEventListener('click', function(e) {
      if (e.target === this) closeModal('modal-detail');
    });

    // Check-in
    document.getElementById('btn-checkin').addEventListener('click', doCheckin);
    document.getElementById('checkin-name').addEventListener('keydown', e => {
      if (e.key === 'Enter') doCheckin();
    });

    // Fechar modal de adicionar jogo
    document.getElementById('modal-close-add').addEventListener('click', () => closeModal('modal-add'));
    document.getElementById('modal-add').addEventListener('click', function(e) {
      if (e.target === this) closeModal('modal-add');
    });

    // Cancelar adição
    document.getElementById('btn-cancel-add').addEventListener('click', () => closeModal('modal-add'));

    // Salvar novo jogo
    document.getElementById('btn-save-game').addEventListener('click', addGame);

    // Botão de nova missão no banner admin
    document.getElementById('btn-new-game').addEventListener('click', openAddForm);
  }

  /* ---- LISTA DE MISSÕES ---- */
  function renderList() {
    const list   = document.getElementById('games-list');
    list.innerHTML = '';

    const sorted = [...games].sort((a, b) => a.date.localeCompare(b.date));

    if (sorted.length === 0) {
      list.innerHTML = '<div class="empty-state">Nenhuma missão cadastrada ainda.</div>';
      return;
    }

    sorted.forEach(g => {
      const [y, m, d] = g.date.split('-');
      const full = g.checkins.length >= g.slots;

      const card = document.createElement('div');
      card.className = 'game-card' + (g.checkins.length > 0 ? ' confirmed' : '');
      card.innerHTML = `
        <div class="game-date-block">
          <div class="day">${parseInt(d)}</div>
          <div class="month">${MONTHS_SHORT[parseInt(m) - 1]}</div>
        </div>
        <div class="game-info">
          <h3>${g.name}</h3>
          <div class="game-meta">
            <span>📍 ${g.local}</span>
            <span>⏰ ${g.time}</span>
          </div>
          <div class="game-tags">
            <span class="tag mode">${g.mode}</span>
            <span class="tag ${full ? 'full' : 'open'}">${full ? 'LOTADO' : 'VAGAS ABERTAS'}</span>
          </div>
        </div>
        <div class="checkin-count">
          <div class="num">${g.checkins.length}</div>
          <div class="label">Check-ins</div>
        </div>`;

      card.addEventListener('click', () => openDetail(g.id));
      list.appendChild(card);
    });
  }

  /* ---- MODAL DE DETALHES ---- */
  function openDetail(id) {
    const g = games.find(x => x.id === id);
    if (!g) return;
    activeGameId = id;

    const [y, m, d] = g.date.split('-');
    document.getElementById('detail-title').textContent = g.name;
    document.getElementById('detail-sub').textContent =
      parseInt(d) + ' de ' + MONTHS_FULL[parseInt(m) - 1] + ', ' + y + '  |  ' + g.local;
    document.getElementById('detail-time').textContent  = g.time;
    document.getElementById('detail-local').textContent = g.local;
    document.getElementById('detail-mode').textContent  = g.mode;
    document.getElementById('detail-slots').textContent =
      g.checkins.length + ' / ' + g.slots + ' confirmados';
    document.getElementById('detail-desc').textContent  = g.desc;

    renderCheckins(g);
    document.getElementById('modal-detail').classList.add('open');
  }

  /* ---- CHECKINS ---- */
  function renderCheckins(g) {
    const list = document.getElementById('checkin-list');
    list.innerHTML = '';

    if (g.checkins.length === 0) {
      list.innerHTML = '<div class="empty-state">Nenhum check-in ainda. Seja o primeiro!</div>';
      return;
    }

    g.checkins.forEach(name => {
      const item = document.createElement('div');
      item.className = 'checkin-item';
      item.innerHTML = `
        <div style="display:flex;align-items:center">
          <div class="status-dot"></div>
          <span class="member-name">${name}</span>
        </div>
        <span class="checkin-time">✓ Confirmado</span>`;
      list.appendChild(item);
    });
  }

  function doCheckin() {
    const input = document.getElementById('checkin-name');
    const name  = input.value.trim();
    if (!name) return;

    const g = games.find(x => x.id === activeGameId);
    if (!g) return;

    if (g.checkins.includes(name)) {
      alert('Você já fez check-in nesta missão!');
      return;
    }

    if (g.checkins.length >= g.slots) {
      alert('Vagas esgotadas para esta missão!');
      return;
    }

    g.checkins.push(name);
    input.value = '';

    document.getElementById('detail-slots').textContent =
      g.checkins.length + ' / ' + g.slots + ' confirmados';

    renderCheckins(g);
    updateStats();
  }

  /* ---- ADICIONAR JOGO (admin) ---- */
  function openAddForm() {
    if (!AUTH.isAdmin()) return;
    document.getElementById('modal-add').classList.add('open');
  }

  function addGame() {
    const name  = document.getElementById('f-name').value.trim();
    const date  = document.getElementById('f-date').value;
    const time  = document.getElementById('f-time').value;
    const slots = parseInt(document.getElementById('f-slots').value) || 20;
    const local = document.getElementById('f-local').value.trim();
    const mode  = document.getElementById('f-mode').value;
    const desc  = document.getElementById('f-desc').value.trim();

    if (!name || !date) {
      alert('Preencha pelo menos o nome e a data da missão.');
      return;
    }

    games.push({ id: Date.now(), name, date, time, slots, local, mode, desc, checkins: [] });

    closeModal('modal-add');
    CALENDAR.render();
    renderList();
    updateStats();

    // Limpar campos
    ['f-name', 'f-date', 'f-local', 'f-desc', 'f-slots'].forEach(id => {
      document.getElementById(id).value = '';
    });
  }

  /* ---- STATS ---- */
  function updateStats() {
    document.getElementById('stat-games').textContent = games.length;

    const today = new Date().toISOString().split('T')[0];
    const next  = games
      .filter(g => g.date >= today)
      .sort((a, b) => a.date.localeCompare(b.date))[0];

    if (next) {
      const diff = Math.ceil((new Date(next.date) - new Date()) / 86400000);
      document.getElementById('stat-next').textContent = diff > 0 ? diff : 'Hoje!';
    } else {
      document.getElementById('stat-next').textContent = '—';
    }
  }

  /* ---- UTIL ---- */
  function closeModal(id) {
    document.getElementById(id).classList.remove('open');
  }

  return { init, renderList, openDetail, updateStats };

})();
