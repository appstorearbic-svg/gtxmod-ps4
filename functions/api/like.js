const enc=new TextEncoder(),dec=new TextDecoder();
const H={"content-type":"application/json","access-control-allow-origin":"*","cache-control":"no-store"};
const J=(d,s=200)=>Response.json(d,{status:s,headers:H});
function b64d(v){const n=v.replace(/-/g,"+").replace(/_/g,"/");return Uint8Array.from(atob(n+"=".repeat((4-n.length%4)%4)),c=>c.charCodeAt(0));}
async function verify(p,s,sec){const k=await crypto.subtle.importKey("raw",enc.encode(sec),{name:"HMAC",hash:"SHA-256"},false,["verify"]);return crypto.subtle.verify("HMAC",k,b64d(s),enc.encode(p));}
async function getSession(request,env){
 if(!env.SESSION_SECRET||env.SESSION_SECRET.length<32||!env.DB)return null;
 const m=(request.headers.get("Cookie")||"").match(/(?:^|;\s*)gtx_google_session=([^;]+)/);
 if(!m)return null;const p=m[1].split(".");
 if(p.length!==2||!p[0]||!p[1]||!await verify(p[0],p[1],env.SESSION_SECRET))return null;
 try{const s=JSON.parse(dec.decode(b64d(p[0])));
 if(!s||!s.user||!s.user.sub||!Number.isFinite(s.exp)||s.exp<=Math.floor(Date.now()/1000))return null;return s.user;}catch(e){return null;}
}
function keyOf(u,d){if(u&&u.sub)return "u:"+u.sub;const s=String(d||"");return /^[A-Za-z0-9_-]{8,64}$/.test(s)?"d:"+s:null;}
async function ensure(env){await env.DB.prepare("CREATE TABLE IF NOT EXISTS mod_likes (post_id TEXT NOT NULL,user_sub TEXT NOT NULL,created_at INTEGER NOT NULL,PRIMARY KEY(post_id,user_sub))").run();}
export async function onRequestGet({request,env}){
 try{
  if(!env.DB)return J({success:false},503);
  if(!globalThis.__lkInit){await ensure(env);globalThis.__lkInit=1;}
  const u=await getSession(request,env),k=keyOf(u,new URL(request.url).searchParams.get("d"));
  const q=[env.DB.prepare("SELECT post_id,COUNT(*) AS n FROM mod_likes GROUP BY post_id")];
  if(k)q.push(env.DB.prepare("SELECT post_id FROM mod_likes WHERE user_sub=?").bind(k));
  const b=await env.DB.batch(q),counts={},liked={};
  for(const r of b[0].results||[])counts[r.post_id]=Number(r.n)||0;
  if(k)for(const r of b[1].results||[])liked[r.post_id]=true;
  return J({success:true,counts,liked,loggedIn:!!u,me:!!k});
 }catch(e){return J({success:false,message:String(e&&e.message||e)},500);}
}
export async function onRequestPost({request,env}){
 try{
  if(!env.DB)return J({success:false},503);
  if(!globalThis.__lkInit){await ensure(env);globalThis.__lkInit=1;}
  const b=await request.json().catch(()=>null);
  const u=await getSession(request,env),k=keyOf(u,b&&b.device);
  if(!k)return J({success:false,message:"معرّف الجهاز غير صالح."},400);
  const id=String(b&&(b.postId||b.id)||"").slice(0,64);
  if(!id)return J({success:false,message:"منشور غير صالح."},400);
  const un=String(b.action||"like")==="unlike";
  if(un)await env.DB.prepare("DELETE FROM mod_likes WHERE post_id=? AND user_sub=?").bind(id,k).run();
  else await env.DB.prepare("INSERT OR IGNORE INTO mod_likes (post_id,user_sub,created_at) VALUES (?,?,?)").bind(id,k,Date.now()).run();
  const r=await env.DB.prepare("SELECT COUNT(*) AS n FROM mod_likes WHERE post_id=?").bind(id).first();
  return J({success:true,postId:id,liked:!un,count:Number(r&&r.n)||0});
 }catch(e){return J({success:false,message:String(e&&e.message||e)},500);}
}
