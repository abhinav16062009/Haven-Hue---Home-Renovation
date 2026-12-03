document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.textContent = open ? '×' : '☰';
    });
  }
  document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());

  const getUsers = () => {
    try { return JSON.parse(localStorage.getItem('havenHueUsers') || '[]'); }
    catch { return []; }
  };
  const registerForm = document.getElementById('registerForm');
  if (registerForm) {
    registerForm.addEventListener('submit', event => {
      event.preventDefault();
      const name = document.getElementById('fullName').value.trim();
      const email = document.getElementById('registerEmail').value.trim().toLowerCase();
      const phone = document.getElementById('phone').value.trim();
      const password = document.getElementById('registerPassword').value;
      const message = document.getElementById('registerMessage');
      const users = getUsers();
      if (users.some(user => user.email === email)) {
        message.textContent = 'An account with this email already exists. Please log in.';
        message.className = 'form-message error';
        return;
      }
      users.push({ name, email, phone, password });
      localStorage.setItem('havenHueUsers', JSON.stringify(users));
      localStorage.setItem('havenHueCurrentUser', JSON.stringify({ name, email }));
      message.textContent = 'Account created! Taking you to the home page…';
      message.className = 'form-message';
      registerForm.reset();
      setTimeout(() => { window.location.href = 'index.html'; }, 900);
    });
  }
  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', event => {
      event.preventDefault();
      const email = document.getElementById('loginEmail').value.trim().toLowerCase();
      const password = document.getElementById('loginPassword').value;
      const message = document.getElementById('loginMessage');
      const user = getUsers().find(item => item.email === email && item.password === password);
      if (!user) {
        message.textContent = 'Email or password is incorrect. Please try again or register.';
        message.className = 'form-message error';
        return;
      }
      localStorage.setItem('havenHueCurrentUser', JSON.stringify({ name: user.name, email: user.email }));
      message.textContent = `Welcome back, ${user.name}! Redirecting…`;
      message.className = 'form-message';
      loginForm.reset();
      setTimeout(() => { window.location.href = 'index.html'; }, 900);
    });
  }
});