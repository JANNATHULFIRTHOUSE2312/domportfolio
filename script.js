// Smooth scroll and active nav link highlighting
document.querySelectorAll('a.nav-link').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const targetId = link.getAttribute('href').slice(1);
    document.getElementById(targetId).scrollIntoView({ behavior: 'smooth' });

    document.querySelectorAll('a.nav-link').forEach(nav => nav.classList.remove('active'));
    link.classList.add('active');
  });
});

// Fade in sections on scroll
const faders = document.querySelectorAll('.fade-in');

const appearOptions = {
  threshold: 0.25,
  rootMargin: "0px 0px -50px 0px"
};

const appearOnScroll = new IntersectionObserver(function(entries, appearOnScroll) {
  entries.forEach(entry => {
    if(!entry.isIntersecting) return;
    entry.target.classList.add('appear');
    appearOnScroll.unobserve(entry.target);
  });
}, appearOptions);

faders.forEach(fader => {
  appearOnScroll.observe(fader);
});

// Contact Form
const form = document.getElementById('contact-form');
const statusMessage = document.querySelector('.form-status');

form.addEventListener('submit', e => {
  e.preventDefault();

  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const message = form.message.value.trim();

  if(name === '' || email === '' || message === '') {
    statusMessage.textContent = 'Please fill in all fields.';
    return;
  }

  // Here you can integrate real backend or email service

  // For demo: log form data and show success message
  console.log('Contact Form Submission:', { name, email, message });
  statusMessage.style.color = '#4caf50';
  statusMessage.textContent = 'Thank you! Your message has been sent.';

  form.reset();

  setTimeout(() => {
    statusMessage.textContent = '';
    statusMessage.style.color = '#f72585';
  }, 4000);
});
