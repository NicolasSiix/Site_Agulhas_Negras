/* ============================================================
   AGULHAS NEGRAS — SQUAD ITU
   app.js — Ponto de entrada: inicializa todos os módulos
             e controla a navegação entre páginas.
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ---- Inicializa módulos ---- */
  AUTH.init();
  CALENDAR.init();
  GAMES.init();
  MEMBERS.init();

  /* ---- Navegação entre abas ---- */
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const page = btn.dataset.page;

      document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));

      btn.classList.add('active');
      document.getElementById('page-' + page).classList.add('active');

      // Renderiza conteúdo da aba ao entrar
      if (page === 'games')   GAMES.renderList();
      if (page === 'members') MEMBERS.render();
    });
  });

  /* ---- Renderização inicial ---- */
  GAMES.updateStats();
  MEMBERS.render();    // atualiza contador de membros nos stats

});
