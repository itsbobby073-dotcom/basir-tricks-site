// Basir AI — Cloudflare Worker version (same contract as server.js)
// Set secret: wrangler secret put GEMINI_API_KEY
const SYS = 'You are Basir AI, guide assistant for Basir Tricks (video editing, CapCut, AI tools, prompts, live classes). Answer in Pakistani Urdu script, friendly, short useful steps, max ~120 words. Zoom link only after Sign Up via WhatsApp/email. Never reveal keys.';
export default {
  async fetch(req, env){
    const url = new URL(req.url);
    const H = {'Access-Control-Allow-Origin':'*','Access-Control-Allow-Methods':'GET,POST,OPTIONS','Access-Control-Allow-Headers':'Content-Type','Content-Type':'application/json; charset=utf-8'};
    if(req.method==='OPTIONS') return new Response(null,{status:204,headers:H});
    if(url.pathname==='/health') return Response.json({ok:true,hasKey:!!env.GEMINI_API_KEY},{headers:H});
    if(req.method!=='POST'||url.pathname!=='/chat') return Response.json({error:'not found'},{status:404,headers:H});
    if(!env.GEMINI_API_KEY) return Response.json({error:'server key not set'},{status:503,headers:H});
    let q=''; try{ q=(await req.json()).q||''; }catch(e){}
    q=String(q).trim(); if(!q) return Response.json({error:'q required'},{status:400,headers:H});
    const model = env.GEMINI_MODEL||'gemini-2.0-flash';
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${env.GEMINI_API_KEY}`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({system_instruction:{parts:[{text:SYS}]},contents:[{parts:[{text:q}]}],generationConfig:{temperature:0.7,maxOutputTokens:600}})});
    const j = await r.json().catch(()=>({}));
    const t = j?.candidates?.[0]?.content?.parts?.map(p=>p.text||'').join('')?.trim();
    if(!t) return Response.json({error:'empty gemini reply'},{status:502,headers:H});
    return Response.json({reply:t,source:'gemini'},{headers:H});
  }
};
