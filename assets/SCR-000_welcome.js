'use strict';
// This is a design prototype, not a live authentication or registration form.
const welcomeStatus = document.getElementById('welcome-status');
document.querySelectorAll('[data-welcome-action]').forEach(button => {
  button.addEventListener('click', () => {
    welcomeStatus.textContent = button.dataset.welcomeAction + 'の遷移先は未設定です。';
  });
});
