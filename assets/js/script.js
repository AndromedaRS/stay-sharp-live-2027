(() => {
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      menuButton.setAttribute('aria-expanded', String(open));
      menuButton.textContent = open ? '×' : '☰';
    });
    nav.querySelectorAll('a[href^="#"]').forEach(link => link.addEventListener('click', () => {
      nav.classList.remove('open'); menuButton.setAttribute('aria-expanded', 'false'); menuButton.textContent = '☰';
    }));
  }
  const companyToggle = document.querySelector('#business-toggle');
  const companyFields = document.querySelector('.company-fields');
  if (companyToggle && companyFields) companyToggle.addEventListener('change', () => { companyFields.hidden = !companyToggle.checked; });
  document.querySelectorAll('.ticket-option input').forEach(input => input.addEventListener('change', () => {
    document.querySelectorAll('.ticket-option').forEach(card => card.classList.toggle('selected', card.querySelector('input').checked));
  }));
  const form = document.querySelector('#checkout-form');
  if (form) form.addEventListener('submit', event => {
    event.preventDefault();
    const note = document.querySelector('#demo-note');
    if (note) note.textContent = 'Šis ir demonstrācijas makets. Maksājums nav veikts un dati nav nosūtīti.';
  });
})();
