/* ============================================================
   AGULHAS NEGRAS — SQUAD ITU
   auth.js — Login e controle de acesso do Admin
   ============================================================
   Para alterar a senha do admin, mude o valor de ADMIN_PASSWORD.
   Para alterar o usuário, mude ADMIN_USER.
   ============================================================ */

const AUTH = (() => {

  /* ---- CREDENCIAIS — altere aqui ---- */
  const ADMIN_USER     = 'Nicolas';
  const ADMIN_PASSWORD = 'nicolas5849';
  /* ------------------------------------ */

  let isAdminLoggedIn = false;

  function init() {
    // Botão de login no header
    document.getElementById('btn-admin-login').addEventListener('click', () => {
      document.getElementById('login-screen').classList.add('open');
      document.getElementById('login-user').focus();
    });

    // Botão de logout
    document.getElementById('btn-admin-logout').addEventListener('click', logout);

    // Submit do formulário de login
    document.getElementById('btn-do-login').addEventListener('click', tryLogin);

    // Enter no campo de senha
    document.getElementById('login-pass').addEventListener('keydown', e => {
      if (e.key === 'Enter') tryLogin();
    });

    // Fechar login clicando fora
    document.getElementById('login-screen').addEventListener('click', function(e) {
      if (e.target === this) this.classList.remove('open');
    });
  }

  function tryLogin() {
    const user = document.getElementById('login-user').value.trim();
    const pass = document.getElementById('login-pass').value;
    const err  = document.getElementById('login-error');

    if (user === ADMIN_USER && pass === ADMIN_PASSWORD) {
      isAdminLoggedIn = true;
      document.getElementById('login-screen').classList.remove('open');
      document.getElementById('login-pass').value = '';
      document.getElementById('login-user').value = '';
      err.classList.remove('show');
      updateAdminUI();
    } else {
      err.classList.add('show');
      document.getElementById('login-pass').value = '';
      document.getElementById('login-pass').focus();
    }
  }

  function logout() {
    isAdminLoggedIn = false;
    updateAdminUI();
  }

  function updateAdminUI() {
    const banners      = document.querySelectorAll('.admin-banner');
    const btnLogin     = document.getElementById('btn-admin-login');
    const btnLogout    = document.getElementById('btn-admin-logout');
    const adminLabel   = document.getElementById('admin-label');

    if (isAdminLoggedIn) {
      banners.forEach(b => b.style.display = 'flex');
      btnLogin.style.display  = 'none';
      btnLogout.style.display = 'inline-block';
      if (adminLabel) adminLabel.style.display = 'inline';
    } else {
      banners.forEach(b => b.style.display = 'none');
      btnLogin.style.display  = 'inline-block';
      btnLogout.style.display = 'none';
      if (adminLabel) adminLabel.style.display = 'none';
    }
  }

  function isAdmin() {
    return isAdminLoggedIn;
  }

  return { init, isAdmin };

})();
