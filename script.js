const themeBtn = document.getElementById('themeBtn');
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

themeBtn.addEventListener('click', () => {
  document.body.classList.toggle('light');
  themeBtn.textContent = document.body.classList.contains('light') ? '☾' : '☀';
});

document.getElementById('year').textContent = new Date().getFullYear();

contactForm.addEventListener('submit', (event) => {
  event.preventDefault();

  if (!contactForm.checkValidity()) {
    contactForm.reportValidity();
    return;
  }

  const visitorName = document.getElementById('name').value.trim();
  formStatus.textContent = `Thank you, ${visitorName}! The demo form was submitted successfully.`;
  contactForm.reset();
});
