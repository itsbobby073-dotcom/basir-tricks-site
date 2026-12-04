# Basir AI server (Gemini proxy)
Site GitHub Pages hai (static), is liye Gemini key browser mein nahi rakh sakte.
Ye chhota server key ko secret rakhta hai aur Urdu realistic jawab deta hai.

## Deploy (free) — aik dafa ka kaam
1. Render.com ya Vercel par account banao (Google se).
2. Ye `server/` folder Node app ke tor par deploy karo (Render: Web Service, start `node server.js`).
3. Environment variable lagao: `GEMINI_API_KEY` = apni Gemini key (length secret rahe, site code mein kabhi na likho).
4. Deploy ke baad jo URL mile (e.g. https://basir-ai.onrender.com) wo `config.js` mein `AI_SERVER_URL` par lagao.
5. Site phir pehle server try karegi, fail ho to free realistic endpoint / local jawab.

Cloudflare Worker use karna ho to `worker.js` + `wrangler secret put GEMINI_API_KEY`.
