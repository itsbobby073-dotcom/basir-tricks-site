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

// Open Guide — Ek Sign Up = sab guides open (koi per-class Register nahi)
var ZOOM_TIP = 'Zoom: link kabhi public page par nahi hota. Sign Up sirf is device mein save hota hai; Zoom link Basir manually WhatsApp par bhejta hai — automatic delivery nahi hoti.';
function ensureZoomTip(body){
  if(!body || body.querySelector('.zoom-tip')) return;
  var zp=document.createElement('p');
  zp.className='guide-tip zoom-tip';
  zp.textContent=ZOOM_TIP;
  body.appendChild(zp);
}
function openGuide(id, scroll){
  var body = id && document.getElementById(id);
  if(!body) return false;
  ensureZoomTip(body);
  var wasHidden = body.hidden;
  if(wasHidden){
    body.hidden = false;
    document.querySelectorAll('.guide-toggle[data-guide="'+id+'"]').forEach(function(b){ b.textContent = b.textContent.replace('▾','▴'); b.setAttribute('aria-expanded','true'); });
  }
  if(scroll){ body.scrollIntoView({behavior:'smooth', block:'nearest'}); }
  return true;
}
// Guide toggles (guides + classes)
document.querySelectorAll('.guide-toggle').forEach(btn => {
  btn.addEventListener('click', () => {
    const body = document.getElementById(btn.dataset.guide);
    if (!body) return;
    ensureZoomTip(body);
    const open = !body.hidden;
    body.hidden = open;
    btn.textContent = open ? btn.textContent.replace('▴','▾') : btn.textContent.replace('▾','▴');
    btn.setAttribute('aria-expanded', String(!open));
  });
});
// Live cards: Open Guide -> #classes guide auto open
document.querySelectorAll('.live-open').forEach(a => {
  a.addEventListener('click', (e) => {
    var gid = a.getAttribute('data-guide') || a.getAttribute('data-scrollto');
    if(gid && document.getElementById(gid)){
      e.preventDefault();
      document.getElementById('classes').scrollIntoView({behavior:'smooth'});
      setTimeout(()=>{ openGuide(gid, true); }, 450);
    }
  });
});
// Class card click -> its guide auto open (target links/buttons par click se alag)
document.querySelectorAll('.class-card').forEach(card => {
  card.addEventListener('click', (e) => {
    if(e.target.closest('a,button,input,select,textarea,label')) return;
    var tgl = card.querySelector('.guide-toggle');
    if(tgl && tgl.dataset.guide){ openGuide(tgl.dataset.guide, true); }
  });
});

// One-time form -> WhatsApp (koi per-class select nahi; sab classes open)
const form = document.getElementById('regForm');
if(form){
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = (document.getElementById('rfName')||{}).value || '';
    const email = (document.getElementById('rfEmail')||{}).value || '';
    const msg = 'Salam Basir, main ' + name.trim() + ' (' + email.trim() + ') — Zoom class updates chahiyein (all classes). Zoom link bhej dein.';
    window.open('https://wa.me/923703202242?text=' + encodeURIComponent(msg), '_blank');
  });
}
var emailBtn = document.getElementById('emailBtn');
if(emailBtn){
  emailBtn.addEventListener('click', () => {
    const name = (document.getElementById('rfName')||{}).value || '';
    const email = (document.getElementById('rfEmail')||{}).value || '';
    const body = 'Name: ' + name.trim() + ' | Email: ' + email.trim() + ' | Zoom class updates (all classes)';
    window.location.href = 'mailto:support@basirtricks.com?subject=' + encodeURIComponent('Zoom class updates (all classes)') + '&body=' + encodeURIComponent(body);
  });
}

// Topics — guided answers (static, honest)
const answers = {
  capcut: ['CapCut cut nahi lagta', 'Beat par seekh lagao → Trim ± → Speed curves سے smooth. Cut یہاں نہیں، فریم ٹائمنگ میں ہوتا ہے: Split کو 1 frame حرکت کراؤ. Guide class 01 دیکھیں.'],
  zoom: ['Zoom link kahan hai', 'Link kabhi public page par nahi hota. Sign Up sirf is device mein save hota hai (koi server account nahi). WhatsApp tab khulta hai jab user message bhejta hai; Zoom link Basir manually bhejta hai — automatic nahi.'],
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

// ---- Backend sync (Google Sheet Apps Script) ----
function backendWebhook(){ try{ return (window.BASIR_BACKEND && window.BASIR_BACKEND.SHEET_WEBHOOK_URL || "").trim(); }catch(e){ return ""; } }
function backendEnabled(){ try{ return !!(window.BASIR_BACKEND && window.BASIR_BACKEND.SYNC_ENABLED); }catch(e){ return false; } }
function setSuMsg(txt, ok){
  var m=document.getElementById('suMsg'); if(!m) return;
  m.textContent=txt;
  m.style.color= ok ? '#A7F3D0' : '#FCA5A5';
  m.style.fontWeight='700';
}
async function sha256Hex(s){
  try{
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
    return Array.from(new Uint8Array(buf)).map(b=>b.toString(16).padStart(2,'0')).join('');
  }catch(e){ return 'hash-unavailable'; }
}
async function syncSignupToSheet(payload){
  const url = backendWebhook();
  const enabled = backendEnabled();
  if(!enabled || !url){
    setSuMsg('Signup is device mein save ho gaya — owner Sheet sync abhi set nahi, is liye mujhe nahi dikhega. Sheet setup README dekhein.', false);
    return {ok:false, reason:'no-webhook'};
  }
  try{
    await fetch(url, { method:'POST', mode:'no-cors', headers:{'Content-Type':'application/json'}, body: JSON.stringify(payload) });
    setSuMsg('Signup save + Sheet sync ho gaya!', true);
    return {ok:true};
  }catch(err){
    setSuMsg('Signup is device mein save ho gaya, lekin Sheet sync fail hua — README se Webhook URL check karein.', false);
    return {ok:false, reason:'fetch-failed'};
  }
}
// Guest ki IP fix karne ke liye nahi — IP inspect karein

const signupModal=document.getElementById('signupModal');
const openSignup=document.getElementById('openSignup');
const closeSignup=document.getElementById('closeSignup');
function getProfile(){ try{return JSON.parse(localStorage.getItem(KEY))}catch(e){return null} }
function isLoggedIn(){ return !!getProfile(); }
function closeAiDrawer(){ const d=document.getElementById('aiDrawer'); const f=document.getElementById('aiFab'); if(d) d.hidden=true; if(f) f.textContent='✦ Basir AI'; }
function openSignupModal(){ closeAiDrawer(); const m=document.getElementById('signupModal'); if(m) m.hidden=false; }
function openJoinModal(){ closeAiDrawer(); const m=document.getElementById('joinModal'); if(m) m.hidden=false; }
function closeJoinModal(){ const m=document.getElementById('joinModal'); if(m) m.hidden=true; }
(function wireJoin(){
  var jm=document.getElementById('joinModal');
  var cx=document.getElementById('closeJoin');
  if(cx) cx.addEventListener('click', closeJoinModal);
  if(jm) jm.addEventListener('click', function(e){ if(e.target===jm) closeJoinModal(); });
  var br=document.getElementById('joinBrowse');
  if(br) br.addEventListener('click', function(){ closeJoinModal(); document.getElementById('classes').scrollIntoView({behavior:'smooth'}); });
  var nj=document.getElementById('joinNumber');
  if(nj) nj.addEventListener('click', function(){ closeJoinModal(); openSignupModal(); });
  document.querySelectorAll('.join-soon').forEach(function(b){
    b.addEventListener('click', function(){
      var n=document.getElementById('joinNote');
      if(n) n.textContent = b.dataset.soon + ' login jald aa raha hai — abhi WhatsApp ya Number se join karo.';
    });
  });
  var jp=document.getElementById('joinPhoneBtn');
  if(jp) jp.addEventListener('click', function(){
    var p=((document.getElementById('joinPhone')||{}).value||'').replace(/\D/g,'');
    var n=document.getElementById('joinPhoneNote');
    if(p.length<10){ if(n) n.textContent='Sahi number likhein (kam se kam 10 digits, PK +92 ke baghair).'; return; }
    var sp=document.getElementById('suPhone'); if(sp) sp.value='0'+p.slice(-10);
    closeJoinModal(); openSignupModal();
  });
  var je=document.getElementById('joinEmail');
  if(je) je.addEventListener('click', function(){ closeJoinModal(); openSignupModal(); });
  var jc=document.getElementById('joinCreate');
  if(jc) jc.addEventListener('click', function(){ closeJoinModal(); openSignupModal(); });
  function openFromHash(){
    var h=location.hash;
    if(h==='#register'||h==='#join'){
      if(getProfile()){ var pf=document.getElementById('profile'); if(pf) pf.scrollIntoView({behavior:'smooth'}); }
      else { openJoinModal(); }
      try{ history.replaceState(null,'',location.pathname+location.search); }catch(e){}
    }
  }
  window.addEventListener('hashchange', openFromHash);
  openFromHash();
  // Startup interface: bina Sign Up (guest) ke liye site khulte hi Join screen auto khule.
  // Pehle se Sign Up wale device par nahi khulti; deep-link (#profile waghera) par bhi nahi.
  if(!getProfile() && !location.hash){
    var _autoShown=false;
    try{ _autoShown=!!sessionStorage.getItem('basirJoinAuto'); sessionStorage.setItem('basirJoinAuto','1'); }catch(e){}
    if(!_autoShown) setTimeout(openJoinModal, 350);
  }
  document.querySelectorAll('a[href="#register"], a[href="#join"], [data-open-join]').forEach(function(a){
    a.addEventListener('click', function(e){
      e.preventDefault();
      if(getProfile()){ document.getElementById('profile').scrollIntoView({behavior:'smooth'}); return; }
      openJoinModal();
    });
  });
  var oj=document.getElementById('openJoin');
  if(oj) oj.addEventListener('click', function(){
    if(getProfile()){ document.getElementById('profile').scrollIntoView({behavior:'smooth'}); return; }
    openJoinModal();
  });
})();
function setProfile(p){ localStorage.setItem(KEY,JSON.stringify(p)); renderProfile(); }
// ---- Personal activity: XP / Streak / Level (asal activity se, nakli numbers nahi) ----
const ACTKEY='basirActivity';
function _todayStr(){ var d=new Date(); return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); }
function _yestStr(){ var d=new Date(); d.setDate(d.getDate()-1); return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); }
function getActivity(){ try{ return JSON.parse(localStorage.getItem(ACTKEY)) || {lastActive:'', streak:0, liveAttended:0, days:[]}; }catch(e){ return {lastActive:'', streak:0, liveAttended:0, days:[]}; } }
function saveActivity(a){ try{ localStorage.setItem(ACTKEY, JSON.stringify(a)); }catch(e){} }
function touchActivity(){
  var a=getActivity(); var t=_todayStr();
  if(a.lastActive===t) return a;
  if(a.lastActive===_yestStr()) a.streak=(a.streak||0)+1; else a.streak=1;
  a.lastActive=t;
  a.days=a.days||[]; if(a.days.indexOf(t)===-1) a.days.push(t);
  if(typeof a.xp==='number'){ var wd=new Date().getDay(); a.xp += (wd===0||wd===6) ? 20 : 10; } // daily open +10, WEEKEND +20 double (streak tootne par XP nahi kata)
  saveActivity(a); return a;
}
function ensureXP(pr,a){
  // XP accumulator: daily open +10 (touchActivity), guide complete +50 (naya class)
  if(typeof a.xp!=='number'){
    var d=(pr&&pr.classes||[]).length, o=Object.keys((pr&&pr.progress)||{}).length;
    a.xp=d*100+o*50+(a.streak||0)*25; // purane formula se ek dafa migrate
    a.xpGuides=(pr&&pr.classes||[]).slice();
    saveActivity(a);
  }
  var known=a.xpGuides||[]; var added=0;
  (pr&&pr.classes||[]).forEach(function(c){ if(known.indexOf(c)===-1){ added++; known.push(c);} });
  if(added){ a.xp=(a.xp||0)+added*50; a.xpGuides=known; saveActivity(a); }
  return a;
}
function fmtXP(n){
  if(n>=1000){ var v=(n/1000); return (Math.round(v*10)/10).toString().replace('.0','')+'K ایکسپی'; }
  return n+' ایکسپی';
}
function levelForXP(xp){
  if(xp>=3000) return 'لیول 4 ماہر';
  if(xp>=1500) return 'لیول 3 تخلیق کار';
  if(xp>=500) return 'لیول 2 سیکھنے والا';
  return 'لیول 1 نیا سیکھنے والا';
}
function computeStats(pr){
  if(!pr) return {xp:0, streak:0, live:0, guides:0, level:'لیول 1 نیا سیکھنے والا', days:[]};
  var a=touchActivity(); ensureXP(pr,a); a=getActivity();
  var done=(pr.classes||[]).length;
  var xp=a.xp||0;
  return {xp:xp, streak:a.streak||0, live:a.liveAttended||0, guides:done, level:levelForXP(xp), days:a.days||[]};
}
function levelInfo(xp){
  var steps=[{at:0,name:'لیول 1 نیا سیکھنے والا'},{at:500,name:'لیول 2 سیکھنے والا'},{at:1500,name:'لیول 3 تخلیق کار'},{at:3000,name:'لیول 4 ماہر'}];
  var i=0; for(var k=0;k<steps.length;k++){ if(xp>=steps[k].at) i=k; }
  var cur=steps[i].at, next=(i+1<steps.length)?steps[i+1].at:null;
  var pct= next? Math.max(0,Math.min(1,(xp-cur)/(next-cur))) : 1;
  return {name:steps[i].name, cur:cur, next:next, pct:pct};
}

var ICO={
flame:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2c.5 3.2-1.6 4.6-3 6.1C7.6 9.6 7 11.1 7 12.6a5 5 0 0 0 10 0C17 9.2 13.8 7 12 2z"/></svg>',
check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M4 12.5l5 5L20 6.5"/></svg>',
lock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',
book:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 5a2 2 0 0 1 2-2h14v16H6a2 2 0 0 0-2 2V5z"/><path d="M4 19a2 2 0 0 1 2-2h14"/></svg>',
clapper:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="10" width="18" height="10" rx="2"/><path d="M3 10l2.5-5.5 3 1L6 11M9.5 10l2.5-5.5 3 1L12.5 11M16 10l2.5-5.5 3 1L19 11"/></svg>',
calendar:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
star:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.3 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8z"/></svg>',
crown:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 8l4 4 5-6 5 6 4-4-1.5 10h-15L3 8z"/></svg>'
};
var GUIDES=[
 {t:'Video Editing (CapCut)',pdf:'pdf-guides/editing-capcut.pdf'},
 {t:'Vlogging',pdf:''},
 {t:'Motion Graphics (Alight Motion)',pdf:'pdf-guides/editing-alight-motion.pdf'},
 {t:'Graphic Design',pdf:'pdf-guides/editing-photopea.pdf'},
 {t:'AI Tools for Creators',pdf:''},
 {t:'Research & Resources',pdf:''},
 {t:'Thumbnail Design',pdf:''},
 {t:'Color Grading',pdf:'pdf-guides/editing-davinci-resolve.pdf'},
 {t:'Sound Design & Audio',pdf:''},
 {t:'Shorts/Reels Strategy',pdf:'pdf-guides/editing-capcut.pdf'},
 {t:'AI Video Generation',pdf:'pdf-guides/runway.pdf'},
 {t:'AI Image Prompting',pdf:'pdf-guides/flux.pdf'},
 {t:'Scriptwriting & Storytelling',pdf:''},
 {t:'Mobile Photography',pdf:''}
];
var GPAL=[['#E879F9','#A855F7'],['#FB923C','#F472B6'],['#A855F7','#6366F1'],['#F472B6','#FB923C'],['#6366F1','#06B6D4'],['#06B6D4','#A855F7'],['#FB923C','#E879F9'],['#F472B6','#A855F7']];
var BADGES=[
 {n:'First Guide',d:'1 guide complete',ic:'book',ok:function(st){return st.guides>=1;}},
 {n:'Streak Hero',d:'3 din streak',ic:'flame',ok:function(st){return st.streak>=3;}},
 {n:'Editor',d:'5 guides complete',ic:'clapper',ok:function(st){return st.guides>=5;}},
 {n:'Weekend Warrior',d:'Sat + Sun active',ic:'calendar',ok:function(st){return weekendPair(st.days||[]);}},
 {n:'Creator',d:'1.5K XP',ic:'star',ok:function(st){return st.xp>=1500;}},
 {n:'Pro',d:'3K XP',ic:'crown',ok:function(st){return st.xp>=3000;}}
];

var PEERS=[2400,1800,1500,1350,900,600,300]; // anonymous demo board — sirf XP numbers, koi fake identity/follower nahi
function weekendPair(days){
  var set={}; (days||[]).forEach(function(d){ set[d]=1; });
  function iso(d){ return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); }
  for(var dstr in set){
    var d=new Date(dstr+'T12:00:00'); var dow=d.getDay();
    if(dow===6){ var s=new Date(d); s.setDate(d.getDate()+1); if(set[iso(s)]) return true; }
    if(dow===0){ var s2=new Date(d); s2.setDate(d.getDate()-1); if(set[iso(s2)]) return true; }
  }
  return false;
}
function rankFor(xp){ var r=1; PEERS.forEach(function(x){ if(x>xp) r++; }); return r; }
function renderBoard(st,rk){
  var el=document.getElementById('boardRows'), by=document.getElementById('boardYou'); if(!el) return;
  var pr=getProfile();
  var rows=PEERS.map(function(x){ return {xp:x,me:false}; });
  if(pr) rows.push({xp:st.xp,me:true});
  rows.sort(function(p,q){ return q.xp-p.xp; });
  var shown=rows.slice(0,3);
  var meRow=rows.filter(function(r){ return r.me; })[0];
  if(meRow && shown.indexOf(meRow)===-1) shown.push(meRow);
  var h='';
  shown.forEach(function(r){
    var pos=rows.indexOf(r)+1;
    h+='<div class="brow'+(r.me?' me':'')+'"><span class="rk">#'+pos+'</span><span class="bxp">'+fmtXP(r.xp)+(r.me?' · تم':'')+'</span></div>';
  });
  el.innerHTML=h;
  if(by&&pr) by.textContent='#'+rk+' · '+fmtXP(st.xp);
}
function renderGift(rk){
  var g=document.getElementById('giftStrip'), gt=document.getElementById('giftText'); if(!g||!gt) return;
  if(rk<=3){ g.classList.add('on'); gt.textContent='Free Guide Gift Unlock ہو گیا! Top 3 میں ہو'; }
  else { g.classList.remove('on'); gt.textContent='اگلے ہفتے Top 3 بنو — Free Guide Gift پاؤ'; }
}
function updateProfileStats(){
  var pr=getProfile();
  var st=computeStats(pr);
  var li=levelInfo(st.xp);
  var tot=li.next? Math.max(0,Math.min(1,(st.xp||0)/li.next)) : 1; // 1.2K/1.5K = 80% total-to-next
  var e1=document.getElementById('statXP'), e2=document.getElementById('statStreak'), e3=document.getElementById('statGuides');
  var s1=document.getElementById('statXPSub'), s2=document.getElementById('statStreakSub'), s3=document.getElementById('statLevel');
  if(s1) s1.textContent='XP Points';
  if(s2) s2.textContent='Day Streak';
  if(s3) s3.textContent='Guides Done';
  if(e3) e3.textContent=st.guides+'/14';
  // Animated count-up (1s) — level-up feel on load
  if(e1){
    var target=st.xp, t0=performance.now();
    function step(t){
      var p=Math.min(1,(t-t0)/1000); var eased=1-Math.pow(1-p,3);
      e1.textContent=fmtXP(Math.round(target*eased));
      if(p<1) requestAnimationFrame(step); else e1.textContent=fmtXP(target);
    }
    requestAnimationFrame(step);
  }
  if(e2){
    var sTarget=st.streak, s0=performance.now();
    function sStep(t){
      var p=Math.min(1,(t-s0)/1000); var eased=1-Math.pow(1-p,3);
      e2.innerHTML=Math.round(sTarget*eased)+ICO.flame;
      if(p<1) requestAnimationFrame(sStep); else e2.innerHTML=sTarget+ICO.flame;
    }
    requestAnimationFrame(sStep);
  }
  var lc0=document.getElementById('liveChipText'); if(lc0) lc0.textContent=st.live+' Live';
  // Glowing XP ring fill (283 = 2*pi*45)
  var ring=document.getElementById('xpRingFill');
  if(ring){ ring.style.strokeDashoffset='283'; requestAnimationFrame(function(){ requestAnimationFrame(function(){ ring.style.strokeDashoffset=String(283*(1-tot)); }); }); }
  // Level badge pill under avatar
  var lb=document.getElementById('levelBadge'); if(lb) lb.textContent=st.level;
  // Next level progress bar + text
  var nl=document.getElementById('nextLevelText'), nw=document.getElementById('xpNowText'), nf=document.getElementById('nextLevelFill');
  if(nl) nl.textContent= li.next? ('Next level: '+(li.next-st.xp)+' XP aur') : 'Max Level — Pro!';
  if(nw) nw.textContent= fmtXP(st.xp)+' / '+(li.next?fmtXP(li.next):fmtXP(st.xp));
  if(nf){ nf.style.width='0%'; requestAnimationFrame(function(){ requestAnimationFrame(function(){ nf.style.width=(tot*100)+'%'; }); }); }
  try{ renderWeekDots(getActivity()); }catch(e){}
  try{ renderGuidesGrid(); }catch(e){}
  try{ renderBadges(st); }catch(e){}
  var rk=rankFor(st.xp);
  var rc=document.getElementById('rankChip'); if(rc) rc.textContent='Rank #'+rk;
  try{ renderBoard(st, rk); }catch(e){}
  try{ renderGift(rk); }catch(e){}
}


if(openSignup) openSignup.addEventListener('click',()=>{
  if(getProfile()){ document.getElementById('profile').scrollIntoView({behavior:'smooth'}); return; }
  openSignupModal();
});
if(closeSignup) closeSignup.addEventListener('click',()=> signupModal.hidden=true);
signupModal.addEventListener('click',e=>{ if(e.target===signupModal) signupModal.hidden=true; });

document.getElementById('signupForm').addEventListener('submit', async (e)=>{
  e.preventDefault();
  const pass=document.getElementById('suPass').value;
  const conf=document.getElementById('suConfirm').value;
  const msg=document.getElementById('suMsg');
  if(pass!==conf){ msg.textContent='Password match nahi hua — dobara likhein.'; msg.style.color=''; return; }
  if(pass.length<6){ msg.textContent='Password kam se kam 6 letters ka hona chahiye.'; msg.style.color=''; return; }
  const profile={
    user:(document.getElementById('suUser').value.trim()||'guest').replace('@','').replace(/\s+/g,'_').toLowerCase(),
    name:document.getElementById('suName').value.trim(),
    email:document.getElementById('suEmail').value.trim(),
    phone:document.getElementById('suPhone').value.trim(),
    dob:'',
    bio:'', img:'', classes:[], current:'Video Editing (CapCut)', satisfaction:50, progress:{}
  };
  // Password kabhi plain save nahi karte — sirf SHA-256 hash rakhen (demo ke liye)
  profile.passHash = await sha256Hex(pass);
  profile.createdAt = new Date().toISOString();
  setProfile(profile);
  // WhatsApp notify Basir — password kabhi nahi jata, sirf naam/email/phone
  var waText = 'نیا سائن اپ — نام: ' + profile.name + ' | ای میل: ' + profile.email + ' | فون: ' + profile.phone + ' | کلاس: لائیو کلاس کل 5 PM (CapCut)، زوم لنک بھیج دیں۔';
  window.open('https://wa.me/923703202242?text=' + encodeURIComponent(waText), '_blank');
  setSuMsg('شکریہ! پروفائل صرف اس ڈیوائس میں محفوظ ہوئی ہے۔ Sign Up submit par WhatsApp prefilled window khul gayi hai — message khud send karen to Basir ko milegi. Zoom link manual aur confirm nahi, automatic nahi.', true);
  // Sheet sync (password kabhi nahi jata — sirf hash bhi nahi, sirf naam/email/phone)
  const syncPayload={
    event:'signup',
    name:profile.name,
    email:profile.email,
    phone:profile.phone,
    dob:profile.dob,
    createdAt:profile.createdAt,
    source: location.href
  };
  const syncRes = await syncSignupToSheet(syncPayload);
  // Modal band tab karna hai — lekin agar webhook missing hai to pehle note dikhao
  if(!syncRes.ok && backendWebhook()){
    // webhook hai lekin fail — phir bhi profile page par jao
    signupModal.hidden=true;
  } else if(!backendWebhook()){
    // Owner sync nahi, to note modal mein hai — thori der mein band karo
    setTimeout(()=>{ signupModal.hidden=true; }, 4500);
  } else {
    signupModal.hidden=true;
  }
  closeAiDrawer();
  // Ek Sign Up = sab open: classes par scroll karo, guide click par auto khulegi
  setTimeout(()=>{
    var rn=document.getElementById('regNote');
    if(rn) rn.textContent='شکریہ! پروفائل صرف اس ڈیوائس میں محفوظ ہوئی ہے۔ Sign Up submit par WhatsApp prefilled window khul gayi hai — message khud send karen to Basir ko tabhi milegi. Zoom link manual aur confirm nahi, automatic nahi. ایک سائن اپ = تمام 14 کلاسیں اور گائیڈز کھلیں۔';
    document.getElementById('classes').scrollIntoView({behavior:'smooth'});
  }, backendWebhook() ? 600 : 4600);
});


// ---- Privacy masking: email/number hamesha masked (Basir ki hidayat) ----
function _elTxt(el,txt){ if(el) el.textContent=txt; }
function maskEmailParts(em){
  em=(em||'').trim(); if(!em) return null;
  var at=em.indexOf('@');
  var local=at>0?em.slice(0,at):em, dom=at>0?em.slice(at):'';
  return {safe:local.slice(0,3)||'•••', hidden:'•••'+dom, full:em};
}
function maskPhoneParts(ph){
  ph=(ph||'').trim(); if(!ph) return null;
  var d=ph.replace(/\D/g,'');
  if(d.length>=8) return {safe:d.slice(0,4), hidden:'•••'+d.slice(-4), full:ph};
  return {safe:ph.slice(0,2)||'••', hidden:'•••', full:ph};
}
function setMasked(id, parts){
  var host=document.getElementById(id); if(!host) return;
  host.textContent='';
  if(!parts){ host.textContent='—'; return; }
  var s=document.createElement('span'); s.className='msk-safe'; s.setAttribute('dir','ltr'); s.textContent=parts.safe; host.appendChild(s);
  var h=document.createElement('span'); h.className='blurred'; h.setAttribute('dir','ltr'); h.setAttribute('aria-hidden','true'); h.textContent=parts.hidden; host.appendChild(h);
  host.dataset.full=parts.full; host.dataset.revealed='0';
}
function wireEye(btnId, hostId){
  var b=document.getElementById(btnId), host=document.getElementById(hostId);
  if(!b||!host) return;
  b.addEventListener('click',function(){
    if(!getProfile()) return; // sirf owner — apne device par hi poora dikhe
    if(host.dataset.revealed==='1'){
      var full=host.dataset.full||'';
      setMasked(hostId, hostId==='profEmail'?maskEmailParts(full):maskPhoneParts(full));
    } else {
      host.textContent=host.dataset.full||'';
      host.dataset.revealed='1';
    }
  });
}
wireEye('eyeEmail','profEmail');
wireEye('eyePhone','profPhone');
var _gsu=document.getElementById('guestSignup'); if(_gsu) _gsu.addEventListener('click',function(){ openJoinModal(); });
function renderProfile(){
  const pr=getProfile();
  const auth=document.getElementById('authArea');
  if(!pr){ document.getElementById('profName').textContent='مہمان'; _elTxt(document.getElementById('profEmail'),'سائن اپ کے بعد یہاں دکھے گا'); _elTxt(document.getElementById('profPhone'),'—'); _elTxt(document.getElementById('profBio'),'Video editing seekho — free guides aur live Zoom classes.'); var _gcta0=document.getElementById('guestCta'); if(_gcta0) _gcta0.hidden=false; try{ updateProfileStats(); }catch(e){} return; }
  var _gcta1=document.getElementById('guestCta'); if(_gcta1) _gcta1.hidden=true;
  if(auth) auth.innerHTML='<p class="cta-note">خوش آمدید، '+pr.name+' — نیچے آپ کی profile ہے۔</p>';
  document.getElementById('profName').textContent=pr.name;
  setMasked('profEmail', maskEmailParts(pr.email));
  setMasked('profPhone', maskPhoneParts(pr.phone));
  const img=document.getElementById('profImg');
  if(pr.img){ img.src=pr.img; img.style.display='block'; document.getElementById('avatarPh').style.display='none'; }
  else { if(img) img.style.display='none'; var _ph=document.getElementById('avatarPh'); if(_ph) _ph.style.display='block'; }
  try{ updateProfileStats(); }catch(e){}
}
renderProfile();

document.getElementById('shareBtn').addEventListener('click',()=>{
  var pubUrl=location.href.split('#')[0]+'#profile';
  if(navigator.share){ navigator.share({title:'Basir Tricks', text:document.getElementById('profName').textContent+' — @'+(document.getElementById('profUser').textContent.replace('@','')), url:pubUrl}).catch(()=>{}); }
  else { navigator.clipboard && navigator.clipboard.writeText(pubUrl); alert('Public profile link copy ho gaya!'); }
});
// ---- Sign Out: profile + activity clear, taake agla banda isi device par Sign Up kar sake ----
(function wireSignOut(){
  var b=document.getElementById('signOutBtn');
  if(b) b.hidden=!getProfile();
  if(!b) return;
  b.addEventListener('click', function(){
    if(!getProfile()) return;
    if(!confirm('Sign Out kar dein? Is device se aapki profile aur XP/Streak clear ho jayegi, phir naya Sign Up ho sakega.')) return;
    try{ localStorage.removeItem(KEY); }catch(e){}
    try{ localStorage.removeItem(ACTKEY); }catch(e){}
    var hh=document.getElementById('headerHi'); if(hh){ hh.textContent=''; hh.style.display='none'; }
    var ah=document.getElementById('appHi'), asub=document.getElementById('appHiSub');
    if(ah) ah.textContent='Hi, Guest';
    if(asub) asub.textContent='Sign Up karke apni profile banao';
    var pu=document.getElementById('profUser'); if(pu) pu.textContent='@guest';
    var pi=document.getElementById('profImg'); if(pi) pi.style.display='none';
    var aph=document.getElementById('avatarPh'); if(aph) aph.style.display='block';
    var au=document.getElementById('authArea'); if(au) au.innerHTML='';
    var hp=document.getElementById('headerProfImg'), hph=document.getElementById('headerProfPh');
    if(hp) hp.style.display='none';
    if(hph){ hph.style.display='block'; hph.textContent='🎬'; }
    var aimg=document.getElementById('appAvaImg'), aph2=document.getElementById('appAvaPh');
    if(aimg) aimg.style.display='none';
    if(aph2){ aph2.style.display='grid'; aph2.textContent='🎬'; }
    b.hidden=true;
    renderProfile();
    b.hidden=true;
    try{ profToast('Sign Out ho gaya — ab naya Sign Up kar sakte ho'); }catch(e){}
    var pf=document.getElementById('profile'); if(pf) pf.scrollIntoView({behavior:'smooth'});
  });
})();
// (Cover photo removed — sirf gol/circular profile picture hai, user ki instruction par.)
const _renderProfile=renderProfile;
renderProfile=function(){
  _renderProfile();
  const pr=getProfile();
  var _gcta=document.getElementById('guestCta');
  var _sob=document.getElementById('signOutBtn'); if(_sob) _sob.hidden=!pr;
  if(!pr){ if(_gcta) _gcta.hidden=false; return; }
  if(_gcta) _gcta.hidden=true;
  document.getElementById('profUser').textContent='@'+(pr.user||'guest');
  var _pbio=document.getElementById('profBio'); if(_pbio) _pbio.textContent=(pr.bio&&pr.bio.trim())?pr.bio.trim():'Video editing seekho — free guides aur live Zoom classes.';
  var hh=document.getElementById('headerHi'); if(hh){ var fn=(pr.name||'').trim().split(' ')[0]; hh.textContent=fn?('Hi, '+fn):''; hh.style.display=fn?'inline':'none'; }
  var ah=document.getElementById('appHi'), asub=document.getElementById('appHiSub'), aimg=document.getElementById('appAvaImg'), aph2=document.getElementById('appAvaPh');
  if(ah) ah.textContent='Hi, '+((pr.name||'').trim().split(' ')[0]||'Guest');
  if(asub) asub.textContent='Apni profile tayyar hai — neeche classes dekhein';
  if(aimg){ if(pr.img){ aimg.src=pr.img; aimg.style.display='block'; if(aph2) aph2.style.display='none'; } else { aimg.style.display='none'; if(aph2){ aph2.style.display='grid'; aph2.textContent=(pr.name||'🎬').trim().charAt(0).toUpperCase()||'🎬'; } } }
  var hp=document.getElementById('headerProfImg'), hph=document.getElementById('headerProfPh');
  if(hp){ if(pr.img){ hp.src=pr.img; hp.style.display='block'; if(hph) hph.style.display='none'; } else { hp.style.display='none'; if(hph){ hph.style.display='block'; hph.textContent=(pr.name||'🎬').trim().charAt(0).toUpperCase()||'🎬'; } } }
};
// fill edit fields on render
const _setProfile=setProfile;
setProfile=function(p){ _setProfile(p); };


// Wrapped render on load: fresh load par bhi username/bio/header/about har field sahi dikhe
renderProfile();

// Basir AI — Guide Assistant (local KB, honest "Guided answers")
const aiFab=document.getElementById('aiFab');
const aiDrawer=document.getElementById('aiDrawer');
// Basir AI: kabhi auto-open nahi hota. Page load par drawer hamesha band.
if(aiDrawer) aiDrawer.hidden=true;
function setAiDrawer(open){
  if(!aiDrawer) return;
  // Basir AI guest bhi khol sakta hai — koi login gate nahi.
  // PHONE FIX: agar Sign Up modal khula ho to use band karke drawer kholo,
  // kabhi aise return nahi karna ke tap bekaar jaaye.
  var sm=document.getElementById('signupModal');
  if(open && sm && !sm.hidden){ sm.hidden=true; try{ sm.style.display='none'; }catch(e){} }
  aiDrawer.hidden=!open;
  if(!open){ try{ aiVoiceCleanup(); }catch(e){} }
  else { try{ aiRefreshView(); }catch(e){} try{ var t=document.getElementById('aiText'); }catch(e){} }
  if(aiFab) aiFab.textContent=open?'✕ Close':'✦ Basir AI';
}
function toggleBasirAI(){ if(!aiDrawer) return; setAiDrawer(aiDrawer.hidden); }
try{ window.openBasirAI=function(){ setAiDrawer(true); }; window.toggleBasirAI=toggleBasirAI; }catch(e){}
function _bindAI(el){
  if(!el || el.__ai_bound) return; el.__ai_bound=true;
  el.style.pointerEvents='auto'; el.style.touchAction='manipulation'; el.style.webkitTapHighlightColor='transparent';
  el.addEventListener('click',function(ev){ try{ ev.preventDefault(); ev.stopPropagation(); }catch(e){} toggleBasirAI(); },true);
  el.addEventListener('touchend',function(){}, {passive:true});
}
if(aiFab) _bindAI(aiFab);
var aiNavBtn=document.getElementById('aiNavBtn');
if(aiNavBtn) _bindAI(aiNavBtn);
// PHONE FIX backup: DOMContentLoaded par dobara bind (agar script jaldi chala ho to)
if(document.readyState==='loading'){ document.addEventListener('DOMContentLoaded',function(){ var f=document.getElementById('aiFab'); if(f) _bindAI(f); var n=document.getElementById('aiNavBtn'); if(n) _bindAI(n); }); }
// App v2: Discover swipe carousel dots + arrows
(function(){
  var track=document.getElementById('discoverTrack'); if(!track) return;
  var dots=document.getElementById('discoverDots');
  var cards=track.children, n=cards.length;
  function step(){ return cards[0] ? (cards[0].offsetWidth+12) : 300; }
  function cur(){ var s=step(); return Math.max(0, Math.min(n-1, Math.round(track.scrollLeft/s))); }
  function mark(){ if(!dots) return; var c=cur(); for(var i=0;i<dots.children.length;i++){ dots.children[i].className = i===c ? 'on' : ''; } }
  if(dots){ for(var d=0;d<n;d++){ (function(i){ var el=document.createElement('i'); if(i===0) el.className='on'; el.addEventListener('click',function(){ track.scrollTo({left:i*step(),behavior:'smooth'}); }); dots.appendChild(el); })(d); } }
  var prev=document.getElementById('carPrev'), next=document.getElementById('carNext');
  if(prev) prev.addEventListener('click',function(){ track.scrollTo({left:Math.max(0,cur()-1)*step(),behavior:'smooth'}); });
  if(next) next.addEventListener('click',function(){ track.scrollTo({left:Math.min(n-1,cur()+1)*step(),behavior:'smooth'}); });
  track.addEventListener('scroll',function(){ mark(); },{passive:true});
  mark();
})();
document.querySelectorAll('.app-chips a').forEach(function(ch){ ch.addEventListener('click',function(){ document.querySelectorAll('.app-chips a').forEach(function(x){x.classList.remove('active');}); ch.classList.add('active'); }); });
document.getElementById('aiClose').addEventListener('click',()=>{ setAiDrawer(false); });

const KB=[
 {k:['capcut','cut nahi','lagta','smooth','speed'],t:'کیپ کٹ — کٹ/موشن ٹھیک کریں',a:'اسپلٹ کو بیٹ پر لگائیں، اسپیڈ کوز (آہستہ-تیز-آہستہ) اور کی فریمز استعمال کریں۔ کلاس 01 کا فل گائیڈ دیکھیں — پریکٹس ٹاسک گائیڈ میں ہے۔',href:'#classes'},
 {k:['zoom','link','kahan'],t:'زوم لنک کہاں ہے',a:'زوم لنک کبھی پبلک سائٹ پر نہیں ہوتا۔ سائن اپ صرف اس ڈیوائس میں محفوظ ہوتا ہے۔ Sign Up submit par WhatsApp prefilled window khulti hai — user khud send kare tabhi Basir ko milti hai. Zoom link delivery manual aur confirm nahi, khudkar nahi.',href:'#join'},
 {k:['register','sign up','account'],t:'رجسٹریشن کیسے کریں',a:'1) سائٹ پر سائن اپ میں نام/ای میل/فون/پاس ورڈ بھریں — پروفائل صرف اس ڈیوائس میں محفوظ ہوتی ہے۔ 2) سب 14 کلاسیں + گائیڈز کھلتی ہیں۔ 3) Sign Up submit par WhatsApp prefilled window khulti hai, user khud send kare; Zoom link delivery manual aur confirm nahi, khudkar nahi.',href:'#join'},
 {k:['ai video','video generate','veo','runway'],t:'اے آئی ویڈیو',a:'پہلے سٹرونگ سٹل امیج بنائیں، پھر امیج-ٹو-ویڈیو (وی او/رن وے)۔ ہر پرامپٹ میں سیم کریکٹر لفظ رکھیں۔ بصیر اے آئی ماڈلز سیکشن اور کلاس 11 دیکھیں۔',href:'#ai-models'},
 {k:['thumbnail','click nahi','ctr'],t:'تھمب نیل کلک بڑھائیں',a:'1 چہرہ + 1 focal + 1-3 الفاظ، bold outline، Title se match (duplicate نہیں). 2 ورژن A/B ٹیسٹ کریں۔ Class 07 Full Guide dekhein.',href:'#classes'},
 {k:['music','copyright','strike','free music'],t:'کاپی رائٹ فری میوزک',a:'یوٹیوب آڈیو لائبریری / پکسا بے / پیکسلز۔ سی سی بائے پر کریڈٹ لازمی۔ لائسنس ہر ٹریک پر پڑھنا لازمی ہے — ورنہ اسٹرائک کا خطرہ۔',href:'#guides'},
 {k:['hook','likhna','viral'],t:'ہک لکھیں',a:'5 بنائیں — سوال / شوکنگ فٹ / کہانی / "غلط نہ کریں" / curiosity gap. سب سے strong چنیں، پہلی line میں مکمل۔ Class 13 Full Guide.',href:'#classes'}
,
 {k:['kling','hailuo','pixverse','sora','ai video tools','video tools'],t:'اے آئی ویڈیو ٹولز — کون سا کب',a:'کلنگ اے آئی: لمبے سموتھ شاٹ، کردار برقرار۔ ہائیلو (منی میکس): حقیقی چہرے، مفت کریڈٹ۔ پکس ورس: ایفیکٹ/ٹرانزیشن۔ سورا: لمبی سنیمٹک (رسمی رسائی)۔ وی او: حقیقت پسند۔ ہمیشہ امیج-ٹو-ویڈیو پہلے سٹرونگ سٹل سے شروع کریں۔ بصیر اے آئی ماڈلز سیکشن میں آفیشل لنکس ہیں۔',href:'#ai-models'},
 {k:['flux','midjourney','dalle','dall-e','stable diffusion','ideogram','leonardo','ai image','image tools'],t:'اے آئی امیج ٹولز — کون سا کب',a:'فلکس: حقیقت پسند چہرے۔ مڈ جرنی: آرٹسٹک پوسٹر۔ ڈی اے ایل-ای (چیٹ جی پی ٹی): سادہ زبان۔ سٹیبل ڈفیوژن: اوپن سورس کنٹرول۔ آئیڈیوگرام: ٹیکسٹ پوسٹر بہترین۔ لیونارڈو: گیم/آرٹ۔ نینو بنانا/جیمنی: اپنی فوٹو ایڈٹ۔',href:'#ai-models'},
 {k:['chatgpt','claude','gemini','script helper','اسکرپٹ'],t:'چیٹ جی پی ٹی / کلاؤڈ / جیمنی',a:'چیٹ جی پی ٹی: روز کے کام، ہک، پرامپٹ۔ کلاؤڈ: لمبی اسکرپٹ اور وثیق لکھائی۔ جیمنی: ریسرچ + اے آئی امیج/ویڈیو آل ان ون۔ تینوں مفت ٹائر دیتے ہیں — رسمی سائٹ سے اپ گریڈ کریں۔',href:'#ai-models'},
 {k:['premiere','davinci','after effects','vn','inshot','kinemaster','blender','filmora','canva','photopea','lightroom'],t:'ایڈیٹنگ ٹولز — گائیڈ',a:'کیپ کٹ سے شروع (فون) → ڈا ونچی (مفت پرو کلر) → پریمیئر (ڈیسکٹاپ پرو) → افٹر ایفیکٹس (موشن)۔ وی این/ان شاٹ/کائین ماسٹر موبائل کے لیے۔ ٹولز سیکشن میں ہر ایک کا پورا گائیڈ کھولیں۔',href:'#tools'},
 {k:['premium','crack','pirated','pro chahiye'],t:'پریمیم ٹولز قانونی طور پر',a:'ایڈوب سی سی مفت ٹرائل رسمی سائٹ سے، ڈا ونچی مفت، کیپ کٹ پرو رسمی ایپ میں۔ کریکڈ کبھی نہ لیں — اسٹرائک، مال ویئر اور اکاؤنٹ بند ہونے کا خطرہ۔ ہمیشہ آفیشل سائٹ دیکھیں۔',href:'#tools'},
 {k:['prompt','copy','picture'],t:'اے آئی پکچر پرامپٹس',a:'پرامپٹس سیکشن میں 8 تیار پرامپٹس ہیں — کاپی دبائیں، بریکٹ والا حصہ بدلیں۔ فارمولا: سبجیکٹ + سین + لائٹ + کیمرہ + سٹائل + فارمیٹ۔',href:'#prompts'},
{k:['14 class','sari classes','sab classes','all classes'],t:'14 کلاسیں — فہرست',a:'کلاس 01 ویڈیو ایڈیٹنگ (CapCut) · 02 ولاگنگ · 03 موشن گرافکس (Alight Motion) · 04 گرافک ڈیزائن · 05 AI ٹولز · 06 ریسرچ · 07 تھمب نیل · 08 کلر گریڈنگ · 09 ساؤنڈ · 10 شارٹس/ریلز · 11 AI ویڈیو · 12 AI امیج · 13 اسکرپٹ رائٹنگ · 14 موبائل فوٹوگرافی — سب Zoom پر لائیو، تاریخ Basir announce کرتا ہے۔',href:'#classes'},
{k:['vlogging','vlog','travel vlog'],t:'ولاگوگنگ — شروعات',a:'1) سٹوری پہلے بنائیں: کہاں، کیوں، کیا نیا۔ 2) انٹرو 5 سیکنڈ میں ہک، پھر کیمرہ خود کی طرف پھر سین کی طرف۔ 3) ہر لوکیشن پر 3 شروعات، 3 کلوز، 1 احساس والے لمحہ۔ 4) شام کو بہترین شاٹس چنیں، ایک ویڈیو بنائیں۔ کلاس 02 مکمل گائیڈ دیکھیں۔',href:'#classes'},
{k:['alight','motion graphic','motion graphics','animation seekhna'],t:'موشن گرافکس (Alight Motion)',a:'1) ایک لفظ/لوگو سے شروع کریں، کی فریم لگائیں۔ 2) ایز ان/آؤٹ استعمال کریں، سیدھی رفتار بورنگ لگتی ہے۔ 3) ٹیکسٹ اینیمیشن: پاپ، سلائیڈ، ٹائپ رائٹر۔ 4) ہر پروجیکٹ ایک اینیمیشن پر مشق کریں۔ کلاس 03 فل گائیڈ۔',href:'#classes'},
{k:['graphic design','design seekhna','canva design','poster design'],t:'گرافک ڈیزائن',a:'1) فارمولا: ایک مین چیز + تین الفاظ + ایک رنگ تھییم۔ 2) Canva میں ٹیمپلیٹ سے شروع، پھر خود ٹنی کریں۔ 3) کونٹراسٹ اور اسپیسنگ سب سے اہم۔ 4) ہر پوسٹر 2 ورژن A/B ٹیسٹ کریں۔ کلاس 04 مکمل گائیڈ۔',href:'#classes'},
{k:['color','colour','grade','grading','rang'],t:'کلر گریڈنگ',a:'1) پہلے ایکسپوژر/وائٹ بیلنس ٹھیک کریں۔ 2) پھر کنٹراسٹ اور سیچوریشن ہلکا۔ 3) صرف ایک لُک منتخب کریں (گرم/ٹھنڈا/فلمی)۔ 4) ویڈیو بھر ایک جیسی گریڈ رکھیں۔ کلاس 08 فل گائیڈ۔',href:'#classes'},
{k:['sound','audio','awaz saaf','mic','record'],t:'ساؤنڈ — آواز صاف کریں',a:'1) شور بند کر کے ریکارڈ کریں، مائک منہ سے 15 سینٹی میٹر۔ 2) آواز کو والیوم نورملائز + ہلکی noise reduction دیں۔ 3) میوزک آواز سے نیچے (10-20%) رکھیں۔ 4) ہر کلپ کا پہلا اور آخری فریم میں کٹ صاف کریں۔ کلاس 09 فل گائیڈ۔',href:'#classes'},
{k:['reels','shorts','tiktok viral','reels growth'],t:'شارٹس/ریلز گروتھ',a:'1) پہلی 1 سیکنڈ میں ہک دکھائیں۔ 2) 15-30 سیکنڈ، ایک ہی آئیڈیا۔ 3) کیپشن میں عوام سے سوال پوچھیں۔ 4) روز ایک پوسٹ کریں، پرفورم کرنے والی کو دوبارہ ٹیسٹ کریں۔ کلاس 10 مکمل گائیڈ۔',href:'#classes'},
{k:['script','story likhna','scriptwriting','video ka text'],t:'اسکرپٹ رائٹنگ',a:'1) فارمولا: ہک (0-3 سیکنڈ) + وعدہ + 3 پوائنٹس + نتیجہ۔ 2) بولنے والی زبان میں لکھیں، پڑھنے والی نہیں۔ 3) ہر لائن چھوٹی اور تیز ہو۔ 4) ویڈیو سے پہلے خود اونچی آواز میں ٹیسٹ کریں۔ کلاس 13 فل گائیڈ۔',href:'#classes'},
{k:['photography','photo khinchna','camera posay','mobile photography'],t:'موبائل فوٹوگرافی',a:'1) روشنی: صبح/شام بہترین، سامنے سے روشنی رکھیں۔ 2) گرڈ آن کریں، سبجیکٹ کو ٹیکنیکل پوائنٹس پر رکھیں۔ 3) گراؤنڈ میں لائین صاف کریں۔ 4) ہر تصویر میں ایک فوکس رکھیں، بھیڑ نہیں۔ کلاس 14 مکمل گائیڈ۔',href:'#classes'},
{k:['research','resources','free tools','kahan se seekhun'],t:'ریسرچ — کہاں سے سیکھیں',a:'1) آفیشل یوٹیوب چینلز سے سیکھیں (اوپر Inspiration سیکشن)۔ 2) ہر ٹاپک پہلے ڈیمو دیکھیں، پھر خود کریں۔ 3) ایک نوٹ بک میں اہم ٹرکس لکھیں۔ 4) مفت میوزک/فوٹو: یوٹیوب آڈیو لائبریری، پکسا بے۔ کلاس 06 مکمل گائیڈ۔',href:'#classes'},
{k:['study','parhai','exam','padhai','school','homework'],t:'پڑھائی — کیسے کریں',a:'1) روز 25 منٹ پومودورو کریں، پھر 5 منٹ بریک۔ 2) سوال حل کرنے سے سیکھیں، صرف پڑھنے سے نہیں۔ 3) ہفتے کا پلان بنائیں: مشکل مضمون اول۔ 4) ہر رات 10 منٹ دہرائی کریں۔ کسی مضمون کا خاص سوال ہو تو پورا لکھ کر پوچھیں — میں اسٹپ بہ اسٹپ سمجھاتا ہوں۔',href:'#guides'},
{k:['astronomy','space','planet','moon','chand','tara','universe'],t:'فلکیات — نجوم',a:'رات کے آسمان میں چاند کی شکل سے دن کے حساب کا اندازہ لگا سکتے ہیں۔ سیارے شام/صبح کے آسمان میں سب سے روشن تاروں میں نمایاں ہوتے ہیں۔ ستاروں کی ٹولی (آسٹرزم) پہچانیں تو سمت تلاش آسان ہوتی ہے۔ ستارے ٹمٹماتے ہیں کیونکہ ان کی روشنی فضا سے لپیٹتی ہے، سیارے کم ٹمٹماتے ہیں۔ شوق کی رہنمائی چاہیے تو اپنا شہر بھی بتائیں۔',href:'#guides'},
{k:['english','grammar','english seekhna','vocabulary'],t:'انگریزی — سیکھیں',a:'1) روز 10 نئے الفاظ وکیبلری سے، جملے میں استعمال کریں۔ 2) کوئی آڈیو یا ویڈیو انگریزی میں سب ٹائٹل کے ساتھ دیکھیں۔ 3) قواعد سے پہلے بولنے کی مشق کریں۔ 4) کسی جملے کا مطلب پوچھنی ہو تو وہ لکھ کر پوچھیں — میں واضح سمجھاتا ہوں۔',href:'#guides'},
{k:['math','hisaab','algebra','geometry'],t:'ریاضی — سمجھیں',a:'1) ہر قسم کا پہلا سوال خود حل کریں، پھر جواب دیکھیں۔ 2) فارمولے کیسے بنتے ہیں سمجھیں، صرف یاد نہ کریں۔ 3) روز 5 سوال کی مشق کریں۔ 4) وہ قدم جہاں اٹکے ہوں وہ پورا لکھ کر پوچھیں — میں اسٹپ بہ اسٹپ حل کر دیتا ہوں۔',href:'#guides'},
{k:['prompt likhna','ai prompt','prompt kaisay','prompt kese'],t:'AI پرامپٹ لکھنا',a:'فارمولا: سبجیکٹ + سین + روشنی + کیمرہ + سٹائل + فارمیٹ۔ مثال: (young man, city street night, neon light, close-up, cinematic, 9:16)۔ پرامپٹس سیکشن میں 390 تیار پرامپٹس ہیں — کاپی کر کے بریکٹ والا حصہ بدل دیں۔',href:'#prompts'},
{k:['youtube','channel grow','views badhana','subscribers'],t:'یوٹیوب گروتھ',a:'1) ایک نچ (editing tips) پر مستقل رہیں۔ 2) ٹکٹل+تھمب نیل مل کر کام کریں۔ 3) ہر ویڈیو کی پہلی 30 سیکنڈ میں طاقت اسٹارٹ کریں۔ 4) کمنٹس پر جواب دیں، پھر اگلی ویڈیو اسی کو بہتر کریں۔',href:'#live-classes'},
{k:['whatsapp','number','contact','basir se baat'],t:'رابطہ — WhatsApp',a:'Basir Tricks کی ٹیم سے واٹس ایپ پر بات ہو سکتی ہے — زوم لنک اور لائیو کلاس کی معلومات وہیں ملتی ہیں۔ Sign Up کے بعد آپ کا نمبر بھی خود نوٹ ہو جائے گا۔',href:'#join'},
{k:['motivat','motivation','hosla','himmat'],t:'حوصلہ — motivation',a:'بنیادی اصول: چھوٹا قدم، روز۔ 30 دن ایک چیز پر لگاتار مشق کریں — کیپ کٹ کی ایک ٹرک روز سیکھیں، ایک ریلز روز بنائیں۔ موٹیویٹ کرنے میں ناکام ہوتے ہیں: خود کو دوسروں سے comparison، بے ٹارگٹ مشقت، بریکس توڑنا۔ ہفتے میں ایک دن خود کو شاباش دیں اور پچھلی ویڈیو دیکھ کر اپنی بہتری لکھیں۔',href:'#guides'},
 {k:['copilot','llama','grok','deepseek','ai chatbot','chat model'],t:'چیٹ ماڈلز — Copilot / Llama / Grok / DeepSeek',a:'Copilot: Edge/Windows میں بنا، ویب ریسرچ۔ Llama: اوپن سورس، مفت۔ Grok: X کا تازہ AI۔ DeepSeek: کوڈ/ریاضی بہترین۔ سب کا مفت ٹائر ہے — رسمی سائٹ سے آزمائیں، پوچھنا ہو تو ماڈل کا نام لکھ کر پوچھیں۔',href:'#ai-models'},
 {k:['perplexity','notebooklm','research ai','source wala jawab'],t:'ریسرچ AI — Perplexity / NotebookLM',a:'Perplexity: جواب کے ساتھ ویب سورس لنکس۔ NotebookLM: اپنی PDF/نوٹس اپ لوڈ کر کے سوال پوچھیں، آڈیو خلاصہ بھی بنتا ہے۔ دونوں مفت ٹائر دیتے ہیں — رسمی سائٹ سے شروع کریں۔',href:'#ai-models'},
 {k:['suno','elevenlabs','gana banana','voiceover','dubbing','music ai','awaz banana'],t:'میوزک/آواز AI — Suno / ElevenLabs',a:'Suno: متن سے پورا گانا (بول+دھن)۔ ElevenLabs: متن سے حقیقی آواز، ڈبنگ اور وائس اوور۔ دونوں مفت ٹائر دیتے ہیں — ویڈیو کے لیے مفت میوزک کا لائسنس ہر سائٹ پر پڑھ لیں۔',href:'#ai-models'}
];
function aiAnswer(q){
  const s=(q||'').toLowerCase();
  const hit=KB.find(e=>e.k.some(k=>s.includes(k)));
  if(hit) return hit;
  return {t:'سمجھ گیا — میں باقی موضوعات پر بھی مدد دے سکتا ہوں', a:'پڑھائی، نجوم، انگریزی، ریاضی، یا روز کا کوئی سوال — پورا لکھ کر پوچھیں، میں اسٹپ بہ اسٹپ سمجھاتا ہوں۔ Basir Tricks کے ٹاپکس کے لیے 14 کلاسیں اور گائیڈز دیکھیں (ایک سائن اپ پر سب کھلی ہیں)۔ زوم کا سوال ہو تو واٹس ایپ لیں: +92 370 3202242', href:'#classes'};
}
function addBubble(who, text, href){
  // Tabs: pehla message aate hi start se chat view mein jao + purani chat save
  try{
    if(!aiLoading){
      if(aiDrawer && !aiDrawer.classList.contains('has-chat')){ aiDrawer.classList.add('has-chat'); }
      var _bd=document.getElementById('aiBody'); if(_bd) _bd.hidden=false;
      aiPersistMsg(who, text, href);
    }
  }catch(e){}
  const body=document.getElementById('aiBody');
  const d=document.createElement('div'); d.className='bubble '+who;
  if(who==='tab' && String(text).indexOf('```')>-1){ aiRenderRich(d, text); } else { d.textContent=text; }
  body.appendChild(d);
  if(href){ const l=document.createElement('a'); l.href=href; l.textContent='→ گائیڈ کھولیں'; l.style.color='#A7F3D0'; l.style.fontWeight='700'; body.appendChild(l); }
  if(who==='tab'){
    var rb=document.createElement('button'); rb.type='button'; rb.className='ai-replay'; rb.textContent='🔊 سنیں'; rb.setAttribute('aria-label','آواز میں سنیں'); rb.title='آواز میں سنیں';
    rb.addEventListener('click',function(){ aiSpeakText(text); });
    body.appendChild(rb);
    if(aiSpeakOn && !aiLoading) aiSpeakText(text);
  }
  body.scrollTop=body.scrollHeight;
}
function aiClean(n){ return String(n||'').replace(/\n{4,}/g,'\n\n\n').trim().slice(0,5000); }
// Basir AI 5 modes: editing, ai, website, research, full
var aiMode='full';
try{ var _am=localStorage.getItem('basirAIMode'); if(_am && ['editing','ai','website','research','full'].indexOf(_am)>-1) aiMode=_am; }catch(e){}
function aiSetMode(m){
  if(['editing','ai','website','research','full'].indexOf(m)<0) m='full';
  aiMode=m;
  try{ localStorage.setItem('basirAIMode', m); }catch(e){}
  document.querySelectorAll('#aiModes button').forEach(function(b){ b.classList.toggle('active', b.getAttribute('data-mode')===m); });
  var sub=document.querySelector('.ai-start-sub');
  if(sub){
    var hints={editing:'Editing mode: CapCut, thumbnail, script — asaan detail guide.',ai:'AI mode: ChatGPT, Claude, Veo, Runway — prompts aur guide.',website:'Website/Coding mode: HTML/CSS/JS code copy-paste guide.',research:'Research/Create mode: picture prompt, video idea, net links, song dhoondhna.',full:'Full Claude mode: sab kuch — editing, AI, website, research, song links.'};
    sub.textContent=hints[m]||hints.full;
  }
}
document.querySelectorAll('#aiModes button').forEach(function(b){ b.addEventListener('click', function(){ aiSetMode(b.getAttribute('data-mode')); }); });
aiSetMode(aiMode);
// Claude-style bubble render: code blocks with copy
function aiRenderRich(body, text){
  var parts=String(text||'').split(/```/);
  parts.forEach(function(part, idx){
    if(idx%2===1){
      var code=part.replace(/^[a-zA-Z0-9_-]+\n/, '').trim();
      var pre=document.createElement('pre'); pre.className='ai-code'; pre.setAttribute('dir','ltr');
      var cod=document.createElement('code'); cod.textContent=code; pre.appendChild(cod);
      var cp=document.createElement('button'); cp.type='button'; cp.className='ai-copy'; cp.textContent='Copy'; cp.setAttribute('aria-label','Code copy karein');
      cp.addEventListener('click', function(){ try{ navigator.clipboard.writeText(code); cp.textContent='Copied ✓'; setTimeout(function(){ cp.textContent='Copy'; },1500); }catch(e){} });
      var wrap=document.createElement('div'); wrap.className='ai-code-wrap'; wrap.appendChild(pre); wrap.appendChild(cp);
      body.appendChild(wrap);
    } else if(part.trim()){
      var txt=document.createElement('div'); txt.className='ai-rich'; txt.textContent=part.trim(); body.appendChild(txt);
    }
  });
}
async function aiFetchReal(q){
  // 1) Apna Gemini server (key server par secure) — config mein URL lagne par
  var srv = (window.BASIR_BACKEND && window.BASIR_BACKEND.AI_SERVER_URL) || '';
  if(srv){
    try{
      var ctl=new AbortController(); var to=setTimeout(function(){ctl.abort();},20000);
      var r=await fetch(srv.replace(/\/$/,'')+'/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({q:q, mode:aiMode}),signal:ctl.signal});
      clearTimeout(to);
      if(r.ok){ var j=await r.json(); if(j && j.reply && String(j.reply).trim().length>5) return {text:aiClean(j.reply), source:j.source||'server'}; }
    }catch(e){}
  }
  // 2) Free realistic endpoint (koi key nahi) — Urdu script system instruction prompt mein
  try{
    var ctl2=new AbortController(); var to2=setTimeout(function(){ctl2.abort();},20000);
    var prompt='Basir AI — Claude-style jawab do (Basir AI, Gemini backend, asli Claude nahi). Mode: '+aiMode+' (editing/ai/website/research/full). HAR sawal ka jawab do — structure with headings, bullets, steps; code/prompts code blocks mein. Site topics par Basir Tricks ki 14 classes, 23 apps, AI models aur 390 prompts use karo. Sign Up: device-local, WhatsApp submit par khulta hai user khud send kare, Zoom manual unconfirmed. Pakistani Urdu script (Nastaliq, RTL) mein, code English rahega. Sawal: '+q;
    var r2=await fetch('https://text.pollinations.ai/'+encodeURIComponent(prompt)+'?model=openai',{signal:ctl2.signal});
    clearTimeout(to2);
    if(r2.ok){ var t2=await r2.text(); t2=aiClean(t2); if(t2.length>10 && !/free limit|unlimited replies/i.test(t2)) return {text:t2, source:'free-real'}; }
  }catch(e){}
  return null;
}
async function aiRespond(q){
  aiTyping(true);
  try{
    var real=await aiFetchReal(q);
    aiTyping(false);
    if(real){ addBubble('tab', real.text); return; }
  }catch(e){ aiTyping(false); }
  // 3) Fallback: maujooda local guided answers (kabhi khaali nahi)
  var r=aiAnswer(q); addBubble('tab', r.t+': '+r.a, r.href);
}
document.querySelectorAll('#aiTopics button').forEach(b=>b.addEventListener('click',()=>{
  addBubble('me', b.dataset.q);
  aiRespond(b.dataset.q);
}));

// ===== Basir AI Tabs — purani chats localStorage mein (per device, koi server nahi) =====
var AI_CHATS_KEY='basirAIChats';
var aiChats=[];
var aiCurrentId=null;
var aiLoading=false; // load ke waqt persist off
function aiLoadChats(){ try{ aiChats=JSON.parse(localStorage.getItem(AI_CHATS_KEY)||'[]')||[]; }catch(e){ aiChats=[]; } if(!Array.isArray(aiChats)) aiChats=[]; }
function aiSaveChats(){ try{ localStorage.setItem(AI_CHATS_KEY, JSON.stringify(aiChats)); }catch(e){} }
function aiUid(){ return 'c'+Date.now().toString(36)+Math.random().toString(36).slice(2,7); }
function aiCurrentChat(){ return aiChats.find(function(c){ return c.id===aiCurrentId; })||null; }
function aiEnsureChat(){
  var c=aiCurrentChat();
  if(!c){
    c={id:aiUid(), title:'نیا چیٹ', createdAt:Date.now(), updatedAt:Date.now(), msgs:[]};
    aiChats.unshift(c); aiCurrentId=c.id; aiSaveChats();
  }
  return c;
}
function aiPersistMsg(who, text, href){
  if(aiLoading) return;
  var c=aiEnsureChat();
  c.msgs.push({who:who, text:text, href:href||'', t:Date.now()});
  if(c.msgs.length===1 && who==='me'){ c.title=String(text).slice(0,60)||c.title; }
  c.updatedAt=Date.now();
  aiSaveChats(); aiRenderTabs();
}
function aiRefreshView(){
  var body=document.getElementById('aiBody');
  var c=aiCurrentChat();
  var hasMsgs = c && c.msgs && c.msgs.length>0;
  if(aiDrawer) aiDrawer.classList.toggle('has-chat', !!hasMsgs);
  if(body) body.hidden = !hasMsgs;
  aiRenderTabs();
}
function aiNewChat(){
  // naya tab + waps start screen (Claude jaisa). Purani chat save rehti hai (agar thi).
  aiCurrentId=null;
  var body=document.getElementById('aiBody');
  if(body){ body.innerHTML='<div class="bubble tab" dir="rtl">السلام! مسئلہ کا ٹاپک چنیں یا لکھیں — میں گائیڈ کروں گا۔ تصویر، ویڈیو، فائل یا لنک بھیج سکتے ہیں۔</div>'; body.hidden=true; }
  if(aiDrawer) aiDrawer.classList.remove('has-chat');
  aiCloseTabs();
  aiRenderTabs();
  var t=document.getElementById('aiText'); if(t){ t.value=''; t.focus(); }
}
function aiOpenChat(id){
  var c=aiChats.find(function(x){ return x.id===id; });
  if(!c) return;
  aiCurrentId=id;
  var body=document.getElementById('aiBody');
  aiLoading=true;
  if(body){
    body.innerHTML='';
    c.msgs.forEach(function(m){
      // addBubble loading mode mein persist nahi karta (aiLoading check)
      addBubble(m.who, m.text, m.href||undefined);
    });
    if(!c.msgs.length){
      body.innerHTML='<div class="bubble tab" dir="rtl">السلام! مسئلہ کا ٹاپک چنیں یا لکھیں — میں گائیڈ کروں گا۔ تصویر، ویڈیو، فائل یا لنک بھیج سکتے ہیں۔</div>';
    }
    body.scrollTop=body.scrollHeight;
  }
  aiLoading=false;
  aiRefreshView();
  aiCloseTabs();
}
function aiRenderTabs(filter){
  var list=document.getElementById('aiTabsList');
  if(!list) return;
  var f=(filter||'').trim().toLowerCase();
  var chats=aiChats.slice().sort(function(a,b){ return (b.updatedAt||0)-(a.updatedAt||0); });
  if(f){ chats=chats.filter(function(c){ return (c.title||'').toLowerCase().indexOf(f)>-1 || c.msgs.some(function(m){ return (m.text||'').toLowerCase().indexOf(f)>-1; }); }); }
  list.innerHTML='';
  if(!chats.length){
    var em=document.createElement('div'); em.className='ai-tabs-empty'; em.setAttribute('dir','rtl');
    em.textContent = f ? 'کوئی چیٹ نہیں ملا۔' : 'ابھی کوئی پرانی چیٹ نہیں — پہلا سوال پوچھیں، یہاں حفظ ہو جائے گا۔';
    list.appendChild(em); return;
  }
  chats.forEach(function(c){
    var item=document.createElement('div');
    item.className='ai-tab-item'+(c.id===aiCurrentId?' on':'');
    item.setAttribute('dir','rtl');
    var ttl=document.createElement('div'); ttl.className='ai-tab-title'; ttl.textContent=c.title||'نیا چیٹ';
    var meta=document.createElement('div'); meta.className='ai-tab-meta';
    var d=new Date(c.updatedAt||c.createdAt||Date.now());
    meta.textContent=c.msgs.length+' پیغامات · '+d.toLocaleDateString()+' '+d.toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'});
    var acts=document.createElement('div'); acts.className='ai-tab-actions';
    var openB=document.createElement('button'); openB.type='button'; openB.textContent='کھولیں';
    openB.addEventListener('click', function(){ aiOpenChat(c.id); });
    var renB=document.createElement('button'); renB.type='button'; renB.textContent='✏';
    renB.title='نام بدلیں';
    renB.addEventListener('click', function(){
      var n=prompt('چیٹ کا نیا نام:');
      if(n && n.trim()){ c.title=n.trim().slice(0,60); aiSaveChats(); aiRenderTabs(document.getElementById('aiTabsSearch')?document.getElementById('aiTabsSearch').value:''); }
    });
    var delB=document.createElement('button'); delB.type='button'; delB.textContent='🗑';
    delB.title='حذف کریں';
    delB.addEventListener('click', function(){
      if(!confirm('یہ چیٹ حذف کر دیں؟')) return;
      aiChats=aiChats.filter(function(x){ return x.id!==c.id; });
      if(aiCurrentId===c.id){ aiNewChat(); }
      aiSaveChats(); aiRenderTabs();
    });
    acts.appendChild(openB); acts.appendChild(renB); acts.appendChild(delB);
    item.appendChild(ttl); item.appendChild(meta); item.appendChild(acts);
    list.appendChild(item);
  });
}
function aiOpenTabs(){
  aiLoadChats(); aiRenderTabs();
  var w=document.getElementById('aiTabsWrap'); if(w) w.hidden=false;
}
function aiCloseTabs(){ var w=document.getElementById('aiTabsWrap'); if(w) w.hidden=true; }
(function(){
  aiLoadChats();
  var mb=document.getElementById('aiMenuBtn'); if(mb) mb.addEventListener('click', aiOpenTabs);
  var sb=document.getElementById('aiSearchBtn'); if(sb) sb.addEventListener('click', function(){ aiOpenTabs(); var s=document.getElementById('aiTabsSearch'); if(s) s.focus(); });
  var nb=document.getElementById('aiNewChatBtn'); if(nb) nb.addEventListener('click', aiNewChat);
  var tc=document.getElementById('aiTabsClose'); if(tc) tc.addEventListener('click', aiCloseTabs);
  var tb=document.getElementById('aiTabsBack'); if(tb) tb.addEventListener('click', aiCloseTabs);
  var tn=document.getElementById('aiTabsNew'); if(tn) tn.addEventListener('click', aiNewChat);
  var ts=document.getElementById('aiTabsSearch'); if(ts) ts.addEventListener('input', function(){ aiRenderTabs(ts.value); });
})();

// Basir AI — Wabi-style chat UI: attach (picture/video/audio/file) + link paste.
// Honest limit: attachments are only confirmed by name/type here. Real AI
// analysis of pictures/videos needs a secure server key (not in frontend).
var aiPending=[]; // {name, kind, size, url}
var aiLink='';
function aiSize(n){ if(n<1024) return n+' B'; if(n<1048576) return Math.round(n/1024)+' KB'; return (n/1048576).toFixed(1)+' MB'; }
function aiKind(f){ if(f.type.indexOf('image/')===0) return 'image'; if(f.type.indexOf('video/')===0) return 'video'; if(f.type.indexOf('audio/')===0) return 'audio'; return 'file'; }
function aiRenderPreview(){
  var box=document.getElementById('aiPreview'); if(!box) return;
  box.innerHTML=''; box.hidden = !(aiPending.length || aiLink);
  aiPending.forEach(function(a,i){
    var chip=document.createElement('span'); chip.className='ai-chip';
    if(a.kind==='image'){ var im=document.createElement('img'); im.src=a.url; im.alt=''; chip.appendChild(im); }
    else if(a.kind==='video'){ var v=document.createElement('video'); v.src=a.url; v.muted=true; chip.appendChild(v); }
    else { var ic=document.createElement('span'); ic.className='ai-ic'; ic.textContent=a.kind==='audio'?'🎵':'📄'; chip.appendChild(ic); }
    var tx=document.createElement('span'); tx.textContent=a.name+' · '+aiSize(a.size); chip.appendChild(tx);
    var rm=document.createElement('button'); rm.type='button'; rm.textContent='✕'; rm.setAttribute('aria-label','Remove attachment');
    rm.addEventListener('click',function(){ try{URL.revokeObjectURL(a.url);}catch(e){} aiPending.splice(i,1); aiRenderPreview(); });
    chip.appendChild(rm); box.appendChild(chip);
  });
  if(aiLink){
    var host='link'; try{ host=new URL(aiLink).hostname; }catch(e){}
    var lc=document.createElement('span'); lc.className='ai-chip ai-link-chip';
    var li=document.createElement('span'); li.textContent='🔗 '+host; lc.appendChild(li);
    var lr=document.createElement('button'); lr.type='button'; lr.textContent='✕'; lr.setAttribute('aria-label','Remove link');
    lr.addEventListener('click',function(){ aiLink=''; var t=document.getElementById('aiText'); if(t) t.value=t.value.replace(/https?:\/\/\S+/,'').trim(); aiRenderPreview(); });
    lc.appendChild(lr); box.appendChild(lc);
  }
}
function aiScanLink(){
  var t=document.getElementById('aiText'); if(!t) return;
  var m=t.value.match(/https?:\/\/[^\s]+/);
  var nl=m?m[0]:'';
  if(nl!==aiLink){ aiLink=nl; aiRenderPreview(); }
}
var aiAttachBtn=document.getElementById('aiAttachBtn'), aiFile=document.getElementById('aiFile');
if(aiAttachBtn && aiFile){
  aiAttachBtn.addEventListener('click',function(){ aiFile.click(); });
  aiFile.addEventListener('change',function(){
    Array.prototype.forEach.call(aiFile.files,function(f){
      aiPending.push({name:f.name, kind:aiKind(f), size:f.size, url:URL.createObjectURL(f)});
    });
    aiFile.value=''; aiRenderPreview();
  });
}
var aiTextEl=document.getElementById('aiText');
if(aiTextEl){ aiTextEl.addEventListener('input', function(){ aiScanLink(); aiTextEl.style.height='auto'; aiTextEl.style.height=Math.min(120, aiTextEl.scrollHeight)+'px'; }); }
function aiTyping(show){ var t=document.getElementById('aiTyping'); if(t) t.hidden=!show; var b=document.getElementById('aiBody'); if(b) b.scrollTop=b.scrollHeight; }
document.getElementById('aiForm').addEventListener('submit',e=>{
  e.preventDefault();
  const q=document.getElementById('aiText').value.trim();
  if(!q && !aiPending.length && !aiLink) return;
  var files=aiPending.slice(); var link=aiLink;
  aiPending.forEach(function(a){ try{URL.revokeObjectURL(a.url);}catch(err){} });
  aiPending=[]; aiLink=''; aiRenderPreview();
  var label=q||'(attachment)';
  if(files.length){
    var mb=document.createElement('div'); mb.className='bubble me';
    files.forEach(function(a){
      if(a.kind==='image'){ var im2=document.createElement('img'); im2.src=a.url; im2.alt=a.name; mb.appendChild(im2); }
      else if(a.kind==='video'){ var vv=document.createElement('video'); vv.src=a.url; vv.controls=true; mb.appendChild(vv); }
      else { var ff=document.createElement('span'); ff.textContent='📎 '+a.name; mb.appendChild(ff); }
    });
    document.getElementById('aiBody').appendChild(mb);
    document.getElementById('aiBody').scrollTop=document.getElementById('aiBody').scrollHeight;
  }
  addBubble('me', label);
  if(files.length || link){
    var names=files.map(function(a){ return a.name+' ('+a.kind+', '+aiSize(a.size)+')'; }).join(', ');
    var extra=(names?('فائل مل گئی: '+names+'. '):'')+(link?('لنک مل گیا: '+link+' . '):'');
    addBubble('tab', extra+'یہ ابھی صرف کنفرم ہے — اصل اے آئی تجزیہ (تصویر/ویڈیو/لنک پڑھنا) کے لیے سیکیور سرور کی چاہیے، جو ابھی فرنٹ اینڈ میں نہیں ہے۔ ٹیکسٹ والا سوال ہو تو لکھیں، میں گائیڈ کروں گا۔');
  }
  if(q){ aiRespond(q); }
  document.getElementById('aiText').value='';
});


// Basir AI — Voice (browser Web Speech APIs only, koi server/API key nahi).
// Mic: bolna -> transcript + voice-note (MediaRecorder audio, bubble mein play).
// Speaker: Basir AI ke local guided answers SpeechSynthesis se bol kar sunata hai.
// Honest limit: ye browser ki built-in voice hai — asal AI analysis ka dawa nahi;
// sirf local guided answers voice mein bolenge. Support na ho to button disabled + hint.
var aiSpeakOn=true;
var aiRecLang='en-PK'; // 'EN' -> en-PK (fallback en-US), 'UR' -> ur-PK
var aiSR=window.SpeechRecognition||window.webkitSpeechRecognition;
var aiTtsOK=('speechSynthesis' in window);
var aiMicOK=!!(aiSR||(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia));
var aiMicBtn=document.getElementById('aiMicBtn'), aiSpeakBtn=document.getElementById('aiSpeakBtn'),
    aiSpeakHead=document.getElementById('aiSpeakHead'), aiVoiceBar=document.getElementById('aiVoiceBar'),
    aiVoiceHint=document.getElementById('aiVoiceHint'), aiRecTime=document.getElementById('aiRecTime'),
    aiLangBtn=document.getElementById('aiLangBtn'), aiRecCancel=document.getElementById('aiRecCancel'),
    aiRecSend=document.getElementById('aiRecSend');
function aiPickVoice(){
  if(!aiTtsOK) return null;
  var vs=[]; try{ vs=window.speechSynthesis.getVoices()||[]; }catch(e){}
  if(!vs.length) return null;
  var female=/female|zira|samantha|victoria|karen|moira|fiona|veena|susan|catherine|serena|aria|jenny|allison|ava|emma|olivia|sophia|google us english|microsoft aria|microsoft jenny/i;
  function f(list){ return list.filter(function(v){ return female.test(v.name||''); }); }
  var ur=vs.filter(function(v){ return /^ur/i.test(v.lang||''); });
  if(ur.length){ var fu=f(ur); return fu[0]||ur[0]; }
  var ff=f(vs); if(ff.length) return ff[0];
  var en=vs.filter(function(v){ return /^en/i.test(v.lang||''); });
  return en[0]||vs[0];
}
function aiSpeakText(text){
  if(!aiTtsOK||!text) return;
  try{
    window.speechSynthesis.cancel();
    var clean=String(text).replace(/\s+/g,' ').trim().slice(0,600);
    if(!clean) return;
    var u=new SpeechSynthesisUtterance(clean);
    var v=aiPickVoice();
    if(v){ u.voice=v; u.lang=v.lang||'en-PK'; }
    else u.lang=/[\u0600-\u06FF]/.test(clean)?'ur-PK':'en-PK';
    u.rate=0.92; u.pitch=1.12; u.volume=1; // soft female, Wabi-call jaisi narm awaaz
    window.speechSynthesis.speak(u);
  }catch(e){}
}
function aiSpeakUI(){
  [aiSpeakBtn,aiSpeakHead].forEach(function(btn){
    if(!btn) return;
    btn.textContent=aiSpeakOn?'🔊':'🔇';
    btn.classList.toggle('on',aiSpeakOn);
    btn.setAttribute('aria-pressed',aiSpeakOn?'true':'false');
    btn.title=aiSpeakOn?'آواز جواب آن — میوٹ کے لیے ٹیپ':'آواز جواب آف — بولنے کے لیے ٹیپ';
  });
}
function aiToggleSpeak(){
  aiSpeakOn=!aiSpeakOn;
  if(!aiSpeakOn&&aiTtsOK){ try{ window.speechSynthesis.cancel(); }catch(e){} }
  aiSpeakUI();
}
if(aiSpeakBtn) aiSpeakBtn.addEventListener('click',aiToggleSpeak);
if(aiSpeakHead) aiSpeakHead.addEventListener('click',aiToggleSpeak);
if(!aiTtsOK){ [aiSpeakBtn,aiSpeakHead].forEach(function(b){ if(b){ b.disabled=true; b.title='اس براؤزر میں آواز سپورٹ نہیں'; b.textContent='🔇'; b.classList.remove('on'); } }); }
if(!aiMicOK){
  if(aiMicBtn){ aiMicBtn.disabled=true; aiMicBtn.title='اس براؤزر میں آواز سپورٹ نہیں'; }
  if(aiVoiceHint) aiVoiceHint.hidden=false;
}
aiSpeakUI();
var aiRec={active:false,rec:null,chunks:[],stream:null,sr:null,transcript:'',timer:null,secs:0,cancelled:false};
function aiFmt(s){ return Math.floor(s/60)+':'+String(s%60).padStart(2,'0'); }
function aiRecUI(on){
  if(aiVoiceBar) aiVoiceBar.hidden=!on;
  if(aiMicBtn){ aiMicBtn.classList.toggle('rec',on); aiMicBtn.textContent=on?'⏹':'🎙'; aiMicBtn.setAttribute('aria-pressed',on?'true':'false'); }
}
async function aiStartRec(){
  if(aiRec.active) return;
  aiRec={active:true,rec:null,chunks:[],stream:null,sr:null,transcript:'',timer:null,secs:0,cancelled:false};
  aiRecUI(true);
  if(aiLangBtn) aiLangBtn.textContent=(aiRecLang==='ur-PK')?'UR':'EN';
  if(aiRecTime) aiRecTime.textContent='0:00';
  if(window.MediaRecorder&&navigator.mediaDevices&&navigator.mediaDevices.getUserMedia){
    try{
      aiRec.stream=await navigator.mediaDevices.getUserMedia({audio:true});
      var mime='';
      ['audio/webm;codecs=opus','audio/webm','audio/mp4','audio/ogg'].forEach(function(m){ if(!mime&&window.MediaRecorder.isTypeSupported(m)) mime=m; });
      aiRec.rec=new MediaRecorder(aiRec.stream,mime?{mimeType:mime}:undefined);
      aiRec.rec.ondataavailable=function(e){ if(e.data&&e.data.size) aiRec.chunks.push(e.data); };
      aiRec.rec.start();
    }catch(e){
      aiRec.stream=null; aiRec.rec=null;
      if(!aiSR){ aiRec.active=false; aiRecUI(false); addBubble('tab','مائیک رسائی نہیں ملی — براؤزر سیٹنگز میں مائیک اجازت دیں، پھر دوبارہ آزمائیں۔'); return; }
    }
  }
  if(aiSR){
    try{
      var r=new aiSR();
      r.lang=aiRecLang; r.interimResults=true; r.continuous=true; r.maxAlternatives=1;
      r.onresult=function(ev){
        var fin='',inter='';
        for(var i=0;i<ev.results.length;i++){ var t=ev.results[i][0].transcript; if(ev.results[i].isFinal) fin+=t; else inter+=t; }
        aiRec.transcript=(fin||inter).trim();
      };
      r.onend=function(){ if(aiRec.active&&aiRec.sr===r){ try{ r.start(); }catch(e){} } };
      aiRec.sr=r; r.start();
    }catch(e){ aiRec.sr=null; }
  }
  if(!aiRec.rec&&!aiRec.sr){ aiRec.active=false; aiRecUI(false); addBubble('tab','آواز اس وقت شروع نہیں ہو پائی — دوبارہ آزمائیں۔'); return; }
  aiRec.timer=setInterval(function(){ aiRec.secs++; if(aiRecTime) aiRecTime.textContent=aiFmt(aiRec.secs); if(aiRec.secs>=60) aiStopRec(true); },1000);
}
function aiStopRec(send){
  if(!aiRec.active) return;
  aiRec.active=false; aiRec.cancelled=!send;
  if(aiRec.timer) clearInterval(aiRec.timer);
  if(aiRec.sr){ var sr=aiRec.sr; aiRec.sr=null; try{ sr.onend=null; sr.stop(); }catch(e){} }
  var done=function(blobUrl){
    aiRecUI(false);
    if(aiRec.cancelled){ if(blobUrl){ try{ URL.revokeObjectURL(blobUrl); }catch(e){} } return; }
    var transcript=(aiRec.transcript||'').trim(), dur=aiRec.secs, body=document.getElementById('aiBody');
    if(blobUrl&&body){
      var mb=document.createElement('div'); mb.className='bubble me ai-voice-msg';
      var au=document.createElement('audio'); au.src=blobUrl; au.controls=true; mb.appendChild(au);
      var cap=document.createElement('span'); cap.className='ai-voice-cap'; cap.textContent='🎙 Voice · '+aiFmt(dur); mb.appendChild(cap);
      body.appendChild(mb); body.scrollTop=body.scrollHeight;
    }
    if(transcript){ addBubble('me',transcript); aiRespond(transcript); }
    else if(blobUrl){ addBubble('tab','آواز پیغام مل گیا ('+aiFmt(dur)+') — اس براؤزر میں بولنا ٹیکسٹ میں نہیں بدلا۔ ٹیکسٹ میں بھی لکھیں تاکہ میں گائیڈ کروں۔'); }
  };
  if(aiRec.stream){ aiRec.stream.getTracks().forEach(function(t){ try{ t.stop(); }catch(e){} }); aiRec.stream=null; }
  if(aiRec.rec&&aiRec.rec.state!=='inactive'){
    var keep=aiRec;
    aiRec.rec.onstop=function(){ var blob=new Blob(keep.chunks,{type:(keep.rec&&keep.rec.mimeType)||'audio/webm'}); done(URL.createObjectURL(blob)); };
    try{ aiRec.rec.stop(); }catch(e){ done(null); }
  } else done(null);
}
function aiVoiceCleanup(){ if(aiRec.active) aiStopRec(false); if(aiTtsOK){ try{ window.speechSynthesis.cancel(); }catch(e){} } }
if(aiMicBtn) aiMicBtn.addEventListener('click',function(){ if(aiRec.active) aiStopRec(true); else aiStartRec(); });
if(aiRecCancel) aiRecCancel.addEventListener('click',function(){ aiStopRec(false); });
if(aiRecSend) aiRecSend.addEventListener('click',function(){ aiStopRec(true); });
if(aiLangBtn) aiLangBtn.addEventListener('click',function(){
  aiRecLang=(aiRecLang==='ur-PK')?'en-PK':'ur-PK';
  aiLangBtn.textContent=(aiRecLang==='ur-PK')?'UR':'EN';
  aiLangBtn.title='بولنے کی زبان: '+(aiRecLang==='ur-PK'?'اردو':'انگریزی')+' (اگلے آواز پیغام سے لاگو)';
});

// Basir AI Add sheet — Camera / All Photos / Create video-image-widget-poll / Attach file
(function(){
  var wrap=document.getElementById('aiSheetWrap'); if(!wrap) return;
  function openSheet(){ wrap.hidden=false; } function closeSheet(){ wrap.hidden=true; }
  var ab=document.getElementById('aiAttachBtn');
  if(ab) ab.addEventListener('click', openSheet);
  var sb=document.getElementById('aiSheetBack'); if(sb) sb.addEventListener('click', closeSheet);
  var sc=document.getElementById('aiSheetClose'); if(sc) sc.addEventListener('click', closeSheet);
  function pick(id){ var f=document.getElementById(id); if(f) f.click(); }
  function bindPick(id){ var f=document.getElementById(id); if(!f) return;
    f.addEventListener('change', function(){
      Array.prototype.forEach.call(f.files, function(file){ aiPending.push({name:file.name, kind:aiKind(file), size:file.size, url:URL.createObjectURL(file)}); });
      f.value=''; aiRenderPreview(); closeSheet();
    }); }
  bindPick('aiCameraFile'); bindPick('aiGalleryFile'); bindPick('aiVideoFile'); bindPick('aiImageFile');
  function note(txt){ closeSheet(); addBubble('tab', txt); }
  var c=document.getElementById('addCamera'); if(c) c.addEventListener('click', function(){ pick('aiCameraFile'); });
  var g=document.getElementById('addGallery'); if(g) g.addEventListener('click', function(){ pick('aiGalleryFile'); });
  var af=document.getElementById('addAttachFile'); if(af) af.addEventListener('click', function(){ var f=document.getElementById('aiFile'); if(f) f.click(); closeSheet(); });
  var cv=document.getElementById('addCreateVideo'); if(cv) cv.addEventListener('click', function(){ note('ویڈیو بنائیں — جلد آ رہا ہے۔ ابھی اپنی ویڈیو + سے اٹیچ کر کے بھیجیں، میں گائیڈ کروں گا۔'); });
  var ci=document.getElementById('addCreateImage'); if(ci) ci.addEventListener('click', function(){ note('تصویر بنائیں — جلد آ رہا ہے۔ ابھی اپنی تصویر + سے اٹیچ کر کے بھیجیں، میں گائیڈ کروں گا۔'); });
  var cw=document.getElementById('addCreateWidget'); if(cw) cw.addEventListener('click', function(){ note('وِجٹ بنائیں — جلد آ رہا ہے۔ ابھی ٹاپک لکھیں، میں گائیڈ کروں گا۔'); });
  var cp=document.getElementById('addCreatePoll'); if(cp) cp.addEventListener('click', function(){ note('پول بنائیں — جلد آ رہا ہے۔ ابھی اپنا سوال لکھیں، میں گائیڈ کروں گا۔'); });
})();

// Copy prompt buttons + guide toggles for dynamically added tool cards (existing handler covers .guide-toggle already)
// Copy buttons (static + dynamic bundle cards) — delegation
document.addEventListener('click',(e)=>{
  const btn=e.target.closest('.copy-btn'); if(!btn) return;
  const p=btn.parentElement.querySelector('.prompt-text');
  const text=p.dataset.prompt || p.textContent;
  if(navigator.clipboard){ navigator.clipboard.writeText(text).then(()=>{btn.textContent='Copied ✓'; setTimeout(()=>btn.textContent='Copy',1600);}).catch(()=>{}); }
});
// Prompt Topics > Bundles > Prompts (AI Learning update — 470 prompts, copy button ready)
var aiTopic='all', aiBundle='all';
function bundlesForTopic(topic){ return window.PROMPT_BUNDLES.filter(function(b){ return topic==='all' || b.topic===topic; }); }
function renderBundleChips(){
  var host=document.getElementById('bundleChips'); if(!host||!window.PROMPT_BUNDLES) return;
  var list=bundlesForTopic(aiTopic);
  var html='<button class="chip'+(aiBundle==='all'?' active':'')+'" data-bundle="all" dir="ltr">All Bundles ('+list.reduce(function(a,b){return a+b.items.length;},0)+')</button>';
  list.forEach(function(b){ html+='<button class="chip'+(aiBundle===b.key?' active':'')+'" data-bundle="'+b.key+'" dir="ltr">'+b.label+' ('+b.items.length+')</button>'; });
  host.innerHTML=html;
  host.querySelectorAll('.chip').forEach(function(ch){ ch.addEventListener('click',function(){ aiBundle=ch.dataset.bundle; renderBundleChips(); renderBundles(); }); });
}
function renderBundles(){
  var grid=document.getElementById('bundleGrid'); if(!grid || !window.PROMPT_BUNDLES) return;
  var html='', total=0;
  bundlesForTopic(aiTopic).forEach(function(b){
    if(aiBundle!=='all' && b.key!==aiBundle) return;
    html+='<div class="bundle-title"><h4 dir="ltr">'+b.label+'</h4></div>';
    b.items.forEach(function(it){
      total++;
      html+='<div class="prompt-card"><h3 dir="ltr">'+it.t+'</h3><p class="prompt-text" data-prompt="'+it.p.replace(/"/g,'&quot;')+'">'+it.p+'</p><button class="btn btn-line copy-btn" dir="ltr">Copy</button></div>';
    });
  });
  grid.innerHTML=html;
  var c=document.getElementById('bundleCount'); if(c) c.textContent=total+' ready prompts (Copy dabayein)';
}
function initPromptTopics(){
  if(!window.PROMPT_BUNDLES || !document.getElementById('bundleGrid')) return;
  // color bundle stays under Picture too if topic missing
  window.PROMPT_BUNDLES.forEach(function(b){ if(!b.topic) b.topic='pic'; });
  var tc=document.getElementById('topicChips');
  if(tc){ tc.querySelectorAll('.chip').forEach(function(ch){ ch.addEventListener('click',function(){ aiTopic=ch.dataset.topic; aiBundle='all'; tc.querySelectorAll('.chip').forEach(function(x){x.classList.remove('active');}); ch.classList.add('active'); renderBundleChips(); renderBundles(); }); }); }
  renderBundleChips(); renderBundles();
}
initPromptTopics();

/* ===== PWA: service worker + install (subpath safe) ===== */
(function(){
  var tag = 'basir-pwa';
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function(){
      navigator.serviceWorker.register('./sw.js').catch(function(err){ console.warn('SW register failed', err); });
    });
  }
  var deferredInstall = null;
  var installBtn = document.getElementById('installBtn');
  var installHelp = document.getElementById('installHelp');
  window.addEventListener('beforeinstallprompt', function(e){
    e.preventDefault();
    deferredInstall = e;
    if (installBtn) installBtn.textContent = 'Install';
  });
  window.addEventListener('appinstalled', function(){
    deferredInstall = null;
    if (installBtn) installBtn.textContent = 'Installed ✓';
  });
  if (installBtn) {
    installBtn.addEventListener('click', function(){
      if (deferredInstall) {
        deferredInstall.prompt();
        if (deferredInstall.userChoice) {
          deferredInstall.userChoice.then(function(){ deferredInstall = null; }).catch(function(){ deferredInstall = null; });
        } else { deferredInstall = null; }
        return;
      }
      if (installHelp) installHelp.hidden = false;
    });
  }
  console.log(tag, 'ready');
})();

/* ===== Winner profile: week strip, guides grid, badges, edit sheet ===== */
function renderWeekDots(a){
  var el=document.getElementById('weekDots'); if(!el) return;
  var now=new Date(); var dow=(now.getDay()+6)%7; // Mon=0
  var mon=new Date(now); mon.setDate(now.getDate()-dow);
  var days=(a&&a.days)||[];
  var h='';
  for(var i=0;i<7;i++){
    var d=new Date(mon); d.setDate(mon.getDate()+i);
    var ds=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
    h+='<span class="wdot'+(i>=5?' wk':'')+(days.indexOf(ds)>-1?' on':'')+(i===dow?' today':'')+'" title="'+ds+'"></span>';
  }
  el.innerHTML=h;
}
function renderGuidesGrid(){
  var el=document.getElementById('profGuidesGrid'); if(!el) return;
  var pr=getProfile(); var ds={}; (pr&&pr.classes||[]).forEach(function(c){ ds[c]=1; });
  var gdone=0; GUIDES.forEach(function(g){ if(ds[g.t]) gdone++; });
  var nextIdx=-1; for(var i=0;i<GUIDES.length;i++){ if(!ds[GUIDES[i].t]){ nextIdx=i; break; } }
  var h='';
  GUIDES.forEach(function(g,i){
    var pal=GPAL[i%GPAL.length];
    var style='background:linear-gradient(135deg,'+pal[0]+','+pal[1]+')';
    var num=('0'+(i+1)).slice(-2);
    if(ds[g.t]){
      h+='<a class="g-cell done" style="'+style+'" '+(g.pdf?('href="'+g.pdf+'" target="_blank" rel="noopener"'):'href="#classes"')+'><span class="g-num">'+num+'</span><span class="g-title">'+g.t+'</span><span class="g-ck">'+ICO.check+'</span></a>';
    } else if(i===nextIdx){
      var pdfAttr=g.pdf?('href="'+g.pdf+'" target="_blank" rel="noopener"'):'href="#classes"';
      h+='<div class="g-cell next" style="'+style+'"><a '+pdfAttr+' style="position:absolute;inset:0;text-decoration:none"><span class="g-num">'+num+'</span><span class="g-title" style="position:absolute;left:8px;bottom:28px;right:8px">'+g.t+'</span></a><span class="g-tag">NEXT</span><button type="button" class="g-done-btn" data-i="'+i+'">✓ Complete · +50 XP</button></div>';
    } else {
      h+='<div class="g-cell locked" data-lock="1" style="'+style+'"><span class="g-num">'+num+'</span><span class="g-title">'+g.t+'</span><span class="g-lock">'+ICO.lock+'</span></div>';
    }
  });
  el.innerHTML=h;
  var gc=document.getElementById('gridCount'); if(gc) gc.textContent=gdone+'/14 Done';
}
function renderBadges(st){
  var el=document.getElementById('badgesGrid'); if(!el||!st) return;
  el.innerHTML=BADGES.map(function(b){ return '<div class="bdg'+(b.ok(st)?' unlocked':'')+'">'+ICO[b.ic]+'<b>'+b.n+'</b><span>'+b.d+'</span></div>'; }).join('');
}
function profToast(msg){
  var t=document.getElementById('profToast'); if(!t) return;
  t.textContent=msg; t.hidden=false;
  clearTimeout(t._h); t._h=setTimeout(function(){ t.hidden=true; }, 2300);
}
(function wireWinner(){
  var gg=document.getElementById('guidesGrid');
  if(gg) gg.addEventListener('click',function(e){
    var b=e.target.closest('.g-done-btn');
    if(b){
      var pr=getProfile();
      if(!pr){ openJoinModal(); return; }
      var title=GUIDES[+b.dataset.i].t;
      pr.classes=pr.classes||[];
      if(pr.classes.indexOf(title)===-1){ pr.classes.push(title); setProfile(pr); profToast(title+' complete! +50 XP'); }
      return;
    }
    var lock=e.target.closest('.g-cell.locked');
    if(lock){ profToast('Pehle pichle guides complete karo — order mein XP milega'); }
  });
  var tg=document.getElementById('tabBtnGuides'), tb=document.getElementById('tabBtnBadges');
  if(tg) tg.addEventListener('click',function(){ tg.classList.add('active'); tb.classList.remove('active'); document.getElementById('tabGuides').hidden=false; document.getElementById('tabBadges').hidden=true; });
  if(tb) tb.addEventListener('click',function(){ tb.classList.add('active'); tg.classList.remove('active'); document.getElementById('tabGuides').hidden=true; document.getElementById('tabBadges').hidden=false; });
  // Edit Profile bottom sheet
  var sheet=document.getElementById('editSheet');
  var newImg='';
  function openSheet(){
    var pr=getProfile();
    if(!pr){ openJoinModal(); return; }
    newImg='';
    document.getElementById('edName').value=pr.name||'';
    document.getElementById('edUser').value=pr.user||'';
    document.getElementById('edBio').value=pr.bio||'';
    document.getElementById('edEmail').value=pr.email||'';
    document.getElementById('edPhone').value=pr.phone||'';
    var pv=document.getElementById('edPreview');
    if(pr.img){ pv.src=pr.img; pv.style.display='block'; } else { pv.style.display='none'; }
    sheet.hidden=false;
  }
  var eb=document.getElementById('editBtn');
  if(eb) eb.addEventListener('click', openSheet);
  var c1=document.getElementById('edCancel'), sc=document.getElementById('edScrim');
  if(c1) c1.addEventListener('click', function(){ sheet.hidden=true; });
  if(sc) sc.addEventListener('click', function(){ sheet.hidden=true; });
  var ph=document.getElementById('edPhoto');
  if(ph) ph.addEventListener('change', function(){
    var f=ph.files&&ph.files[0]; if(!f) return;
    var r=new FileReader();
    r.onload=function(){ newImg=r.result; var pv=document.getElementById('edPreview'); pv.src=newImg; pv.style.display='block'; };
    r.readAsDataURL(f);
  });
  var sv=document.getElementById('edSave');
  if(sv) sv.addEventListener('click', function(){
    var pr=getProfile(); if(!pr) return;
    var nm=document.getElementById('edName').value.trim();
    if(!nm){ profToast('Naam likhna zaroori hai'); return; }
    pr.name=nm;
    pr.user=document.getElementById('edUser').value.trim().replace(/^@/,'')||pr.user;
    pr.bio=document.getElementById('edBio').value.trim();
    pr.email=document.getElementById('edEmail').value.trim();
    pr.phone=document.getElementById('edPhone').value.trim();
    if(newImg) pr.img=newImg;
    setProfile(pr);
    sheet.hidden=true;
    profToast('Profile save ho gaya!');
  });
})();

/* ===== Leaderboard + Rewards/Missions system (weekly XP, localStorage) ===== */
var PEERS_W=[3600,2750,1900,1200,800,450,200]; // weekly demo peers — 1st 3600, 2nd 2750, 3rd 1900
function weekKeyOf(d){
  d=d||new Date(); var dow=(d.getDay()+6)%7; var mon=new Date(d); mon.setDate(d.getDate()-dow);
  return mon.getFullYear()+'-'+String(mon.getMonth()+1).padStart(2,'0')+'-'+String(mon.getDate()).padStart(2,'0');
}
function getA2(){ var a=getActivity(); return a; }
function saveA2(a){ saveActivity(a); }
function ensureWeek(){
  var a=getA2(); var wk=weekKeyOf();
  if(a.weekKey!==wk){
    if(a.weekKey && (a.weeklyXP||0)>0){
      a.winnersWall=a.winnersWall||[];
      var top=PEERS_W.slice(0,3).concat([]);
      if(getProfile()) top.push(a.weeklyXP||0);
      top.sort(function(x,y){return y-x;});
      a.winnersWall.push({week:a.weekKey, top3:top.slice(0,3)});
      if(a.winnersWall.length>12) a.winnersWall=a.winnersWall.slice(-12);
    }
    a.weekKey=wk; a.weeklyXP=0;
    saveA2(a);
  }
  if(typeof a.weeklyXP!=='number'){ a.weeklyXP=0; saveA2(a); }
  return getA2();
}
function addXP(n){
  var a=ensureWeek(); a.xp=(a.xp||0)+n; a.weeklyXP=(a.weeklyXP||0)+n; saveA2(a);
  try{ updateProfileStats(); }catch(e){}
  renderAllNew();
  return a;
}
function weeklyRank(){
  var a=ensureWeek(); var wx=a.weeklyXP||0; var r=1;
  PEERS_W.forEach(function(x){ if(x>wx || x===wx) r++; });
  return r;
}
function renderLeaderboard(){
  var lbList=document.getElementById('lbList'); if(!lbList) return;
  var pr=getProfile(); var a=ensureWeek(); var wx=a.weeklyXP||0;
  var rows=PEERS_W.map(function(x,i){ return {xp:x,me:false,at:i*1000}; }); // pehle hasil karne wala upar
  if(pr) rows.push({xp:wx,me:true,at:Date.now()});
  rows.sort(function(p,q){ return (q.xp-p.xp) || ((p.at||0)-(q.at||0)); });
  var h='';
  rows.forEach(function(r,i){
    h+='<div class="lb-row'+(r.me?' me':'')+'"><span class="lb-pos">#'+(i+1)+'</span><span class="lb-xp">'+r.xp+' ایکسپی</span>'+(r.me?'<span class="lb-you-tag">تم</span>':'')+'</div>';
  });
  lbList.innerHTML=h;
  function pod(id,idx){ var el=document.getElementById(id); if(el) el.textContent=(rows[idx]?rows[idx].xp:0)+' ایکسپی'; }
  pod('pod1XP',0); pod('pod2XP',1); pod('pod3XP',2);
  var wk=document.getElementById('lbWeek'); if(wk) wk.textContent='ہفتے کا آغاز: '+weekKeyOf()+' (پیر سے نیا رینک)';
  var yr=document.getElementById('lbYouRank'), yx=document.getElementById('lbYouXP');
  if(yr) yr.textContent= pr? ('تم — رینک #'+weeklyRank()) : 'مہمان — سائن اپ کرو';
  if(yx) yx.textContent= wx+' ایکسپی اس ہفتے';
  var wl=document.getElementById('wallList');
  if(wl){
    var wall=a.winnersWall||[];
    if(!wall.length) wl.innerHTML='<p class="wall-empty">ابھی کوئی پرانا Winner نہیں — پہلا Winner اس ہفتے بنے گا!</p>';
    else wl.innerHTML=wall.slice().reverse().map(function(w){
      return '<div class="wall-row"><b>'+w.week+'</b><span>پہلا '+w.top3[0]+' ایکسپی · دوسرا '+w.top3[1]+' ایکسپی · تیسرا '+w.top3[2]+' ایکسپی</span></div>';
    }).join('');
  }
  try{ renderBoard({xp:wx}, weeklyRank()); }catch(e){}
  try{ var rc=document.getElementById('rankChip'); if(rc) rc.textContent='Rank #'+weeklyRank(); }catch(e){}
}
var REWARDS=[
  {id:'free-guide', t:'مفت گائیڈ تحفہ', d:'ایک بہترین گائیڈ کھولو', cost:500, link:'pdf-guides/editing-capcut.pdf'},
  {id:'prompt-pack', t:'پرامپٹ پیک', d:'100+ تیار پرامپٹ', cost:800, link:'#prompts'},
  {id:'template-pack', t:'ٹیمپلیٹ پیک', d:'ریلز ٹیمپلیٹ کا سیٹ', cost:1000, link:'#guides'},
  {id:'pro-badge', t:'ماہر بیج', d:'پروفائل پر ماہر بیج', cost:1500, link:'#profile'}
];
var MISSIONS=[
  {id:'open', t:'ایپ کھولو', d:'آج ایپ کھولو', xp:20},
  {id:'guide', t:'ایک Guide پڑھو', d:'آج ایک Guide مکمل کرو', xp:30},
  {id:'share', t:'Profile Share کرو', d:'Rank Card یا لنک Share کرو', xp:20}
];
function getRewardsState(){
  var a=ensureWeek();
  a.rewards=a.rewards||{}; a.missions=a.missions||{}; a.inviteCount=a.inviteCount||0;
  return a;
}
function missionDoneToday(a, id){
  var t=_todayStr(); a.missions[a.missions.date||''] = a.missions[a.missions.date||'']||{};
  // missions stored as {date, claimed:{id:1}}
  if(a.missions.date!==t){ a.missions={date:t, claimed:{}}; }
  return !!(a.missions.claimed && a.missions.claimed[id]);
}
function renderRewards(){
  var g=document.getElementById('rewardsGrid'); if(!g) return;
  var pr=getProfile(); var a=getRewardsState(); var st=computeStats(pr);
  var b=document.getElementById('rwBalance'), lv=document.getElementById('rwLevel');
  if(b) b.textContent=fmtXP(st.xp);
  if(lv) lv.textContent=st.level;
  var h='';
  REWARDS.forEach(function(r){
    var owned=a.rewards[r.id];
    var can=st.xp>=r.cost && !owned;
    h+='<div class="rw-card'+(owned?' owned':'')+'"><b>'+r.t+'</b><span>'+r.d+'</span><em>'+(owned?'لیا ہوا ✓':r.cost+' ایکسپی')+'</em><button type="button" class="btn '+(owned?'btn-ghost':'btn-grad')+'" data-reward="'+r.id+'" '+(can?'':'disabled')+'>'+(owned?'کھل گیا':'کھولو')+'</button></div>';
  });
  g.innerHTML=h;
}
function renderMissions(){
  var ml=document.getElementById('missionList'); if(!ml) return;
  var pr=getProfile(); var a=getRewardsState();
  var canOpen=true; // touchActivity already ran
  var canGuide=(pr&&pr.classes||[]).length>0 || (a.days||[]).indexOf(_todayStr())>-1;
  // share mission auto when invite/share clicked sets flag
  var h='';
  MISSIONS.forEach(function(m){
    var done=missionDoneToday(a,m.id);
    var can = (m.id==='open')||(m.id==='guide'?canGuide:true);
    // share can be claimed after clicking share (handled via a.missions.shareReady)
    if(m.id==='share') can = !!(a.missions && a.missions.shareReady);
    h+='<div class="mission-row'+(done?' done':'')+'"><b>'+m.t+'</b><span>'+m.d+'</span><em>+'+m.xp+' ایکسپی</em><button type="button" class="btn '+(done?'btn-ghost':'btn-primary')+'" data-mission="'+m.id+'" '+((done||!can)?'disabled':'')+'>'+(done?'ہو گیا ✓':'لیں')+'</button></div>';
  });
  ml.innerHTML=h;
}
function renderAllNew(){
  try{ renderLeaderboard(); }catch(e){}
  try{ renderRewards(); }catch(e){}
  try{ renderMissions(); }catch(e){}
  try{ drawShareCard(); }catch(e){}
}
function drawShareCard(){
  var cv=document.getElementById('shareCanvas'); if(!cv) return;
  var ctx=cv.getContext('2d'); var pr=getProfile();
  var st=computeStats(pr); var rk=weeklyRank();
  var g=ctx.createLinearGradient(0,0,1080,1080); g.addColorStop(0,'#3B0764'); g.addColorStop(.55,'#7C3AED'); g.addColorStop(1,'#DB2777');
  ctx.fillStyle=g; ctx.fillRect(0,0,1080,1080);
  ctx.fillStyle='rgba(255,255,255,.15)'; ctx.beginPath(); ctx.arc(900,180,260,0,7); ctx.fill();
  ctx.fillStyle='#fff'; ctx.textAlign='center';
  ctx.font='800 64px Inter, sans-serif'; ctx.fillText('Basir Tricks',540,140);
  ctx.font='700 42px Inter, sans-serif'; ctx.font='800 46px "Noto Nastaliq Urdu", Inter, sans-serif'; ctx.fillText('میرا رینک کارڈ',540,205);
  ctx.font='800 120px Inter, sans-serif'; ctx.fillText('#'+rk,540,420);
  ctx.font='700 54px Inter, sans-serif'; ctx.fillText(fmtXP(st.xp)+'  ·  '+st.level,540,510);
  ctx.font='500 44px Inter, sans-serif'; ctx.fillText((pr?pr.name:'Guest')+'  ·  @'+(pr?pr.user:'guest'),540,590);
  ctx.font='500 36px Inter, sans-serif'; ctx.fillText(st.streak+' دن اسٹریک  ·  '+st.guides+'/14 گائیڈز',540,655);
  ctx.fillStyle='#FDE68A'; ctx.font='800 36px Inter, sans-serif'; ctx.font='800 36px "Noto Nastaliq Urdu", Inter, sans-serif'; ctx.fillText('اس ہفتے سب سے فعال بنو — مفت گائیڈ تحفہ پاؤ!',540,780);
  ctx.fillStyle='rgba(255,255,255,.9)'; ctx.font='500 30px Inter, sans-serif';
  ctx.fillText('itsbobby073-dotcom.github.io/basir-tricks-site',540,850);
  ctx.fillText(new Date().toLocaleDateString(),540,910);
}
function toastNew(msg){ profToast(msg); }
// wire new features
(function(){
  ensureWeek();
  document.addEventListener('click', function(e){
    var rb=e.target.closest('[data-reward]');
    if(rb && !rb.disabled){
      var r=REWARDS.filter(function(x){return x.id===rb.dataset.reward;})[0]; if(!r) return;
      var pr=getProfile(); if(!pr){ openJoinModal(); return; }
      var a=getRewardsState(); var st=computeStats(pr);
      if(st.xp<r.cost) return;
      a.xp=(a.xp||0)-r.cost; a.weeklyXP=Math.max(0,(a.weeklyXP||0)-r.cost); a.rewards[r.id]=1; saveA2(a);
      toastNew(r.t+' Unlock ہو گیا! XP خرچ ہوئے: '+r.cost);
      if(r.link && r.link.charAt(0)==='#') location.hash=r.link; else if(r.link) window.open(r.link,'_blank');
      renderAllNew(); try{ updateProfileStats(); }catch(ex){}
      return;
    }
    var mb=e.target.closest('[data-mission]');
    if(mb && !mb.disabled){
      var m=MISSIONS.filter(function(x){return x.id===mb.dataset.mission;})[0]; if(!m) return;
      var a=getRewardsState(); var t=_todayStr();
      if(a.missions.date!==t) a.missions={date:t, claimed:{}};
      a.missions.claimed=a.missions.claimed||{}; a.missions.claimed[m.id]=1; saveA2(a);
      addXP(m.xp); toastNew(m.t+' complete! +'+m.xp+' ایکسپی');
      return;
    }
  });
  var iw=document.getElementById('inviteLink');
  var base=location.href.split('#')[0];
  if(iw) iw.value=base+'#join';
  var ib=document.getElementById('inviteBtn');
  if(ib) ib.addEventListener('click', function(){
    var link=base+'#join';
    if(navigator.clipboard) navigator.clipboard.writeText(link).catch(function(){});
    var txt='Basir Tricks par video editing seekho — free guides + live classes! '+link;
    window.open('https://wa.me/?text='+encodeURIComponent(txt),'_blank');
    var a=getRewardsState(); a.inviteCount=(a.inviteCount||0)+1; saveA2(a);
    var ic=document.getElementById('inviteCount'); if(ic) ic.textContent=a.inviteCount+' دوست دعوت دیے';
    addXP(50); toastNew('دوست کے لیے لنک تیار! +50 XP');
  });
  var a0=getRewardsState(); var ic0=document.getElementById('inviteCount'); if(ic0) ic0.textContent=(a0.inviteCount||0)+' دوست دعوت دیے';
  // Live class countdown + join
  var liveDate=new Date('2026-12-05T17:00:00+05:00');
  function tick(){
    var el=document.getElementById('liveCountdown'); if(!el) return;
    var diff=liveDate-new Date();
    if(diff<=0){ el.textContent='لائیو چل رہا ہے / شروع ہونے والا ہے!'; return; }
    var s=Math.floor(diff/1000); var d=Math.floor(s/86400); s%=86400; var h=Math.floor(s/3600); s%=3600; var m=Math.floor(s/60); s%=60;
    el.textContent='شروع ہونے میں: '+d+' دن '+h+' گھنٹے '+m+' منٹ '+s+' سیکنڈ';
  }
  tick(); setInterval(tick,1000);
  var lb=document.getElementById('liveJoinBtn');
  if(lb) lb.addEventListener('click', function(){
    var a=getRewardsState(); a.liveJoined=a.liveJoined||{};
    var key='2026-12-05';
    if(a.liveJoined[key]){ toastNew('Is class ki attendance pehle se ho gayi'); return; }
    a.liveJoined[key]=1; saveA2(a);
    a=getA2(); a.liveAttended=(a.liveAttended||0)+1; saveA2(a);
    addXP(30); toastNew('لائیو حاضری! +30 XP — Zoom link manual aur confirm nahi, WhatsApp par khud se nahi aayega');
  });
  // Share card
  var sc=document.getElementById('shareCardBtn');
  if(sc) sc.addEventListener('click', function(){
    var cv=document.getElementById('shareCanvas'); if(!cv) return;
    var a=cv.toDataURL('image/png'); var l=document.createElement('a'); l.href=a; l.download='basir-rank-card.png'; l.click();
    var aa=getRewardsState(); aa.missions.shareReady=1; saveA2(aa); renderAllNew();
  });
  var sw=document.getElementById('shareWaBtn');
  if(sw) sw.addEventListener('click', function(){
    var pr=getProfile(); var st=computeStats(pr); var rk=weeklyRank();
    var txt='میں Basir Tricks پر رینک #'+rk+' پر ہوں ('+fmtXP(st.xp)+') — اپنا رینک بناؤ! '+base;
    window.open('https://wa.me/?text='+encodeURIComponent(txt),'_blank');
    var aa=getRewardsState(); aa.missions.shareReady=1; saveA2(aa);
    addXP(20); toastNew('رینک کارڈ شیئر! +20 XP');
  });
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', renderAllNew);
  else renderAllNew();
})();
