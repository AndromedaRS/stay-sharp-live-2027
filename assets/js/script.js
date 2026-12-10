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
  const ticketBenefits = {
    standarta: {
      title: 'Ko saņem ar Standarta biļeti',
      items: [
        'Stay Sharp LIVE biļete',
        'SSL Playbook izdrukāts',
        'Plāns, kā iegūt vairāk klientu',
        'Pauzes un networking grafikā',
        'Kafija, ūdens un uzkodas visu dienu'
      ]
    },
    vip: {
      title: 'Ko saņem ar VIP biļeti',
      items: [
        'Viss no Standarta biļetes',
        'Priekšējās rindas ar galdu',
        'VIP networking laiks',
        'Prioritārs Q&A ar spīkeriem',
        'Īpaša ierašanās dāvana'
      ]
    },
    sharp: {
      title: 'Ko saņem ar SHARP biļeti',
      items: [
        'Viss no VIP biļetes',
        'Seksīga piedāvājuma izveide ar VILKM metodi',
        '10 profesionāli Meta reklāmas kreatīvi Tavam biznesam',
        'Reklāmu teksti vai video skripti · 10 virsraksti, 2 pamatteksti',
        'Pilna kampaņu vadība 30 dienas · Meta, Google vai LinkedIn',
        '1:1 zvans ar Niku pēc pasākuma'
      ]
    }
  };

  const benefitsTitle = document.querySelector('#ticket-benefits-title');
  const benefitsList = document.querySelector('#ticket-benefits-list');
  const updateTicketBenefits = selected => {
    const details = ticketBenefits[selected];
    if (!details || !benefitsTitle || !benefitsList) return;
    benefitsTitle.textContent = details.title;
    benefitsList.replaceChildren(...details.items.map(item => {
      const li = document.createElement('li');
      li.textContent = item;
      return li;
    }));
  };

  document.querySelectorAll('.ticket-option input').forEach(input => input.addEventListener('change', () => {
    document.querySelectorAll('.ticket-option').forEach(card => card.classList.toggle('selected', card.querySelector('input').checked));
    if (input.checked) updateTicketBenefits(input.value);
  }));
  const initiallySelectedTicket = document.querySelector('.ticket-option input:checked');
  if (initiallySelectedTicket) updateTicketBenefits(initiallySelectedTicket.value);
  // Format the card number and expiry date for easier entry.
  const cardNumber = document.querySelector('input[name="cardNumber"]');
  if (cardNumber) cardNumber.addEventListener('input', () => {
    const digits = cardNumber.value.replace(/\\D/g, '').slice(0, 19);
    cardNumber.value = digits.replace(/(.{4})/g, '$1 ').trim();
  });
  const cardExpiry = document.querySelector('input[name="cardExpiry"]');
  if (cardExpiry) cardExpiry.addEventListener('input', () => {
    const digits = cardExpiry.value.replace(/\\D/g, '').slice(0, 4);
    cardExpiry.value = digits.length > 2 ? `${digits.slice(0, 2)} / ${digits.slice(2)}` : digits;
  });
  const cardCvc = document.querySelector('input[name="cardCvc"]');
  if (cardCvc) cardCvc.addEventListener('input', () => {
    cardCvc.value = cardCvc.value.replace(/\\D/g, '').slice(0, 4);
  });

  const form = document.querySelector('#checkout-form');
  if (form) form.addEventListener('submit', event => {
    event.preventDefault();
    const note = document.querySelector('#demo-note');
    if (note) note.textContent = 'Šis ir demonstrācijas makets. Maksājums nav veikts un dati nav nosūtīti.';
  });

  // Reveal the countdown after the visitor scrolls beyond the opening view.
  const countdown = document.querySelector('.countdown-strip');
  if (countdown) {
    const revealCountdown = () => countdown.classList.toggle('is-visible', window.scrollY > 150);
    window.addEventListener('scroll', revealCountdown, { passive: true });
    revealCountdown();
    const eventStart = new Date('2027-03-27T12:00:00+02:00').getTime();
    const updateCountdown = () => {
      let remaining = Math.max(0, eventStart - Date.now());
      const units = { days: 86400000, hours: 3600000, minutes: 60000, seconds: 1000 };
      Object.entries(units).forEach(([unit, size]) => {
        const node = countdown.querySelector(`[data-count="${unit}"]`);
        if (!node) return;
        const value = Math.floor(remaining / size);
        node.textContent = unit === 'days' ? value : String(value).padStart(2, '0');
        remaining %= size;
      });
      if (Date.now() >= eventStart) countdown.querySelector('.countdown-label').textContent = 'STAY SHARP LIVE 2027 · PASĀKUMS IR SĀCIES';
    };
    updateCountdown();
    window.setInterval(updateCountdown, 1000);
  }
})();
