# Basir Tricks — Professional Redesigned Website (Private Editable Package)

> **Status:** Private static reconstruction. Original live site `https://basirchronicle.sites.tab.bot/` is **UNTOUCHED**. Do NOT publish this package publicly until Basir reviews it.

## ⚠️ Name TODO — confirm spelling first
Basir said **"Basir Address Tricks"** but exact spelling is **unconfirmed**. Working title used everywhere is **"Basir Tricks"** so it can be renamed in 10 seconds:
- `index.html` → `<title>`, `<a class="brand">`, `<h1 class="hero-title">`, footer
- Search-replace `Basir Tricks` → final name, then delete the `TODO` comments.

Do NOT assume "Address" is correct. Confirm with Basir: is it **Basir Tricks**, **Basir Address Tricks**, or something else?

## What this package IS
A **brand-new professional design** inspired by the Basir Chronicle idea — completely different layout, fonts and style from the original (centered hero with glow stats, bento guides grid, 3-column class grid, Inter + Noto Nastaliq Urdu, emerald/teal dark theme). Mobile-first, clean cards, RTL Urdu body with English headings.

**Included:**
- `index.html` — Home (Hero, Free Guides, Skills/Apps, 14 Zoom Classes, About Basir, TAB profile, Contact/CTA, footer)
- `style.css` — all styles (responsive, glass/gradient cards, filter chips)
- `app.js` — mobile menu, class filter (All / Beginner / Intermediate / AI), scroll reveal only
- **All 14 classes:** 01 Video Editing (CapCut), 02 Vlogging, 03 Motion Graphics (Alight Motion), 04 Graphic Design, 05 AI Tools for Creators, 06 Research & Resources, 07 Thumbnail Design, 08 Color Grading, 09 Sound Design & Audio, 10 Shorts/Reels Strategy, 11 AI Video Generation, 12 AI Image Prompting, 13 Scriptwriting & Storytelling, 14 Mobile Photography
- Free guides cards (8): Editing Apps, AI Models, Prompts, Grow, Storytelling, World Styles, Free Music, Zoom Classes
- Skills row: CapCut, Alight Motion, Premiere Pro, Photopea, Canva, DaVinci Resolve, AI Tools
- About Basir (3 chapters) + portrait slot (`assets/basir.jpg` — original portrait is loaded from the live site URL with fallback; drop your own file in `assets/` and update the `<img>` src)
- TAB profile + static chat mock (design preview only)
- Contact CTA: email placeholder (`mailto:hello@example.com`) + Instagram/Facebook/YouTube links to replace

**Language:** Section headings English; body/descriptions simple Pakistani Urdu script (Nastaliq via Noto Nastaliq Urdu, RTL). Class titles kept English.

## What this package is NOT (intentionally left out)
- ❌ **No login / signup / student dashboard**
- ❌ **No database, admin panel, or class registration backend**
- ❌ **No Zoom link storage / email sending** — "Register" buttons go to Contact; Zoom links are never on public pages
- ❌ **No TAB AI chat backend** — chat box is a static mock
- ❌ **No Privacy / Terms legal pages** — footer links are placeholders
- ❌ **No live guides content** — guide cards are links with "Coming soon" behaviour
- These need a backend (e.g. Supabase Auth + private DB + email service) before any real deployment. Do not fake them with static HTML.

## How to edit (Basir — simple steps)
1. Open `index.html` in Notepad / VS Code. Everything visible is in this one file + `style.css`.
2. **Change a class:** find the `<article class="class-card">` with that number, edit `<h3>`, `<p class="cc-desc">` and `<li>` lines.
3. **Add/remove a class:** duplicate or delete one whole `<article>...</article>` block.
4. **Change name:** replace `Basir Tricks` everywhere (4 places, see TODO above).
5. **Change email:** replace `hello@example.com` in the Contact button.
6. **Change social links:** replace the `href` of Instagram/Facebook/YouTube buttons.
7. **Change colors:** edit the `:root` variables at the top of `style.css` (`--bg`, `--accent`, etc.).
8. **Add your photo:** save as `assets/basir.jpg` and change `<img src="...">` in the About section.

## How to preview
- Double-click `index.html`, or
- On your computer: `python3 -m http.server 8000` inside this folder → open `http://localhost:8000`
- Check on mobile: shrink the window / use phone browser. Layout is mobile-first.

## How to deploy (only AFTER Basir confirms name + review)
1. Pick a free host (Netlify / Vercel / GitHub Pages / Cloudflare Pages).
2. Drag-and-drop this folder (or push to GitHub) → get a public URL.
3. Custom domain (e.g. `basirtricks.com`) → connect in host settings + registrar DNS. Keep the original `basirchronicle.sites.tab.bot` running separately.

## Unconfirmed / placeholders (do not treat as final)
- Site name spelling — TODO above
- Email address — placeholder `hello@example.com`
- Social URLs except Instagram `@basir_x07` — placeholders
- Class schedules/dates/prices — not invented; no dates shown
- Guide article content — cards are placeholders

## Original vs this build
- Original: `https://basirchronicle.sites.tab.bot/` — **never edited, untouched**
- This: `basir-tricks-site/` — fresh private redesign, different visual style, same core idea (portfolio + guides + 14 classes + About + TAB + socials + CTA)
- Previous clone (9 public pages static copy) is a separate ZIP (`Basir-Chronicle-Static-Clone.zip`) — kept separate on purpose.

## Sign Up / Profile — current + future backend
**Abhi (GitHub Pages, static):** Sign Up form + My Profile + My Classes localStorage mein is device par save hote hain (demo). Password server par nahi jata. Koi real Google login / email verification / database nahi hai — GitHub Pages static host hai, server code nahi chalata.

**Real app banane ke liye (original plan):**
1. Supabase (free tier) project banayein → Authentication → Email + Google provider enable karein (Google Cloud OAuth client banao).
2. Tables: profiles (id, name, phone, bio, photo_url), registrations (user_id, class_id).
3. Row Level Security: user apna hi row dekhe; admin (owner email) sab dekhe.
4. Zoom links: private table, sirf registered+verified users ko Edge Function se email bhejey.
5. Keys (anon key) sirf frontend mein; service key kabhi public mat karo.

Owner email batayein to admin setup isi checklist se hoga. Tab tak local demo hi kaam karega.

## Basir AI — Guided Assistant vs Live LLM
Abhi Basir AI / Wabi drawer **local Guided answers** hai (app.js keyword KB, Roman Urdu) — ye sasti hone ke band kam hai. Ye koi live LLM nahi, aur **public HTML/JS mein kabhi API key mat dalein.**

**Live LLM (Gemini) banane ke liye (serverless, key safe rakhein):**
1. Vercel (free) par api/chat.js function banayein — Gemini API key sirf server env variable mein rakhein, frontend sirf /api/chat ko call karey.
2. Prompt: "Basir Tricks classes/guides ke context mein Roman Urdu mein jawab do; na pata ho to Register/WhatsApp par bhej do."
3. Frontend drawer mein fetch('/api/chat') lagayein, abhi ka KB fallback rakhein.

Owner key chahiye ho to secure route se mangeinge, chat mein nahi.

## Social links (replace with official)
Basir official links share karega to REPLACE:
- Instagram: https://instagram.com/basir_x07 (placeholder)
- Facebook: https://facebook.com/basirchronicle (placeholder)
- YouTube: https://youtube.com/@worldcricket99x (placeholder)
Site mein Connect buttons profile open karte hain (target=_blank).

## Expansion 2026-12-01 — AI Tools + Full Tool Guides + Prompts
- **AI Tools directory expanded:** Kling AI, Hailuo (MiniMax), PixVerse, Sora, Flux, Midjourney, DALL-E, Stable Diffusion, Ideogram, Leonardo, ChatGPT, Claude, Gemini — with official links and Urdu one-line guidance. Nothing cracked/pirated; use official sites/trials only.
- **Tools — Full Guides (new #tools section):** CapCut, Premiere Pro, DaVinci Resolve, After Effects, Alight Motion, VN, InShot, KineMaster, Blender, Filmora, Canva Video, Photopea, Lightroom Mobile + Premium Tools (legal) — steps, key features, mistakes, tips and practice each.
- **Prompts — Copy Ready (new #prompts section):** 8 ready-to-copy prompts with Copy buttons (portrait, desk, reel ideas, documentary, poster, AI video shot, thumbnail, script).
- **Basir AI KB expanded:** answers now cover Kling/Hailuo/PixVerse/Sora, Flux/Midjourney/DALL-E/Ideogram/Leonardo, ChatGPT/Claude/Gemini, Premiere/DaVinci/AE/VN etc, premium-legal and prompts — with new topic chips in the drawer.
- **Language:** Urdu script body (Nastaliq, RTL) stays; headings stay English per Basir's standing rule.
- **Honest limits (unchanged):** Basir AI on this static GitHub Pages site is a **rule-based guided assistant**, not a live LLM. A real live Gemini/OpenAI model needs a small Vercel `/api/chat` proxy holding the key server-side (see "Basir AI — Guided Assistant vs Live LLM" above). Real Google sign-in / email verification needs Supabase Auth + Firebase (see signup section above) — the current Sign Up/Profile/My Classes are a **local device demo (localStorage)**, not a server account. Zoom links are never on public pages.
- **Social links:** Still placeholders @basir_x07 / @worldcricket99x / basirchronicle — swap in Basir's exact Instagram/Facebook/YouTube URLs when he shares them.
- Original `https://basirchronicle.sites.tab.bot/` remains untouched.

## Inspiration — Big Creators (added 1 Dec 2026)
- New section #inspiration: MrBeast, Dhruv Rathee, Johnny Harris, Nitish Rajput + AI/tool official YouTube channels (Runway, Kling AI, CapCut, Adobe, Blackmagic, Canva) with Urdu what-to-learn notes. Official links only; no re-uploads.
- Basir AI is a floating corner button (bottom inset-inline-end) with a compact 360px drawer — it does not cover the Sign Up form.

## Google par publish / index karna (Search Console steps)
Live URL: https://itsbobby073-dotcom.github.io/basir-tricks-site/
1. Browser me `https://search.google.com/search-console` kholein aur apna Google account (itsbobby073@gmail.com) chunein.
2. Left menu me **+ Add property** dabayein.
3. **URL-prefix** chunein aur ye exact URL likhein: `https://itsbobby073-dotcom.github.io/basir-tricks-site/`
4. **Continue** dabayein — verification options aayenge. Sab se asaan: **HTML tag** wala option chunein, jo `<meta name="google-site-verification">` code de, wo `index.html` ke `<head>` me paste karke commit+push karein, phir yahan **Verify** dabayein. (Ya HTML file upload wala option — `googleXXXX.html` file repo root me daal kar push karein.)
5. Verify ho jaye to left menu me **Sitemaps** kholein, `sitemap.xml` likh kar **Submit** dabayein (repo me sitemap.xml already hai).
6. **URL Inspection** me live URL paste karein → **Test Live URL** → **Request Indexing**. Google aam tor par kuch din me index kar deta hai; ranking time lagti hai.
7. Note: GitHub Pages free hosting hai, isliye ye sub-path URL hai. Custom domain (jaise basirtricks.com) chahiye to GitHub repo Settings → Pages → Custom domain me domain likhein aur registrar DNS me CNAME lagayein; phir Search Console me wohi domain property banayein.

## Google Publish Setup — 1 Dec 2026 (Live)
**Live URL:** https://itsbobby073-dotcom.github.io/basir-tricks-site/
**Sitemap:** https://itsbobby073-dotcom.github.io/basir-tricks-site/sitemap.xml
**Robots:** https://itsbobby073-dotcom.github.io/basir-tricks-site/robots.txt
SEO (1 Dec 2026 push): canonical + OG/Twitter tags, JSON-LD Organization/WebSite, per-page professional title/meta, full sitemap (10 URLs — home + 9 sections). Basir AI fix (post-login side button, Sign Up never covered) intact.

### Google Search Console — exact steps (Basir karega, 5 min)
1. https://search.google.com/search-console kholein — **itsbobby073@gmail.com** se sign in karein.
2. "Add property" → **URL-prefix** select karein → URL: `https://itsbobby073-dotcom.github.io/basir-tricks-site/`
3. Verification method: **HTML file** ya **URL-prefix (auto)** try karein — GitHub Pages par file upload mushkil ho to Google ke diye hue auto method follow karein (GitHub repo mein file rakhna ho to Basir batayega).
4. Property verify hone ke baad: left menu → **Sitemaps** → `sitemap.xml` likh kar Submit.
5. URL Inspection mein homepage paste karke **Test Live URL** → **Request Indexing**.
6. Har section (#live-classes, #classes, #register) ke liye alag se Request Indexing karein.
7. Performance report 3–7 din mein data dikhaye gi. Ranking time leti hai — har din check na karein.

> Khud Search Console mein fake verification nahi ki gayi — verification Basir apne Google account se karega. Upar ka ready-to-submit package tayyar hai.

### Google Analytics (GA4) — apna ID lagao (1 line)
Abhi tracking **inactive** hai (koi fake code live nahi). Jab Basir apna GA4 Measurement ID (`G-XXXXXXXXXX`) de:
- `index.html` mein `<!-- GA4: ... -->` wali 2 lines ko uncomment karein aur `G-XXXXXXXXXX` ki jagah apna ID likh dein.
- 2 min wait karke https://analytics.google.com mein Realtime check karein — Basir ka apna visit aata hai to lag gaya.

## Live Classes — Intezaam (Free Setup)
**Site par naya section:** `#live-classes` — 14 classes ki list, Register button, aur note "Zoom link sirf registered students ko milega". Koi fake date/badge nahi — date Basir announce karega.

### Registration (Free, Google Form)
1. https://forms.google.com → blank form → short answers: Name, Email, WhatsApp number, Class (dropdown — 14 classes), Experience level.
2. Settings → "Collect email addresses" ON.
3. Form ka link copy karein (`https://forms.gle/...`).
4. Basir woh link bhejega → usko `index.html` mein `REPLACE_WITH_YOUR_GOOGLE_FORM_LINK` ki jagah lagana hai (2 jagah: Live Classes section + Register form). 1 min ka kaam, phir commit/push.
5. Tab tak WhatsApp (`+92 337 9792073`) / Email se register ho raha hai — form link aane se pehle bhi class booking chalti hai.

### Zoom Links — Kabhi Public Nahi
- Zoom link **kabhi** `index.html`, public code ya public page par nahi lagana.
- Har class ka naya Zoom link banayein (Zoom → Meetings → Schedule), link sirf registered students ko bhejein.
- Bhejne ka tareeqa: Google Form responses se email list → Gmail se email + WhatsApp broadcast (sirf un logon ko jinhon registration ki).

### Live Class Workflow (Har class ke liye)
1. **7 din pehle:** Class date/time announce karein (site Live Classes note + Instagram/Facebook story).
2. **3 din pehle:** Registered students ko reminder (WhatsApp/Email) — "Class [date] [time PKT] hai."
3. **1 din pehle:** Zoom link sirf registered students ko bhejein (email + WhatsApp). Link dobara forward na karne ki request likhein.
4. **Class day [30 min pehle]:** Final reminder + Zoom link dobara.
5. **Class ke baad:** Short recap + aglay topic ka preview (WhatsApp group me jo hai wahan).

### 14 Classes ka Repeat Schedule Structure
Har class weekly 1 session (60–90 min), order: CapCut → Vlogging → Motion Graphics → Graphic Design → AI Tools → Research → Thumbnail → Color Grading → Sound → Shorts Strategy → AI Video → AI Image → Scriptwriting → Mobile Photography. Round 1 complete hone ke baad Round 2 same order. Date/time abhi announce nahi — Basir pehla batch announce kare to usi schedule ko site par lagega.

### Honest limits
- Site signup abhi **local demo** hai (is device par save hota hai) — real Google OAuth/email verification ke liye Supabase/Firebase backend chahiye (upar "Sign Up / Profile" section dekhein).
- Basir AI **rule-based guided answers** dega (static GitHub Pages) — asl live LLM ke liye Vercel server function + Gemini key chahiye (upar "Basir AI" section dekhein).
- Google ranking/indexing mein 3–14 din lag sakte hain — Search Console submit ke baad sabr rakhein.


---

## Signup Backend Setup (Free — Google Sheet Sync)

**Abhi ka status (2 Dec 2026 push):**
- Site ab `config.js` mein `SHEET_WEBHOOK_URL` dekhti hai.
- Agar URL khali hai → signup sirf usi phone/browser ke `localStorage` mein save hota hai, owner ko nahi dikhega. UI mein saf note aata hai: "Signup is device mein save ho gaya — owner Sheet sync abhi set nahi."
- Password kabhi plain save nahi hota. Ab site password ka SHA-256 hash rakhti hai, aur Sheet mein password bhejti hi nahi — sirf naam/email/phone/dob/time.

**Owner ko 5 min mein Sheets sync lagane ke liye (Urdu steps):**

1. drive.google.com → New → Google Sheet → naam do: `Basir Tricks Signups`
2. Sheet kholo → upar menu **Extensions → Apps Script**
3. Editor mein jo code hai usay mitakar repo ki `apps-script/Code.gs` file ka poora code paste karo → Save (Ctrl+S)
4. Upar **Deploy → New deployment → Web app** select karo
   - Description: `Basir Tricks Signup`
   - Execute as: **Me**
   - Who has access: **Anyone** (yeh zaroori hai, warna bahar wale logon ka signup nahi jayega)
5. Deploy dabao → Authorize → apna Gmail (itsbobby073@gmail.com) select karo → Advanced → Go to project (unsafe) → Allow
6. Jo URL mile (aakhir mein `/exec` hoga) usay copy karo. Woh aisa hoga:
   `https://script.google.com/macros/s/AKfyc.../exec`
7. GitHub repo mein `config.js` kholo → `SHEET_WEBHOOK_URL: ""` ki jagah woh URL paste karo → Commit + Push
8. Live site par Sign Up test karo → Sheet mein naya row aana chahiye (Time, Event, Name, Email, Phone, DOB, Class, Source)

**Kaise check karein kis ne signup kiya:**
- Google Sheet kholo — har signup ek nayi row hai.
- Wabi (Main) bhi usi Sheet ko Gmail/Drive se parh kar bata sakta hai ke kaun kab aaya — Basir bas mujhe Sheet ka naam/link de de ga (private rakhein, public link mat banayein).

**Supabase/Firebase zaroori nahi abhi:**
- Upar wala Sheet sync free aur kaafi hai. Agar baad mein 100+ students aur login/logout/email verification chahiye ho to phir Supabase Auth lagayenge — uske liye alag free Supabase project chahiye hoga, README ke upar wale checklist se.

**Note:** GitHub Pages sirf static files serve karta hai — server code khud nahi chalata. Is liye Sheet sync ke liye yeh Apps Script webhook best free rasta hai.
