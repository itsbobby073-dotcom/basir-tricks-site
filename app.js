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

// Sign Up + Profile (local demo, no server)
const KEY='basirProfile';
const signupModal=document.getElementById('signupModal');
const openSignup=document.getElementById('openSignup');
const closeSignup=document.getElementById('closeSignup');
function getProfile(){ try{return JSON.parse(localStorage.getItem(KEY))}catch(e){return null} }
function setProfile(p){ localStorage.setItem(KEY,JSON.stringify(p)); renderProfile(); }
let pendingClass=null;

if(openSignup) openSignup.addEventListener('click',()=>{
  if(getProfile()){ document.getElementById('profileEdit').hidden=false; document.getElementById('profile').scrollIntoView({behavior:'smooth'}); return; }
  signupModal.hidden=false;
});
if(closeSignup) closeSignup.addEventListener('click',()=> signupModal.hidden=true);
signupModal.addEventListener('click',e=>{ if(e.target===signupModal) signupModal.hidden=true; });

document.getElementById('signupForm').addEventListener('submit',e=>{
  e.preventDefault();
  const pass=document.getElementById('suPass').value;
  const conf=document.getElementById('suConfirm').value;
  const msg=document.getElementById('suMsg');
  if(pass!==conf){ msg.textContent='Password match nahi hua — dobara likhein.'; return; }
  if(pass.length<6){ msg.textContent='Password kam se kam 6 letters ka hona chahiye.'; return; }
  setProfile({
    name:document.getElementById('suName').value.trim(),
    email:document.getElementById('suEmail').value.trim(),
    phone:document.getElementById('suPhone').value.trim(),
    dob:document.getElementById('suDob').value,
    bio:'', img:'', classes:[]
  });
  signupModal.hidden=true;
  document.getElementById('profile').scrollIntoView({behavior:'smooth'});
  if(pendingClass){
    const pr=getProfile(); pr.classes.push(pendingClass); setProfile(pr);
    pendingClass=null;
  }
});

function renderProfile(){
  const pr=getProfile();
  const auth=document.getElementById('authArea');
  if(!pr){ document.getElementById('profName').textContent='Guest'; document.getElementById('profEmail').textContent='Sign Up karne par naam yahan dikhega'; document.getElementById('profileEdit').hidden=true;
    document.getElementById('myClasses').textContent='Abhi koi class register nahi hui — Register dabayein, phir Sign Up karein.'; return; }
  auth.innerHTML='<p class="cta-note">Welcome, '+pr.name+' — profile neeche edit kar sakte hain.</p>';
  document.getElementById('profName').textContent=pr.name;
  document.getElementById('profEmail').textContent=pr.email;
  document.getElementById('profPhone').textContent=pr.phone;
  document.getElementById('profBio').textContent=pr.bio||'';
  document.getElementById('peName').value=pr.name; document.getElementById('pePhone').value=pr.phone; document.getElementById('peBio').value=pr.bio||'';
  document.getElementById('profileEdit').hidden=false;
  const img=document.getElementById('profImg');
  if(pr.img){ img.src=pr.img; img.style.display='block'; document.getElementById('avatarPh').style.display='none'; }
  const mc=document.getElementById('myClasses');
  mc.innerHTML = pr.classes.length ? pr.classes.map(c=>'• '+c).join('<br>') : 'Abhi koi class register nahi hui — Register dabayein.';
}
renderProfile();

document.getElementById('saveProfile').addEventListener('click',()=>{
  const pr=getProfile(); if(!pr) return;
  pr.name=document.getElementById('peName').value.trim()||pr.name;
  pr.phone=document.getElementById('pePhone').value.trim();
  pr.bio=document.getElementById('peBio').value.trim();
  pr.user=(document.getElementById('peUser').value.trim()||'guest').replace('@','').replace(/\s+/g,'_');
  pr.loc=document.getElementById('peLoc').value.trim()||'Quetta';
  setProfile(pr);
});
document.getElementById('peFile').addEventListener('change',e=>{
  const f=e.target.files[0]; if(!f) return;
  const r=new FileReader(); r.onload=()=>{ const pr=getProfile(); if(pr){ pr.img=r.result; setProfile(pr);} }; r.readAsDataURL(f);
});
document.getElementById('logout').addEventListener('click',()=>{ localStorage.removeItem(KEY); location.reload(); });

// Gate Register buttons: require signup first
document.querySelectorAll('.cc-btn').forEach(a=>{
  const orig=a.getAttribute('href');
  a.addEventListener('click',e=>{
    const pr=getProfile();
    if(!pr){ e.preventDefault(); pendingClass=a.dataset.class; signupModal.hidden=false;
      document.getElementById('suMsg').textContent='Pehle Sign Up karein — phir "'+(pendingClass||'')+'" register hogi.';
      return; }
    if(!pr.classes.includes(a.dataset.class)){ pr.classes.push(a.dataset.class); setProfile(pr); }
    a.setAttribute('href','#profile');
    document.getElementById('regNote').textContent='Shukriya! "'+a.dataset.class+'" aapki My Classes mein add ho gayi. Zoom link WhatsApp/Email par aayega.';
  });
});

// Profile app screen: tabs + edit/share + cover/avatar
document.querySelectorAll('#tabs .tab').forEach(t=>t.addEventListener('click',()=>{
  document.querySelectorAll('#tabs .tab').forEach(x=>x.classList.remove('active'));
  t.classList.add('active');
  ['classes','about','posts'].forEach(k=>document.getElementById('tab-'+k).hidden = k!==t.dataset.tab);
}));
const editToggle=document.getElementById('editToggle');
if(editToggle) editToggle.addEventListener('click',()=>{
  const pe=document.getElementById('profileEdit'); pe.hidden=!pe.hidden;
});
document.getElementById('shareBtn').addEventListener('click',()=>{
  if(navigator.share){ navigator.share({title:'Basir Tricks', text:document.getElementById('profName').textContent+' — @'+(document.getElementById('profUser').textContent.replace('@','')), url:location.href}).catch(()=>{}); }
  else { navigator.clipboard && navigator.clipboard.writeText(location.href); alert('Link copy ho gaya!'); }
});
const coverFile=document.getElementById('coverFile');
if(coverFile) coverFile.addEventListener('change',e=>{
  const f=e.target.files[0]; if(!f) return;
  const r=new FileReader(); r.onload=()=>{ const pr=getProfile(); if(pr){ pr.cover=r.result; setProfile(pr);} }; r.readAsDataURL(f);
});
// extend renderProfile: show username/location/cover/about
const _renderProfile=renderProfile;
renderProfile=function(){
  _renderProfile();
  const pr=getProfile();
  if(!pr) return;
  document.getElementById('profUser').textContent='@'+(pr.user||'guest');
  document.getElementById('profMeta').innerHTML='📍 '+(pr.loc||'Quetta')+' · <span>'+pr.email+'</span> · <span>'+pr.phone+'</span>';
  document.getElementById('aboutText').textContent=(pr.bio||'—')+' · '+pr.email;
  if(pr.cover){ const ci=document.getElementById('coverImg'); ci.src=pr.cover; ci.style.display='block'; }
};
// fill edit fields on render
const _setProfile=setProfile;
setProfile=function(p){ _setProfile(p); };
