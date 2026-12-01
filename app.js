// Basir Tricks — interactions: nav, filters, guides, topics, register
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

// Guide toggles (guides + classes)
document.querySelectorAll('.guide-toggle').forEach(btn => {
  btn.addEventListener('click', () => {
    const body = document.getElementById(btn.dataset.guide);
    if (!body) return;
    const open = !body.hidden;
    body.hidden = open;
    btn.textContent = open ? btn.textContent.replace('▴','▾') : btn.textContent.replace('▾','▴');
  });
});

// Pre-fill register class when Register clicked
document.querySelectorAll('.cc-btn').forEach(a => {
  a.addEventListener('click', () => {
    const sel = document.getElementById('rfClass');
    if (sel && a.dataset.class) sel.value = a.dataset.class;
    document.getElementById('regNote').textContent = 'Class chuni gayi: ' + (a.dataset.class||'') + ' — ab naam/email likh kar Confirm dabayein.';
  });
});

// Register form → WhatsApp
const form = document.getElementById('regForm');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('rfName').value.trim();
  const email = document.getElementById('rfEmail').value.trim();
  const cls = document.getElementById('rfClass').value;
  const msg = 'Salam Basir, main ' + name + ' (' + email + ') — class registration: ' + cls + '. Zoom link bhej dein.';
  window.open('https://wa.me/923379792073?text=' + encodeURIComponent(msg), '_blank');
});
document.getElementById('emailBtn').addEventListener('click', () => {
  const name = document.getElementById('rfName').value.trim();
  const email = document.getElementById('rfEmail').value.trim();
  const cls = document.getElementById('rfClass').value;
  const body = 'Name: ' + name + ' | Email: ' + email + ' | Class: ' + cls;
  window.location.href = 'mailto:support@basirtricks.com?subject=' + encodeURIComponent('Class Registration: ' + cls) + '&body=' + encodeURIComponent(body);
});

// Topics — guided answers (static, honest)
const answers = {
  capcut: ['CapCut cut nahi lagta', 'Beat par seekh lagao → Trim ± → Speed curves سے smooth. Cut یہاں نہیں، فریم ٹائمنگ میں ہوتا ہے: Split کو 1 frame حرکت کراؤ. Guide class 01 دیکھیں.'],
  zoom: ['Zoom link kahan hai', 'Link صرف رجسٹریشن کے بعد WhatsApp/Email میں جاتا ہے۔ Register فارم بھریں — پھر تصدیق 24 گھنٹے میں. یہ کبھی ویب سائٹ پر پوسٹ نہیں ہوگا.'],
  monetize: ['Facebook monetize kaise hoga', 'Pro mode ON → Monetization policies پڑھیں → Dashboard میں Eligibility دیکھیں → Content monetization join کریں. اصل فوٹیج ضروری ہے.'],
  music: ['Copyright free music', 'YouTube Audio Library, Pixabay, Pexels. CC BY track پر credit لازمی. Download page screenshot رکھیں.'],
  hook: ['Hook kaise likhun', '5 بنائیں: سوال / شوکنگ فیکٹ / کہانی / "غلی نہ کریں" / Curiosity gap. سب سے true اور strong چنیں.'],
  voice: ['Voice saaf nahi aati', 'Room بند، فون 6 انچ، پنکھا بند. CapCut میں Noise reduction + Normalize voice.']
};
document.querySelectorAll('#topics button').forEach(b => {
  b.addEventListener('click', () => {
    const a = answers[b.dataset.topic];
    if (!a) return;
    document.getElementById('taTitle').textContent = a[0];
    document.getElementById('taBody').textContent = a[1];
    document.getElementById('topicAnswer').hidden = false;
  });
});

// Scroll reveal (light)
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.12 });
document.querySelectorAll('.class-card, .gcard, .model').forEach(el => {
  el.classList.add('reveal'); io.observe(el);
});
