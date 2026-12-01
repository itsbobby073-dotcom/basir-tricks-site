// Basir Tricks — small interactions only. No backend.
const burger = document.getElementById('burger');
const navLinks = document.getElementById('navLinks');
if (burger && navLinks) {
  burger.addEventListener('click', () => navLinks.classList.toggle('open'));
  navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));
}
document.getElementById('yr').textContent = new Date().getFullYear();

// Class filter chips
const chips = document.querySelectorAll('.chip');
const cards = document.querySelectorAll('.class-card');
chips.forEach(chip => chip.addEventListener('click', () => {
  chips.forEach(c => c.classList.remove('active'));
  chip.classList.add('active');
  const f = chip.dataset.filter;
  cards.forEach(card => {
    if (f === 'all') card.style.display = '';
    else if (f === 'AI') card.style.display = card.dataset.cat === 'AI' ? '' : 'none';
    else card.style.display = (card.dataset.level || '').includes(f) ? '' : 'none';
  });
}));

// Scroll reveal (light)
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.12 });
document.querySelectorAll('.class-card, .gcard, .about-card, .chat-mock, .cta-card').forEach(el => {
  el.classList.add('reveal'); io.observe(el);
});

// Placeholder CTA buttons (guides cards with href="#") — show friendly note, don't fake navigation
document.querySelectorAll('a[href="#"]').forEach(a => a.addEventListener('click', (e) => {
  e.preventDefault();
  const old = a.textContent;
  a.textContent = 'Coming soon — guide yahan ghayeb? Zaroor';
  setTimeout(() => { a.textContent = old; }, 1600);
}));

// Register buttons that point to #contact — nudge to contact section
document.querySelectorAll('.cc-btn').forEach(b => b.addEventListener('click', () => {
  const note = document.querySelector('.cta-note');
  if (note) note.textContent = 'Register placeholder hai — email link set karein (index.html mein mailto).';
}));
