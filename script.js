// Mobile navigation
const menuToggle = document.getElementById('menuToggle');
const navbar = document.getElementById('navbar');
menuToggle.addEventListener('click', () => {
  const isOpen = navbar.classList.toggle('active');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  menuToggle.textContent = isOpen ? '×' : '☰';
});

document.querySelectorAll('.navbar a').forEach(link => {
  link.addEventListener('click', () => {
    navbar.classList.remove('active');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.textContent = '☰';
  });
});

// Menu category filters
const filterButtons = document.querySelectorAll('.tab');
const foodCards = document.querySelectorAll('.food-card');
filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    filterButtons.forEach(item => item.classList.remove('active'));
    button.classList.add('active');
    const filter = button.dataset.filter;
    foodCards.forEach(card => {
      card.hidden = filter !== 'all' && card.dataset.category !== filter;
    });
  });
});

// Demo reservation form. This does not submit to a real restaurant.
const reservationForm = document.getElementById('reservationForm');
const bookingDate = document.getElementById('bookingDate');
const today = new Date();
const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().split('T')[0];
bookingDate.min = localToday;
reservationForm.addEventListener('submit', event => {
  event.preventDefault();
  const name = document.getElementById('customerName').value.trim();
  const phone = document.getElementById('customerPhone').value.trim();
  const date = bookingDate.value;
  const guests = document.getElementById('guests').value;
  alert(`Thank you, ${name}!\n\nYour demo reservation request details:\nPhone: ${phone}\nDate: ${date}\nGuests: ${guests}\n\nThis is a demonstration only. No real booking has been made.`);
  reservationForm.reset();
});
